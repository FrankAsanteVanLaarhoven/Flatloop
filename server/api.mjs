import express from 'express'
import helmet from 'helmet'
import { rateLimit } from 'express-rate-limit'
import { fileURLToPath } from 'node:url'
import { storage } from './store.mjs'
import { campus } from './oidc.mjs'
import { providers, suggest, signature } from './channels.mjs'
import { check, hash, threadFor, view } from '../shared/core.mjs'
export function service(path, env, channels = providers(env)) {
  const e = { ...env, PUBLIC_ORIGIN: env.PUBLIC_ORIGIN || 'http://127.0.0.1:4040' }
  const origin = e.PUBLIC_ORIGIN
  check(
    new URL(origin).origin === origin &&
      (/^https:\/\//.test(origin) || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)),
    'Invalid PUBLIC_ORIGIN',
  )
  check(
    !channels.dev || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin),
    'Use local OTP only on loopback.',
  )
  if (e.NODE_ENV === 'production')
    check(
      !channels.dev && e.LOCAL_OTP !== '1' && origin.startsWith('https:'),
      'Production requires HTTPS and real authentication.',
    )
  const app = express(),
    db = storage(path, channels, e),
    sso = campus(e, db)
  const throttle = (limit) =>
    rateLimit({
      limit,
      windowMs: 60000,
      standardHeaders: 'draft-7',
      legacyHeaders: false,
      message: { error: 'Too many requests. Try again later.' },
    })
  app.use(
    helmet({
      contentSecurityPolicy: {
        directives: {
          'img-src': ["'self'", 'data:', 'blob:'],
          'font-src': ["'self'", 'data:'],
          'media-src': ["'self'", 'data:', 'blob:'],
          'worker-src': ["'self'", 'blob:'],
          'script-src': ["'self'", "'unsafe-inline'", 'https://cdn.jsdelivr.net'],
          'connect-src': [
            "'self'",
            'https://cdn.jsdelivr.net',
            'https://huggingface.co',
            'https://*.huggingface.co',
            'https://cdn-lfs-us-1.hf.co',
            'https://cdn-lfs.hf.co',
          ],
          'upgrade-insecure-requests': null,
        },
      },
      strictTransportSecurity: origin.startsWith('https:') ? undefined : false,
      referrerPolicy: { policy: 'no-referrer' },
    }),
  )
  app.use((req, res, next) => {
    const from = req.get('origin')
    if (from && ![origin, 'capacitor://localhost', 'https://localhost'].includes(from))
      return res.status(403).json({ error: 'Untrusted origin.' })
    if (from) res.set('Access-Control-Allow-Origin', from).vary('Origin')
    res.set('Cache-Control', 'no-store')
    if (req.method === 'OPTIONS')
      return res
        .set({
          'Access-Control-Allow-Headers': 'Content-Type, Authorization',
          'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
        })
        .sendStatus(204)
    next()
  })
  app.get('/health', (q, r) => r.json({ ok: true }))
  app.use('/api', throttle(300))
  app.get('/api/config', (q, r) =>
    r.json({
      email: channels.email,
      sms: channels.sms,
      dev: channels.dev,
      model: channels.model,
      tts: !!channels.tts,
      oidc: sso.enabled,
      wa: channels.wa,
      waNumber: channels.wa ? e.META_PUBLIC_NUMBER : null,
      publicKey: db.publicKey,
    }),
  )
  app.get('/api/whatsapp', (q, r) => {
    if (
      !channels.wa ||
      q.query['hub.mode'] !== 'subscribe' ||
      !e.META_VERIFY ||
      q.query['hub.verify_token'] !== e.META_VERIFY
    )
      return r.sendStatus(403)
    r.type('text').send(String(q.query['hub.challenge'] || ''))
  })
  app.post(
    '/api/whatsapp',
    express.raw({ type: 'application/json', limit: '384kb', inflate: false }),
    async (q, r) => {
      if (
        !channels.wa ||
        !Buffer.isBuffer(q.body) ||
        !signature(q.body, q.get('X-Hub-Signature-256'), e.META_SECRET)
      )
        return r.sendStatus(403)
      const body = JSON.parse(q.body.toString())
      for (const entry of body.entry || [])
        for (const change of entry.changes || []) {
          const v = change.value
          if (change.field !== 'messages' || v?.metadata?.phone_number_id !== e.META_NUMBER_ID) continue
          for (const s of v.statuses || []) db.receipt(s)
          for (const message of v.messages || []) await db.inbound(message)
        }
      r.json({ ok: true })
    },
  )
  app.use('/api', express.json({ limit: '1400kb', strict: true }), (req, res, next) => {
    if (req.method === 'POST' && (!req.body || Array.isArray(req.body)))
      return res.status(400).json({ error: 'JSON object required.' })
    const header = req.get('authorization')
    req.token = header?.match(/^Bearer ([-_a-zA-Z0-9]{43})$/)?.[1]
    req.actor = db.auth(req.token) || null
    if (header && !req.actor) return res.status(401).json({ error: 'Session expired.' })
    next()
  })
  app.use('/api/auth', throttle(18))
  app.post('/api/auth/request', throttle(8), async (q, r) => r.json(await db.request(q.body.addr, q.actor)))
  app.post('/api/auth/verify', (q, r) => r.json(db.verifyOtp(q.body, q.actor)))
  app.post('/api/auth/begin', (q, r) => r.json(sso.begin(q.actor)))
  app.get('/api/auth/return', async (q, r) => {
    await sso.accept(q.query)
    r.type('text').send('Identity verified. Return to the Flatloop screen where you started sign-in.')
  })
  app.post('/api/claim', throttle(40), (q, r) => r.json(sso.claim(q.body, q.actor)))
  app.post('/api/reply/options', throttle(30), (q, r) => r.json(db.reply(q.body)))
  app.post('/api/reply/submit', throttle(20), (q, r) => r.json(db.reply(q.body, true)))
  app.use('/api', (q, r, next) => (q.actor ? next() : r.status(401).json({ error: 'Sign in first.' })))
  app.get('/api/me', (q, r) => r.json(db.me(q.actor)))
  app.post('/api/logout', (q, r) => {
    db.del('session', hash(q.token))
    r.json({ ok: true })
  })
  app.post('/api/prefs', (q, r) => r.json(db.prefs(q.actor, q.body)))
  app.post('/api/homes', (q, r) => r.json(db.create(q.actor, q.body)))
  app.get('/api/homes/:id', (q, r) => {
    const h = db.flat(q.params.id, q.actor)
    r.json(String(h.rev) === q.query.rev ? { same: true } : view(h, q.actor))
  })
  app.post('/api/homes/:id/invite', (q, r) => r.json(db.invite(q.actor, q.params.id)))
  app.post('/api/homes/:id/action', (q, r) => r.json(db.execute(q.actor, q.params.id, q.body)))
  app.post('/api/homes/:id/link', (q, r) => r.json(db.issue(q.actor, q.params.id, q.body)))
  app.post('/api/homes/:id/attest', (q, r) =>
    r.json(db.seal(threadFor(db.flat(q.params.id, q.actor), q.body.thread, q.actor))),
  )
  app.get('/api/archive', (q, r) =>
    r.json(
      db
        .all('archive')
        .filter((a) => a.who === q.actor)
        .map(({ tid, title, created }) => ({ tid, title, created })),
    ),
  )
  app.get('/api/archive/:tid', (q, r) => {
    const a = db.get('archive', q.actor + ':' + q.params.tid)
    check(a?.who === q.actor, 'Record unavailable.')
    r.json({ record: a.record, seal: a.seal })
  })
  app.post('/api/suggest', throttle(8), async (q, r) => {
    check(q.body.consent === true, 'Review the data sharing prompt first.')
    r.json(await suggest(q.body.note, e))
  })
  app.post('/api/voice/speak', throttle(20), async (q, r) => {
    check(channels.tts, 'Self-hosted neural TTS not configured.')
    const out = await channels.speak(q.body.text, q.body.voice)
    r.type(out.contentType).send(out.audio)
  })
  app.use('/api', (q, r) => r.status(404).json({ error: 'Route unavailable.' }))
  app.get('/documents', (q, r) => r.sendFile(fileURLToPath(new URL('../public/index.html', import.meta.url))))
  app.use(express.static(fileURLToPath(new URL('../public/', import.meta.url)), { etag: false }))
  app.use((q, r) => {
    r.status(404).type('html').send(`<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<meta name="color-scheme" content="light dark" />
<meta name="robots" content="noindex" />
<title>404 — Page not found • Flatloop</title>
<link rel="stylesheet" href="/app.css" />
</head>
<body>
<main id="root" class="welcome">
  <section class="welcomeBox">
    <div class="brand">Flatloop</div>
    <h1>Page not found (404)</h1>
    <p class="muted">This Flatloop address does not exist or the link has moved.</p>
    <a class="primary wide" href="/" style="display:inline-flex;align-items:center;justify-content:center;text-decoration:none">Return to Flatloop</a>
  </section>
</main>
</body>
</html>`)
  })
  app.use((err, q, r, next) => {
    const msg =
      err.constructor === Error && err.message.length <= 140 && !err.code
        ? err.message
        : 'Request could not be completed.'
    r.status(err.status === 413 ? 413 : 400).json({ error: msg })
  })
  return { app, db }
}
