import { createRemoteJWKSet, jwtVerify, customFetch } from 'jose'
import { createHash } from 'node:crypto'
import { secret } from './store.mjs'
import { hash, check, clean } from '../shared/core.mjs'

export function campus(e, db, requestProvider = fetch) {
  const enabled = !!(
    e.OIDC_ID &&
    e.OIDC_SECRET &&
    [e.OIDC_ISSUER, e.OIDC_AUTH, e.OIDC_TOKEN, e.OIDC_JWKS].every((s) => s?.startsWith('https://'))
  )
  const jwks = enabled && createRemoteJWKSet(new URL(e.OIDC_JWKS), { [customFetch]: requestProvider })
  const redirect_uri = e.PUBLIC_ORIGIN + '/api/auth/return'
  function begin(actor) {
    check(enabled, 'University provider unavailable.')
    const poll = secret(),
      state = secret(),
      verifier = secret(),
      nonce = secret()
    const url = new URL(e.OIDC_AUTH)
    const code_challenge = createHash('sha256').update(verifier).digest('base64url')
    for (const [key, val] of Object.entries({
      scope: 'openid profile',
      response_type: 'code',
      client_id: e.OIDC_ID,
      nonce,
      state,
      redirect_uri,
      code_challenge_method: 'S256',
      code_challenge,
    }))
      url.searchParams.set(key, val)
    const exp = Date.now() + 300000
    db.put('pending', state, { poll: hash(poll), actor, verifier, nonce, exp }, exp)
    return { state, poll, url: url.href }
  }
  async function accept({ state, code }) {
    check(enabled)
    const request = db.get('pending', clean(state, 100))
    check(request, 'Sign-in expired.')
    db.del('pending', state)
    const r = await requestProvider(e.OIDC_TOKEN, {
      method: 'POST',
      body: new URLSearchParams({
        code: clean(code, 3500),
        client_id: e.OIDC_ID,
        client_secret: e.OIDC_SECRET,
        redirect_uri,
        grant_type: 'authorization_code',
        code_verifier: request.verifier,
      }),
      redirect: 'error',
      signal: AbortSignal.timeout(15000),
    })
    check(r.ok, 'University sign-in failed.')
    const { payload } = await jwtVerify((await r.json()).id_token, jwks, {
      issuer: e.OIDC_ISSUER,
      audience: e.OIDC_ID,
      algorithms: ['RS256', 'ES256'],
      requiredClaims: ['sub', 'exp', 'iat', 'nonce'],
    })
    check(
      payload.nonce === request.nonce &&
        payload.iat * 1000 <= Date.now() + 30000 &&
        (!payload.azp || payload.azp === e.OIDC_ID) &&
        (!(Array.isArray(payload.aud) && payload.aud.length > 1) || payload.azp === e.OIDC_ID),
    )
    if (e.OIDC_STUDENT_CLAIM) {
      const v = payload[e.OIDC_STUDENT_CLAIM]
      check(
        (Array.isArray(v) ? v : [v]).includes(e.OIDC_STUDENT_VALUE || 'student'),
        'Required university status unavailable.',
      )
    }
    const sub = hash(JSON.stringify([payload.iss, payload.sub]))
    db.put(
      'approved',
      state,
      {
        actor: request.actor,
        poll: request.poll,
        sub,
        name: String(payload.name || 'Student').slice(0, 40),
      },
      request.exp,
    )
  }
  function claim({ state, poll }, actor) {
    const ready = db.get('approved', clean(state, 100))
    if (!ready) return { waiting: true }
    check(ready.actor === actor && hash(clean(poll, 100)) === ready.poll, 'Invalid sign-in request.')
    db.del('approved', state)
    return db.tx(() => db.identify('campus', ready.sub, ready.name, actor))
  }
  return { enabled, begin, accept, claim }
}
