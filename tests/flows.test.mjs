import test from 'node:test'
import assert from 'node:assert/strict'
import { createHmac } from 'node:crypto'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join as path } from 'node:path'
import { sample } from '../app/sample.js'
import {
  act,
  home,
  join,
  view,
  verify,
  threadFor,
  uid,
  allocate,
  pence,
  brief,
  routes,
  dueList,
  hubDueList,
  hash,
  emergency,
} from '../shared/core.mjs'
import { buildCouncilFilingPacket, buildDepositRefundLetter, propertyProviders } from '../shared/uk_housing.mjs'
import { analyzeContract } from '../shared/contracts.mjs'
import { parseICS, exportICS } from '../shared/calendar.mjs'
import { service } from '../server/api.mjs'
import { storage } from '../server/store.mjs'
import { destination, suggest, signature } from '../server/channels.mjs'
import { checkPack } from '../scripts/verify.mjs'
const now = () => Date.now(),
  due = () => now() + 3600000
const caseInput = (data = {}) => ({
  op: 'create',
  kind: 'repair',
  route: routes[0],
  title: 'Tap',
  room: 'Kitchen',
  text: 'Private content',
  due: due(),
  ...data,
})
const cmd = (command) => ({ key: uid(), command })
function demo() {
  const { h } = sample()
  const tid = (kind) => h.threads.find((t) => t.kind === kind)
  const repair = tid('repair'),
    dispute = tid('dispute'),
    bill = tid('bill'),
    group = tid('group')
  const change = (record, next, actor = 'a') =>
    act(h, actor, {
      op: 'advance',
      id: record.id,
      expected: record.events.length,
      next,
      text: 'Witnessed',
      due: due(),
    })
  return { h, repair, dispute, bill, group, change }
}
function fixture(t, custom = {}, filename = ':memory:') {
  let code
  const channels = {
    dev: true,
    otp: async (a, c) => {
      code = c
    },
    email: true,
    wa: true,
    send: async () => uid(),
    ...custom,
  }
  const db = storage(filename, channels, {
    PUBLIC_ORIGIN: 'https://flat.example',
    META_FLOW_ID: '123',
    SUPPORT_EMAIL: 'support@example.org',
  })
  t.after(() => db.close())
  function add(name) {
    return db.auth(db.identify('email', name + '@example.org', name, null).token)
  }
  const a = add('alex'),
    b = add('maya'),
    id = db.create(a, { name: 'Test home' }).id
  const invite = db.invite(a, id).code
  db.create(b, { invite })
  const run = (command, actor = a) => db.execute(actor, id, cmd(command)).id
  const topic = (tid, actor = a) => threadFor(db.flat(id, actor), tid, actor)
  function reported() {
    const thread = run(caseInput())
    run({ op: 'advance', id: thread, next: 'reported', text: 'Email sent', expected: 1, due: due() })
    return thread
  }
  const issue = (thread) => db.issue(a, id, { thread }).url.split('#')[1]
  return { a, b, db, id, add, invite, run, topic, code: () => code, reported, issue }
}
test('01. Sample isolates the reporter’s dispute', () => {
  const { h, dispute } = demo()
  assert.ok(view(h, 'a').threads.includes(dispute))
  assert.ok(!view(h, 'b').threads.includes(dispute))
  assert.throws(() => threadFor(h, dispute.id, 'b'))
})
test('02. A repair claim is distinct from resident confirmation and recurrence', () => {
  const { repair, change, h } = demo()
  change(repair, 'claimed')
  assert.equal(repair.state, 'claimed')
  assert.ok(repair.due)
  change(repair, 'confirmed')
  assert.equal(repair.due, null)
  assert.ok(!dueList(h, 'a').includes(repair))
  change(repair, 'reopened')
  assert.ok(dueList(h, 'a').includes(repair))
  assert.ok(verify(repair.events))
})
test('03. Another account can challenge a fix once and cannot close it', () => {
  const { repair, change, h } = demo()
  change(repair, 'claimed')
  assert.throws(() => change(repair, 'confirmed', 'b'))
  const observe = (actor, verdict) =>
    act(h, actor, { op: 'observe', id: repair.id, expected: repair.events.length, verdict, text: 'Tested' })
  observe('b', 'looks fixed')
  assert.throws(() => observe('b', 'still faulty'))
  change(repair, 'confirmed')
  observe('c', 'still faulty')
  assert.equal(repair.state, 'reopened')
})
test('04. Private repair cannot be linked to a flat group or messaged by another member', () => {
  const { group, h } = demo(),
    id = act(h, 'a', caseInput())
  assert.throws(() => act(h, 'a', { op: 'reference', id: group.id, link: id }))
  assert.throws(() => act(h, 'b', { op: 'message', id, text: 'no' }))
})
test('05. New member sees a new group without prior conversations', () => {
  const { h, group } = demo()
  join(h, { id: 'new', name: 'New resident' })
  assert.equal(group.archived, true)
  assert.deepEqual(
    view(h, 'new').threads.map((t) => t.events.length),
    [0],
  )
})
test('06. Read marks are monotone, reactions leave the evidence intact', () => {
  const { group, h } = demo(),
    before = JSON.stringify(group.events),
    event = group.events[0].id
  for (const seq of [group.events.length, 0]) act(h, 'a', { op: 'seen', id: group.id, seq })
  for (let i = 0; i < 2; i++) act(h, 'a', { op: 'react', id: group.id, event, emoji: '👍' })
  assert.equal(group.seen.a, group.events.length)
  assert.deepEqual(group.reactions[event], {})
  assert.equal(JSON.stringify(group.events), before)
})
test('07. Stale stages, wrong owner and invalid transitions fail', () => {
  const { repair, change, h } = demo()
  assert.throws(() => change(repair, 'confirmed'))
  assert.throws(() => change(repair, 'claimed', 'b'))
  assert.throws(() =>
    act(h, 'a', { op: 'advance', id: repair.id, next: 'claimed', text: 'claim', expected: 1, due: due() }),
  )
})
test('08. Dispute references the selected evidence head and summary omits details', () => {
  const { h, repair } = demo(),
    tid = act(h, 'a', caseInput({ kind: 'dispute', link: repair.id, remedy: 'Repair' }))
  const t = threadFor(h, tid, 'a')
  assert.equal(t.sourceHead, repair.events.at(-1).hash)
  assert.equal(t.events.length, 1)
  assert.ok(!brief(t).includes('Private content'))
  assert.deepEqual(t.members, ['a'])
})
test('09. Reject invalid images and changed event content', () => {
  const { h, repair } = demo()
  assert.throws(() => act(h, 'a', caseInput({ photo: 'not an image' })))
  repair.events[0].text += 'extra'
  assert.equal(verify(repair.events), false)
})
test('10. Exact pence, strict input and deterministic ties', () => {
  assert.equal(pence('43.03'), 4303)
  assert.deepEqual(allocate(7999, [1, 1, 1]), [2667, 2666, 2666])
  for (const input of ['0', '-3', '1.222', '1e5', '£123']) assert.throws(() => pence(input))
  assert.throws(() => allocate(10, [1, 0]))
})
test('11. 5,000 weighted splits conserve all pence and respect zero weights', () => {
  let state = 7919
  const random = () => (state = (state * 16807) % 2147483647)
  for (let i = 0; i < 5000; i++) {
    const weights = Array.from({ length: 2 + (random() % 19) }, () => random() % 367)
    weights[0] = 1
    weights[1] = 1
    const total = 9000 + (random() % 500000),
      shares = allocate(total, weights)
    assert.equal(
      shares.reduce((a, b) => a + b),
      total,
    )
    const sum = weights.reduce((a, b) => a + b)
    for (const [j, v] of shares.entries()) assert.ok(Math.abs(v - (total * weights[j]) / sum) < 1)
  }
})
test('12. Separate payer and collector must agree', () => {
  const { h, bill } = demo()
  const pay = (actor, next) =>
    act(h, actor, {
      op: 'share',
      id: bill.id,
      person: 'a',
      next,
      expected: bill.events.length,
      text: 'Payment',
    })
  pay('a', 'disputed')
  assert.ok(!dueList(h, 'a').includes(bill))
  pay('a', 'owed')
  pay('a', 'sent')
  assert.throws(() => pay('a', 'received'))
  pay('b', 'received')
  assert.equal(bill.shares.find((s) => s.id === 'a').state, 'received')
})
test('13. Membership mismatch prevents a silent bill reallocation', () => {
  const { h } = demo()
  assert.throws(() =>
    act(h, 'a', caseInput({ kind: 'bill', weights: [1, 1, 1, 1], roster: 'b,c,d,a', amount: '99.99' })),
  )
})
test('14. Phone normalisation, verification scope, attempt limit and replay', async (t) => {
  const { a, db, code } = fixture(t),
    addr = '07700900090'
  assert.equal(destination(addr), '+447700900090')
  await db.request(addr, a)
  const correct = code()
  assert.throws(() => db.verifyOtp({ addr, code: correct }))
  db.verifyOtp({ addr, code: correct }, a)
  assert.throws(() => db.verifyOtp({ addr, code: correct }, a))
  const other = 'other@example.org'
  await db.request(other)
  for (let i = 0; i < 5; i++) assert.throws(() => db.verifyOtp({ addr: other, code: '000000', name: 'x' }))
  assert.throws(() => db.verifyOtp({ addr: other, code: code(), name: 'x' }))
})
test('15. Invite spent, command retry deduplication and move-out snapshot', (t) => {
  const { db, a, b, id, invite, add, run } = fixture(t)
  assert.throws(() => db.create(add('other'), { invite }))
  const request = cmd(caseInput()),
    tid = db.execute(b, id, request).id
  assert.equal(db.execute(b, id, request).id, tid)
  assert.throws(() => db.execute(b, id, { ...request, command: caseInput({ title: 'changed' }) }))
  run({ op: 'remove', person: b })
  assert.throws(() => db.flat(id, b))
  assert.ok(db.get('archive', b + ':' + tid).seal)
  assert.equal(db.get('archive', a + ':' + tid), null)
})
test('16. Signed export rejects truncation, forged statements and wrong JPEG bytes', (t) => {
  const { db, reported, topic, run } = fixture(t)
  const id = reported(),
    photo = Buffer.from([255, 216, 255, 225, 1, 2, 3, 4, 255, 217])
  run({ op: 'message', id, photo: 'data:image/jpeg;base64,' + photo.toString('base64') })
  const record = topic(id),
    seal = db.seal(record),
    pack = { 'photo-3.jpg': photo }
  assert.ok(checkPack(record.events, seal, pack, db.publicKey))
  assert.throws(() => checkPack(record.events.slice(0, -1), seal, pack, db.publicKey))
  assert.throws(() => checkPack(record.events, seal, { 'photo-3.jpg': Buffer.alloc(5) }, db.publicKey))
  record.events[0].text = 'forged'
  assert.throws(() => checkPack(record.events, seal, pack, db.publicKey))
})
test('17. Only opted-in people receive due checks, attempts deduplicate even on ambiguity', async (t) => {
  let count = 0
  const { db, a, run } = fixture(t, {
    send: async () => {
      count++
      throw Error()
    },
  })
  run(caseInput())
  const then = now() + 7200000
  await db.monitor(then)
  assert.equal(count, 0)
  db.prefs(a, { email: true })
  await Promise.all([db.monitor(then), db.monitor(then)])
  assert.equal(count, 1)
  assert.equal(db.me(a).deliveries[0].stage, 'failed or unknown')
})
test('18. Model outputs are proposals and cannot add commands or invent bill values', async () => {
  const config = { OPENAI_API_KEY: 'dummy' },
    text = 'Bill £29.55'
  const reply = (payload) => async () => ({
    status: 'completed',
    output: [{ content: [{ type: 'output_text', text: JSON.stringify(payload) }] }],
  })
  const proposal = { kind: 'bill', title: 'Utility', room: '', remedy: '', amount: '9.55' }
  assert.equal((await suggest(text, config, reply(proposal))).amount, '')
  assert.match((await suggest(text, config, reply({ ...proposal, send: true }))).via, /Local rules/)
  let called = false
  const hazard = 'Gas leak now'
  assert.ok(emergency(hazard))
  await suggest(hazard, config, async () => {
    called = true
  })
  assert.equal(called, false)
})
test('19. WhatsApp signatures bind the exact incoming bytes', () => {
  const bytes = Buffer.from('{"field":"value"}'),
    key = 'test-only',
    header = 'sha256=' + createHmac('sha256', key).update(bytes).digest('hex')
  assert.ok(signature(bytes, header, key))
  assert.ok(!signature(Buffer.from('other'), header, key))
  assert.ok(!signature(bytes, header, ''))
  assert.ok(!signature(bytes, 'x', key))
})
test('20. Phone-bound Flow creates a private issue once and STOP invalidates outstanding tokens', async (t) => {
  const messages = [],
    { a, b, id, db } = fixture(t, { whats: async (_, m) => messages.push(m) })
  const from = '447700900002'
  db.identify('phone', '+' + from, '', a)
  db.prefs(a, { wa: true, waHome: id })
  const request = () => db.inbound({ from, id: uid(), text: { body: 'REPAIR' } })
  await request()
  const submit = () => {
    const flow_token = messages.at(-1).interactive.action.parameters.flow_token
    return () =>
      db.inbound({
        id: uid(),
        from,
        interactive: {
          type: 'nfm_reply',
          nfm_reply: {
            response_json: JSON.stringify({
              flow_token,
              title: 'Damp',
              room: 'Bath',
              details: 'Visible mark',
            }),
          },
        },
      })
  }
  const first = submit()
  await first()
  await first()
  const count = (who) => view(db.flat(id, who), who).threads.filter((s) => s.kind === 'repair').length
  assert.equal(count(a), 1)
  assert.equal(count(b), 0)
  await request()
  const later = submit()
  await db.inbound({ from, id: uid(), text: { body: 'STOP' } })
  await later()
  assert.equal(count(a), 1)
  assert.equal(db.me(a).user.prefs.wa, false)
})
test('21. HTTP origin, bearer authority, logout and webhook checks', async (t) => {
  const { app, db } = service(':memory:', { META_SECRET: 'secret', META_NUMBER_ID: '123' }, { wa: true })
  const server = app.listen(0, '127.0.0.1')
  await new Promise((r) => server.once('listening', r))
  t.after(() => {
    server.close()
    db.close()
  })
  const api = 'http://127.0.0.1:' + server.address().port + '/api/'
  const token = db.identify('email', 'user@example.org', 'User', null).token,
    auth = { authorization: 'Bearer ' + token }
  assert.equal((await fetch(api + 'me')).status, 401)
  assert.equal(
    (await fetch(api + 'config', { headers: { origin: 'https://invalid.example' } })).status,
    403,
  )
  assert.equal((await fetch(api + 'me', { headers: auth })).status, 200)
  const body = { method: 'POST', headers: { ...auth, 'Content-Type': 'application/json' }, body: '{}' }
  assert.equal((await fetch(api + 'whatsapp', body)).status, 403)
  assert.equal((await fetch(api + 'logout', body)).status, 200)
  assert.equal((await fetch(api + 'me', { headers: auth })).status, 401)
})
test('22. One-use provider cannot read, resolve or postpone the issue', (t) => {
  const { db, reported, issue, topic } = fixture(t),
    thread = reported(),
    key = issue(thread),
    before = topic(thread).due
  assert.deepEqual(db.reply({ key }), { options: ['acknowledged', 'booked', 'claimed'] })
  assert.throws(() => db.reply({ key, next: 'confirmed', text: 'No' }, true))
  db.reply({ key, next: 'claimed', text: 'Visit complete' }, true)
  assert.throws(() => db.reply({ key }))
  assert.equal(topic(thread).state, 'claimed')
  assert.equal(topic(thread).due, before)
})
test('23. Replacing, revoking or advancing invalidates earlier provider links', (t) => {
  const { db, reported, issue, run, a, id } = fixture(t),
    thread = reported(),
    key = issue(thread),
    second = issue(thread)
  assert.throws(() => db.reply({ key }))
  db.issue(a, id, { thread, revoke: true })
  assert.throws(() => db.reply({ key: second }))
  const final = issue(thread)
  run({ id: thread, op: 'advance', expected: 2, next: 'booked', due: due(), text: 'Booked' })
  assert.throws(() => db.reply({ key: final }))
})
test('24. A restart preserves signed records and refuses silent signing-key replacement', () => {
  const dir = mkdtempSync(path(tmpdir(), 'flatloop-')),
    file = path(dir, 'data.sqlite')
  let db = storage(file, {})
  const user = db.auth(db.identify('email', 'a@example.org', 'Alex', null).token),
    id = db.create(user, { name: 'Demo' }).id
  const tid = db.execute(user, id, cmd(caseInput())).id,
    publicKey = db.publicKey
  db.close()
  db = storage(file, {})
  const record = threadFor(db.flat(id, user), tid, user)
  assert.equal(db.publicKey, publicKey)
  assert.ok(checkPack(record.events, db.seal(record), {}, publicKey))
  db.close()
  rmSync(file + '.ed25519')
  assert.throws(() => storage(file, {}))
  rmSync(dir, { recursive: true, force: true })
})

test('25. Mock university ID exchange checks PKCE, claim, nonce and one-use poll secret', async (t) => {
  const { campus } = await import('../server/oidc.mjs')
  const { generateKeyPair, SignJWT, exportJWK } = await import('jose')
  const { createHash } = await import('node:crypto')
  const { db } = fixture(t)
  const e = {
    OIDC_ID: 'flatloop',
    OIDC_SECRET: 'test-only',
    OIDC_AUTH: 'https://identity.example/authorize',
    OIDC_TOKEN: 'https://identity.example/token',
    OIDC_ISSUER: 'https://identity.example',
    OIDC_JWKS: 'https://identity.example/keys',
    OIDC_STUDENT_CLAIM: 'role',
    OIDC_STUDENT_VALUE: 'student',
    PUBLIC_ORIGIN: 'https://service.example',
  }
  const keys = await generateKeyPair('ES256'),
    jwk = await exportJWK(keys.publicKey)
  let params,
    role = 'student',
    invalid = false
  const fake = async (url, init) => {
    if (String(url) === e.OIDC_JWKS)
      return Response.json({ keys: [{ ...jwk, kid: 'fixture', alg: 'ES256' }] })
    assert.equal(String(url), e.OIDC_TOKEN)
    const verifier = init.body.get('code_verifier')
    assert.equal(createHash('sha256').update(verifier).digest('base64url'), params.get('code_challenge'))
    const id_token = await new SignJWT({
      name: 'Fictional learner',
      role,
      nonce: invalid ? 'different' : params.get('nonce'),
    })
      .setProtectedHeader({ alg: 'ES256', kid: 'fixture' })
      .setIssuedAt()
      .setExpirationTime('2m')
      .setIssuer(e.OIDC_ISSUER)
      .setAudience(e.OIDC_ID)
      .setSubject('123')
      .sign(keys.privateKey)
    return Response.json({ id_token })
  }
  const oidc = campus(e, db, fake)
  const start = () => {
    const auth = oidc.begin(null)
    params = new URL(auth.url).searchParams
    return auth
  }
  let auth = start()
  assert.ok(oidc.claim(auth, null).waiting)
  await oidc.accept({ ...auth, code: 'fixture' })
  assert.throws(() => oidc.claim({ ...auth, poll: 'wrong' }, null))
  const token = oidc.claim(auth, null).token
  assert.equal(db.me(db.auth(token)).user.campus, true)
  assert.ok(oidc.claim(auth, null).waiting)
  await assert.rejects(oidc.accept({ ...auth, code: 'again' }))
  role = 'alumnus'
  auth = start()
  await assert.rejects(oidc.accept({ ...auth, code: 'fixture' }))
  role = 'student'
  invalid = true
  auth = start()
  await assert.rejects(oidc.accept({ ...auth, code: 'fixture' }))
})
test('26. No attempt after confirmation, including after a follow-up scan', async (t) => {
  let calls = 0
  const { a, db, run, reported } = fixture(t, {
    send: async () => {
      calls++
    },
  })
  db.prefs(a, { email: true })
  const id = reported()
  run({ op: 'advance', id, expected: 2, next: 'claimed', text: 'Work complete', due: due() })
  run({ op: 'advance', id, expected: 3, next: 'confirmed', text: 'Tested' })
  await db.monitor(Date.now() + 7200000)
  assert.equal(calls, 0)
})
test('27. 100 due fixture events result in exactly one attempted delivery each across scans', async (t) => {
  const deliveries = []
  const { db, a, id } = fixture(t, {
    send: async (addr, text, channel) => {
      deliveries.push({ addr, text, channel })
      return uid()
    },
  })
  db.prefs(a, { email: true })
  const data = db.flat(id, a)
  const start = Date.now()
  for (let i = 0; i < 100; i++)
    act(data, a, caseInput({ title: 'Fixture ' + i, due: start - 1000 }), start - 60000)
  db.put('flat', id, data)
  await db.monitor()
  await db.monitor()
  const entries = db.all('delivery')
  assert.equal(entries.length, 100)
  assert.equal(deliveries.length, 100)
  assert.equal(
    entries.filter((x) => x.stage === 'accepted' && x.attempted >= x.due && x.attempted - x.due <= 300000)
      .length,
    100,
  )
  assert.ok(deliveries.every((x) => !x.text.includes('Fixture') && x.channel === 'email'))
})
test('28. Verified callback accepts the destination number only and ignores a duplicate', async (t) => {
  let calls = 0
  const env = {
    META_SECRET: 'local-fixture',
    META_NUMBER_ID: '77',
    META_FLOW_ID: '1',
    SUPPORT_EMAIL: 'support@example.org',
  }
  const { db, app } = service(':memory:', env, {
    wa: true,
    whats: async () => {
      calls++
    },
  })
  const server = app.listen(0, '127.0.0.1')
  await new Promise((ok) => server.once('listening', ok))
  t.after(() => {
    server.close()
    db.close()
  })
  const phone = '447700900005',
    user = db.auth(db.identify('phone', '+' + phone, 'Alex', null).token),
    id = db.create(user, { name: 'Sample' }).id
  db.prefs(user, { wa: true, waHome: id })
  const trigger = async (number) => {
    const body = JSON.stringify({
      entry: [
        {
          changes: [
            {
              field: 'messages',
              value: {
                metadata: { phone_number_id: number },
                messages: [{ id: 'event1', from: phone, text: { body: 'REPAIR' } }],
              },
            },
          ],
        },
      ],
    })
    const signature = 'sha256=' + createHmac('sha256', env.META_SECRET).update(body).digest('hex')
    const response = await fetch('http://127.0.0.1:' + server.address().port + '/api/whatsapp', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Hub-Signature-256': signature },
      body,
    })
    assert.equal(response.status, 200)
  }
  await trigger('other')
  assert.equal(calls, 0)
  await trigger('77')
  await trigger('77')
  assert.equal(calls, 1)
})

test('29. Council tax auto-filing tracks registered council, docs checklist and packet', () => {
  const { h } = demo()
  act(h, 'a', {
    op: 'council',
    councilId: 'manchester',
    councilName: 'Manchester City Council',
    university: 'University of Manchester',
    studentRef: 'UOM-9921',
    previousCouncil: 'Leeds City Council',
    previousCloseoutDone: true,
    docs: { prev_council_close: true, electoral_roll: true },
    status: 'ready_to_file',
    postToChat: true,
  })
  assert.equal(h.councilTax.councilId, 'manchester')
  assert.equal(h.councilTax.status, 'ready_to_file')
  const packet = buildCouncilFilingPacket(h, h.councilTax)
  assert.match(packet, /Manchester City Council/)
  assert.match(packet, /CLASS N/i)
  assert.match(packet, /UOM-9921/)
})

test('30. Deposit shield tracks protection, deductions and formal refund letter', () => {
  const { h } = demo()
  act(h, 'a', {
    op: 'deposit',
    amount: '2400.00',
    scheme: 'DPS',
    certificateId: 'DPS-7712',
    proposedDeduction: '220.00',
    deductionReason: 'Mandatory cleaning fee',
    status: 'deduction_proposed',
  })
  assert.equal(h.deposit.amount, 240000)
  assert.equal(h.deposit.proposedDeduction, 22000)
  const letter = buildDepositRefundLetter(h, h.deposit)
  assert.match(letter, /£2400\.00/)
  assert.match(letter, /£220\.00/)
  assert.match(letter, /Alternative Dispute Resolution/)
})

test('31. Contract explainer extracts StudentFM all-inclusive & private separate+water contracts with red flags', () => {
  const pbsa = analyzeContract(propertyProviders[0].sampleText, { title: propertyProviders[0].sampleTitle })
  assert.equal(pbsa.extracted.depositScheme, 'MyDeposits')
  assert.equal(pbsa.extracted.councilId, 'newcastle')
  assert.equal(pbsa.extracted.billsIncluded, true)
  assert.equal(pbsa.extracted.monthlyRentPence, 60836)
  assert.ok(pbsa.flagCount >= 1)
  assert.ok(pbsa.dos.length >= 3 && pbsa.donts.length >= 3 && pbsa.accountability.length >= 4)

  const priv = analyzeContract(propertyProviders[1].sampleText, { title: propertyProviders[1].sampleTitle })
  assert.equal(priv.extracted.billsIncluded, false)
  assert.equal(priv.extracted.waterSeparate, true)
  assert.ok(priv.clauses.some((c) => c.id === 'illegal_fees' && c.risk === 'flag'))
})

test('32. Rent schedule and payment logging advances due cycle and surfaces in hubDueList', () => {
  const { h } = demo()
  const before = h.rent.nextDue
  act(h, 'a', { op: 'rent', action: 'markPaid', note: 'Bank transfer' })
  assert.ok(h.rent.nextDue > before)
  assert.equal(h.rent.payments.length, 1)
  assert.ok(hubDueList(h, 'a').some((x) => x.kind === 'rent'))
})

test('33. Chores organiser supports daily/weekly/monthly rotation, chat posting, swap and rebalance', () => {
  const { h, group } = demo()
  const beforeMsgs = group.events.length
  const cid = act(h, 'a', {
    op: 'chore',
    action: 'create',
    title: 'Clean microwave',
    zone: 'Kitchen',
    frequency: 'daily',
    assignee: 'a',
    postToChat: true,
  })
  assert.equal(group.events.length, beforeMsgs + 1)
  act(h, 'a', { op: 'chore', action: 'complete', choreId: cid, postToChat: true })
  const ch = h.chores.find((c) => c.id === cid)
  assert.equal(ch.streak, 1)
  assert.equal(ch.assignee, 'b')
  act(h, 'b', { op: 'chore', action: 'swap', choreId: cid, toPerson: 'd' })
  assert.equal(ch.assignee, 'd')
  act(h, 'a', { op: 'chore', action: 'rebalance' })
  assert.equal(h.chores[0].assignee, 'a')
})

test('34. Meter vault hashes readings, building scopes rooms, and unknown routes return 404', async (t) => {
  const { h } = demo()
  const mid = act(h, 'a', { op: 'meter', utility: 'water', stage: 'move_out', reading: '912 m3' })
  assert.ok(h.meters.find((m) => m.id === mid).hash)
  act(h, 'a', { op: 'building', building: 'North Block', flatUnit: 'Flat 9', postcode: 'ne1 7ru', room: 'Room 1A' })
  assert.equal(h.postcode, 'NE1 7RU')
  assert.equal(h.rooms.a, 'Room 1A')

  const { app, db } = service(':memory:', {})
  const server = app.listen(0, '127.0.0.1')
  await new Promise((r) => server.once('listening', r))
  t.after(() => {
    server.close()
    db.close()
  })
  const res = await fetch('http://127.0.0.1:' + server.address().port + '/nonexistent-page')
  assert.equal(res.status, 404)
  assert.match(await res.text(), /Page not found \(404\)/)
})

test('35. Calendar ICS import/export, live video evidence hashing, and digital access pass work end-to-end', () => {
  const { h, group } = demo()
  const ics =
    'BEGIN:VCALENDAR\r\nBEGIN:VEVENT\r\nSUMMARY:CSC3121 Distributed Systems Lecture\r\nDTSTART:20261221T100000Z\r\nDTEND:20261221T110000Z\r\nLOCATION:Urban Sciences Building\r\nEND:VEVENT\r\nEND:VCALENDAR'
  const parsed = parseICS(ics)
  assert.equal(parsed.length, 1)
  act(h, 'a', { op: 'calendar', action: 'importBatch', events: parsed })
  const exported = exportICS(h)
  assert.match(exported, /CSC3121 Distributed Systems Lecture/)

  const before = group.events.length
  const eid = act(h, 'a', {
    op: 'evidence',
    scope: 'shared_space',
    mediaType: 'video',
    title: 'Shared kitchen sink drip',
    room: 'Kitchen',
    durationSec: 12,
    postToChat: true,
  })
  assert.ok(h.evidenceMedia.find((e) => e.id === eid).sha256)
  assert.equal(group.events.length, before + 1)

  act(h, 'a', { op: 'accessPass', cardLabel: 'BH_124 Card', proximityAlertMeters: 5, ping: true })
  assert.equal(h.accessPass.proximityAlertMeters, 5)
  assert.ok(h.accessPass.lastKeyPing)
})

test('36. Full CRUD to-do tasks and /documents vault work with SHA-256 integrity', () => {
  const { h } = demo()
  const tid = act(h, 'a', {
    op: 'todo',
    action: 'create',
    title: 'Upload university exemption letter',
    priority: 'urgent',
    due: now() + 86400000,
  })
  assert.ok(h.todos.some((x) => x.id === tid && !x.done))
  act(h, 'a', { op: 'todo', action: 'update', todoId: tid, title: 'Submit Council Tax Class N letter', notes: 'PDF ready' })
  assert.equal(h.todos.find((x) => x.id === tid).title, 'Submit Council Tax Class N letter')
  act(h, 'a', { op: 'todo', action: 'toggle', todoId: tid })
  assert.equal(h.todos.find((x) => x.id === tid).done, true)
  act(h, 'a', { op: 'todo', action: 'delete', todoId: tid })
  assert.ok(!h.todos.some((x) => x.id === tid))

  const did = act(h, 'a', {
    op: 'document',
    title: 'Northumbrian Water Q4 Invoice',
    category: 'invoice',
    target: 'Flatmates Split',
    amountPence: 9460,
  })
  assert.ok(h.documents.find((d) => d.id === did).sha256)
  act(h, 'a', { op: 'document', action: 'delete', docId: did })
  assert.ok(!h.documents.some((d) => d.id === did))
})

test('37. Wi-Fi WebRTC call signaling, guest /call/:token walkthrough page, and ICE config work end-to-end', async (t) => {
  const { app, db } = service(':memory:', { LOCAL_OTP: '1' })
  const srv = app.listen(0, '127.0.0.1')
  await new Promise((r) => srv.once('listening', r))
  t.after(() => {
    srv.close()
    db.close()
  })
  const base = 'http://127.0.0.1:' + srv.address().port
  const cfg = await (await fetch(base + '/api/config')).json()
  assert.ok(Array.isArray(cfg.iceServers) && cfg.iceServers.length >= 1)

  const tok = db.identify('email', 'caller@example.org', 'Alex', null).token
  const auth = { Authorization: 'Bearer ' + tok, 'Content-Type': 'application/json' }

  const started = await (
    await fetch(base + '/api/calls/start', {
      method: 'POST',
      headers: auth,
      body: JSON.stringify({ mode: 'walkthrough', targetName: 'Maintenance Desk' }),
    })
  ).json()
  assert.ok(started.callId && started.guestToken && started.guestUrl.includes('/call/'))

  const guestPage = await fetch(base + '/call/' + started.guestToken)
  assert.equal(guestPage.status, 200)
  assert.match(await guestPage.text(), /Wi-Fi Audio/)

  const guestInfo = await (await fetch(base + '/api/calls/guest/' + started.guestToken)).json()
  assert.equal(guestInfo.callId, started.callId)
  assert.equal(guestInfo.mode, 'walkthrough')

  const joined = await (
    await fetch(base + '/api/calls/guest/' + started.guestToken + '/signal', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'join', name: 'Site Warden' }),
    })
  ).json()
  assert.equal(joined.ok, true)

  const sig = await (
    await fetch(base + '/api/calls/' + started.callId + '/signal', {
      method: 'POST',
      headers: auth,
      body: JSON.stringify({ type: 'offer', data: { type: 'offer', sdp: 'v=0' } }),
    })
  ).json()
  assert.equal(sig.ok, true)

  const ended = await (
    await fetch(base + '/api/calls/' + started.callId + '/end', {
      method: 'POST',
      headers: auth,
      body: JSON.stringify({ reason: 'hangup' }),
    })
  ).json()
  assert.equal(ended.ok, true)
})

test('38. Live location beacons, shareable /meet/:token meetup finder, and multi-email notification dispatch work end-to-end', async (t) => {
  const { app, db } = service(':memory:', { LOCAL_OTP: '1' })
  const srv = app.listen(0, '127.0.0.1')
  await new Promise((r) => srv.once('listening', r))
  t.after(() => {
    srv.close()
    db.close()
  })
  const base = 'http://127.0.0.1:' + srv.address().port
  const tok = db.identify('email', 'student@example.org', 'Alex', null).token
  const auth = { Authorization: 'Bearer ' + tok, 'Content-Type': 'application/json' }

  // 1. Live GPS beacon update & snapshot
  const beacon = await (
    await fetch(base + '/api/locations/beacon', {
      method: 'POST',
      headers: auth,
      body: JSON.stringify({ lat: 54.9698, lng: -1.6177, durationMinutes: 30, note: 'Heading to Central Station' }),
    })
  ).json()
  assert.equal(beacon.lat, 54.9698)
  assert.ok(beacon.expiresAt > Date.now())

  // 2. Create shareable meetup & check guest /meet/:token page + guest check-in
  const meetup = await (
    await fetch(base + '/api/locations/meetup', {
      method: 'POST',
      headers: auth,
      body: JSON.stringify({ title: 'Meet at St James Metro', lat: 54.9743, lng: -1.6213, when: '18:30' }),
    })
  ).json()
  assert.ok(meetup.id && meetup.guestToken && meetup.shareUrl.includes('/meet/'))

  const guestPage = await fetch(base + '/meet/' + meetup.guestToken)
  assert.equal(guestPage.status, 200)
  assert.match(await guestPage.text(), /Flatloop Live Meetup/)

  const checkedIn = await (
    await fetch(base + '/api/locations/meet/' + meetup.guestToken + '/checkin', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'Maya', lat: 54.9712, lng: -1.6191, note: '2 mins away' }),
    })
  ).json()
  assert.ok(checkedIn.people.some((p) => p.name === 'Maya'))
  assert.ok(checkedIn.people.some((p) => p.name === 'Alex'))

  // 3. Stop beacon cleanly
  const stopped = await (await fetch(base + '/api/locations/beacon/stop', { method: 'POST', headers: auth, body: '{}' })).json()
  assert.equal(stopped.stopped, true)

  // 4. Multi-email alert dispatch (gracefully logs locally when SMTP_URL is unset)
  const alertRes = await (
    await fetch(base + '/api/notifications/alert', {
      method: 'POST',
      headers: auth,
      body: JSON.stringify({
        emails: ['uni@example.ac.uk', 'personal@example.org'],
        subject: 'Flatloop Rent Reminder',
        text: 'Monthly rent due in 3 days.',
      }),
    })
  ).json()
  assert.equal(alertRes.ok, true)
  assert.equal(alertRes.results.length, 2)
  assert.equal(alertRes.results[0].to, 'uni@example.ac.uk')
})

test('39. Conversational agent endpoint reports active provider and falls back cleanly when no LLM key is set', async (t) => {
  const { app, db } = service(':memory:', { LOCAL_OTP: '1' })
  const srv = app.listen(0, '127.0.0.1')
  await new Promise((r) => srv.once('listening', r))
  t.after(() => {
    srv.close()
    db.close()
  })
  const base = 'http://127.0.0.1:' + srv.address().port
  const cfg = await (await fetch(base + '/api/config')).json()
  assert.equal(cfg.agent, 'local')

  const tok = db.identify('email', 'botuser@example.org', 'Alex', null).token
  const auth = { Authorization: 'Bearer ' + tok, 'Content-Type': 'application/json' }

  const res = await (
    await fetch(base + '/api/agent/converse', {
      method: 'POST',
      headers: auth,
      body: JSON.stringify({
        utterance: 'Open 3D maps and find nearby supermarkets',
        history: [],
        context: { residence: { name: 'Burgess House' } },
      }),
    })
  ).json()
  assert.equal(res.mode, 'local')
  assert.equal(res.provider, 'local')
  assert.equal(res.plan, null)
})
