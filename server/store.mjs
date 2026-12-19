import { DatabaseSync } from 'node:sqlite'
import {
  randomBytes,
  randomInt,
  generateKeyPairSync,
  createPrivateKey,
  createPublicKey,
  sign,
  createHmac,
} from 'node:crypto'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import {
  act,
  home,
  join,
  view,
  threadFor,
  dueList,
  routes,
  replyOptions,
  uid,
  hash,
  check,
  clean,
  verify,
  append,
} from '../shared/core.mjs'
import { destination } from './channels.mjs'
export const secret = () => randomBytes(32).toString('base64url')
const day = 86400000,
  member = (u) => ({ id: u.id, name: u.name })
export function storage(path, channels, env = {}) {
  const db = new DatabaseSync(path)
  db.exec(
    'PRAGMA journal_mode=WAL; PRAGMA busy_timeout=5000; CREATE TABLE IF NOT EXISTS records(kind TEXT,k TEXT,value TEXT,exp INTEGER,PRIMARY KEY(kind,k)); CREATE INDEX IF NOT EXISTS expires ON records(exp)',
  )
  const keypath = path + '.ed25519'
  const memory = path === ':memory:'
  if (!memory && !existsSync(keypath) && db.prepare('SELECT 1 FROM records LIMIT 1').get())
    throw Error('Restore the original server signing key before starting.')
  const key =
    !memory && existsSync(keypath)
      ? createPrivateKey(readFileSync(keypath))
      : generateKeyPairSync('ed25519').privateKey
  if (!memory && !existsSync(keypath))
    writeFileSync(keypath, key.export({ type: 'pkcs8', format: 'pem' }), { mode: 0o600, flag: 'wx' })
  const publicKey = createPublicKey(key).export({ type: 'spki', format: 'pem' })
  const pepper = randomBytes(32)
  const get = (kind, k) => {
    const row = db
      .prepare('SELECT value FROM records WHERE kind=? AND k=? AND (exp IS NULL OR exp>?)')
      .get(kind, k, Date.now())
    return row ? JSON.parse(row.value) : null
  }
  const all = (kind) =>
    db
      .prepare('SELECT value FROM records WHERE kind=? AND (exp IS NULL OR exp>?)')
      .all(kind, Date.now())
      .map((row) => JSON.parse(row.value))
  function put(kind, k, value, exp = null) {
    const s = JSON.stringify(value)
    check(s.length <= 18000000, 'This record reached the pilot size limit.')
    db.prepare('INSERT OR REPLACE INTO records VALUES (?,?,?,?)').run(kind, k, s, exp)
    return value
  }
  const del = (kind, k) => db.prepare('DELETE FROM records WHERE kind=? AND k=?').run(kind, k)
  function tx(fn) {
    db.exec('BEGIN IMMEDIATE')
    try {
      const r = fn()
      db.exec('COMMIT')
      return r
    } catch (err) {
      db.exec('ROLLBACK')
      throw err
    }
  }
  const login = (u) => {
    const token = secret()
    put('session', hash(token), u.id, Date.now() + day / 2)
    return { token }
  }
  function identify(field, value, name, acting) {
    const ix = hash(field + '#' + value),
      other = get('identity', ix)
    if (acting) check(!other || other === acting, 'This method belongs to a different account.')
    const u = get('user', acting || other || '') || { id: uid(), name: clean(name, 40), prefs: {} }
    check(!acting || acting === u.id)
    check(!u[field] || u[field] === value, 'A different sign-in method is already linked here.')
    u[field] = value
    put('identity', ix, u.id)
    put('user', u.id, u)
    return acting ? { linked: true } : login(u)
  }
  const auth = (raw) => raw && get('session', hash(raw))
  const codeDigest = (to, code) =>
    createHmac('sha256', pepper)
      .update(to + '#' + code)
      .digest('hex')
  async function request(addr, acting = null) {
    const to = destination(addr),
      code = String(randomInt(100000, 1000000)),
      k = hash(to),
      until = Date.now() + 600000,
      old = get('otp', k)
    check(!old || until - old.until >= 30000, 'Please wait 30 seconds before requesting another code.')
    put('otp', k, { digest: codeDigest(to, code), acting, tries: 0, until }, until)
    try {
      await channels.otp(to, code)
    } catch {
      if (get('otp', k)?.until === until) del('otp', k)
      throw Error('Code delivery unavailable.')
    }
    return { ok: true }
  }
  function verifyOtp({ addr, code, name }, acting = null) {
    const to = destination(addr),
      k = hash(to),
      entry = get('otp', k)
    check(entry && entry.acting === acting, 'Expired or invalid code.')
    if (!/^\d{6}$/.test(code) || entry.digest !== codeDigest(to, code)) {
      if (++entry.tries >= 5) del('otp', k)
      else put('otp', k, entry, entry.until)
      throw Error('Expired or invalid code.')
    }
    del('otp', k)
    return tx(() => identify(to.includes('@') ? 'email' : 'phone', to, name, acting))
  }
  function flat(id, actor) {
    const data = get('flat', id)
    check(data && data.people.some((p) => p.id === actor), 'No access to flat.')
    return data
  }
  function me(actor) {
    const u = get('user', actor)
    check(u)
    return {
      user: { ...u, campus: !!u.campus },
      homes: all('flat')
        .filter((f) => f.people.some((p) => p.id === actor))
        .map((f) => ({ id: f.id, name: f.name })),
      deliveries: all('delivery')
        .filter((x) => x.actor === actor)
        .sort((a, b) => b.updated - a.updated)
        .slice(0, 8)
        .map(({ stage, channel, updated }) => ({ stage, channel, updated })),
    }
  }
  function create(actor, { name, invite }) {
    return tx(() => {
      const u = get('user', actor)
      check(u)
      let h
      if (invite) {
        const ix = hash(clean(invite, 80)),
          id = get('invite', ix)
        check(id && get('forFlat', id) === ix, 'Invite expired or used.')
        h = get('flat', id)
        join(h, member(u))
        del('invite', ix)
        del('forFlat', id)
      } else h = home(name, member(u))
      put('flat', h.id, h)
      return { id: h.id }
    })
  }
  function invite(actor, id) {
    const h = flat(id, actor)
    check(h.owner === actor, 'Organiser required.')
    const code = secret().slice(0, 18),
      k = hash(code),
      exp = Date.now() + day
    put('forFlat', id, k, exp)
    put('invite', k, id, exp)
    return { code }
  }
  function seal(record) {
    check(record.state && record.events.length && verify(record.events), 'Case integrity check failed.')
    const payload = JSON.stringify({
      version: 1,
      thread: record.id,
      count: record.events.length,
      head: record.events.at(-1).hash,
      issued: Date.now(),
    })
    return { payload, publicKey, signature: sign(null, Buffer.from(payload), key).toString('base64') }
  }
  function revoke(tid) {
    const k = get('forCase', tid)
    if (k) del('link', k)
    del('forCase', tid)
  }
  function clearWA(u) {
    const k = get('forUser', u.id)
    if (k) del('flow', k)
    del('forUser', u.id)
  }
  function execute(actor, id, { key: retry, command }, channel = 'app') {
    check(/^[0-9a-f]{24}$/.test(retry) && typeof retry === 'string', 'Missing request key.')
    return tx(() => {
      const k = actor + ':' + retry,
        tag = hash(JSON.stringify({ id, command })),
        done = get('done', k)
      if (done) {
        check(done.tag === tag, 'Request key reused for a different action.')
        return done.result
      }
      const h = flat(id, actor)
      if (command?.op === 'remove') {
        const who = command.person
        for (const t of h.threads.filter((t) => t.state && t.owner === who && t.members.includes(who))) {
          put('archive', who + ':' + t.id, {
            who,
            tid: t.id,
            title: t.title,
            created: Date.now(),
            record: t,
            seal: seal(t),
          })
          revoke(t.id)
        }
        const u = get('user', who)
        if (u?.prefs.waHome === id) {
          u.prefs.wa = false
          u.prefs.waHome = null
          clearWA(u)
          put('user', who, u)
        }
      }
      const tid = act(h, actor, command, Date.now(), channel)
      if (['advance', 'observe'].includes(command.op)) revoke(tid)
      if (['transfer', 'remove'].includes(command.op)) del('forFlat', id)
      put('flat', id, h)
      const result = { id: tid || null }
      put('done', k, { tag, result }, Date.now() + day)
      return result
    })
  }
  function issue(actor, id, { thread, revoke: cancel }) {
    return tx(() => {
      const t = threadFor(flat(id, actor), thread, actor)
      check(t.owner === actor && t.state, 'Only the reporter can issue a link.')
      revoke(thread)
      if (cancel) return { ok: true }
      check(replyOptions(t).length, 'No provider update at this stage.')
      const token = secret(),
        k = hash(token),
        exp = Date.now() + 3 * day
      put('link', k, { actor, id, thread, state: t.state }, exp)
      put('forCase', thread, k, exp)
      return { url: env.PUBLIC_ORIGIN + '/reply.html#' + token, exp }
    })
  }
  function reply({ key, next, text }, submit = false) {
    return tx(() => {
      const k = hash(clean(key, 90)),
        entry = get('link', k)
      check(entry && get('forCase', entry.thread) === k, 'This link has expired or been used.')
      const h = flat(entry.id, entry.actor),
        t = threadFor(h, entry.thread, entry.actor)
      check(t.owner === entry.actor && t.state === entry.state)
      const options = replyOptions(t)
      if (!submit) return { options }
      check(options.includes(next), 'This update is unavailable.')
      const from = t.state
      t.state = next
      append(t, { id: 'link-' + uid(), name: 'Reply link holder' }, Date.now(), 'stage', {
        from,
        state: next,
        due: t.due,
        channel: 'One-use link • identity unverified',
        text: clean(text, 800),
      })
      h.rev++
      put('flat', h.id, h)
      revoke(t.id)
      return { ok: true }
    })
  }
  function prefs(actor, p) {
    const u = get('user', actor)
    check(!p.email || (u.email && channels.email))
    check(!p.sms || (u.phone && channels.sms))
    if (p.wa) {
      check(u.phone && channels.wa)
      flat(p.waHome, actor)
    }
    if (!p.wa || p.waHome !== u.prefs.waHome) clearWA(u)
    u.prefs = { email: !!p.email, sms: !!p.sms, wa: !!p.wa, waHome: p.wa ? p.waHome : null }
    put('user', actor, u)
    return { ok: true }
  }
  async function monitor(now = Date.now()) {
    db.prepare('DELETE FROM records WHERE exp IS NOT NULL AND exp<=?').run(now)
    for (const h of all('flat'))
      for (const { id: actor } of h.people)
        for (const t of dueList(h, actor)) {
          if (t.due > now || t.due < now - 7 * day) continue
          for (const channel of ['email', 'sms', 'wa']) {
            const u = get('user', actor),
              to = channel === 'email' ? u.email : u.phone
            if (
              !u.prefs[channel] ||
              !to ||
              !channels[channel] ||
              (channel === 'wa' && u.prefs.waHome !== h.id)
            )
              continue
            const current = get('flat', h.id)
            if (
              !current?.people.some((p) => p.id === actor) ||
              !dueList(current, actor).some((item) => item.id === t.id && item.due === t.due)
            )
              continue
            const k = hash([actor, t.id, t.due, channel].join(':'))
            if (get('delivery', k)) continue
            const rec = {
              actor,
              channel,
              stage: 'pending',
              due: t.due,
              attempted: Date.now(),
              updated: now,
            }
            put('delivery', k, rec, now + 30 * day)
            try {
              const ext = await channels.send(
                to,
                'A Flatloop check-in is due. Open the app to review it.',
                channel,
              )
              rec.stage = 'accepted'
              if (ext && channel === 'wa') put('receipt', ext, k, now + 30 * day)
            } catch {
              rec.stage = 'failed or unknown'
            }
            rec.updated = Date.now()
            put('delivery', k, rec, now + 30 * day)
          }
        }
  }
  function receipt(s) {
    const k = get('receipt', s.id),
      r = k && get('delivery', k)
    if (!r || !['sent', 'delivered', 'read', 'failed'].includes(s.status)) return
    const rank = ['accepted', 'sent', 'delivered', 'read', 'failed']
    if (rank.indexOf(s.status) <= rank.indexOf(r.stage)) return
    put('delivery', k, { ...r, updated: Date.now(), stage: s.status }, Date.now() + 30 * day)
  }
  async function inbound(message) {
    const phone = destination('+' + message.from),
      actor = get('identity', hash('phone#' + phone)),
      u = actor && get('user', actor)
    if (!u || !u.prefs.wa || u.phone !== phone) return
    const seen = hash(clean(message.id, 300))
    if (get('incoming', seen)) return
    const body = message.text?.body?.trim().toUpperCase()
    if (['STOP', 'END', 'UNSUBSCRIBE', 'CANCEL', 'QUIT'].includes(body)) {
      prefs(actor, { ...u.prefs, wa: false })
      return
    }
    const id = u.prefs.waHome
    flat(id, actor)
    let answer =
      'Send REPAIR to log a private repair. For support contact ' +
      env.SUPPORT_EMAIL +
      '. Reply STOP to disconnect.'
    if (body === 'REPAIR') {
      clearWA(u)
      const token = secret(),
        k = hash(token),
        until = Date.now() + 3600000
      put('flow', k, { actor, id }, until)
      put('forUser', actor, k, until)
      put('incoming', seen, 1, Date.now() + 7 * day)
      return channels.whats(phone, {
        type: 'interactive',
        interactive: {
          type: 'flow',
          body: { text: 'Save a private repair. Your landlord will not be contacted.' },
          action: {
            name: 'flow',
            parameters: {
              flow_message_version: '3',
              flow_token: token,
              flow_id: env.META_FLOW_ID,
              flow_cta: 'Record a repair',
              flow_action: 'navigate',
              flow_action_payload: { screen: 'REPAIR' },
            },
          },
        },
      })
    }
    if (message.interactive?.type === 'nfm_reply') {
      const fields = JSON.parse(clean(message.interactive.nfm_reply.response_json, 6000))
      const k = hash(clean(fields.flow_token, 100)),
        task = get('flow', k)
      if (!task || task.actor !== actor || task.id !== id || get('forUser', actor) !== k) return
      execute(
        actor,
        id,
        {
          key: k.slice(0, 24),
          command: {
            op: 'create',
            kind: 'repair',
            title: fields.title,
            room: fields.room,
            text: fields.details,
            route: routes[0],
            due: Date.now() + day,
            shared: false,
          },
        },
        'WhatsApp Flow',
      )
      clearWA(u)
      answer =
        'Private record saved. Open Flatloop to check and send your report separately. Reply STOP to disconnect.'
    }
    put('incoming', seen, 1, Date.now() + 7 * day)
    return channels.whats(phone, { type: 'text', text: { body: answer } })
  }
  return {
    get,
    put,
    del,
    all,
    tx,
    auth,
    identify,
    request,
    verifyOtp,
    publicKey,
    me,
    flat,
    create,
    invite,
    execute,
    seal,
    issue,
    reply,
    prefs,
    monitor,
    inbound,
    receipt,
    close: () => db.close(),
  }
}
