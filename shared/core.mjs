import { sha256 } from '@noble/hashes/sha2.js'
import { bytesToHex, utf8ToBytes } from '@noble/hashes/utils.js'
var hash = (t) => bytesToHex(sha256(typeof t == 'string' ? utf8ToBytes(t) : t)),
  uid = () => bytesToHex(crypto.getRandomValues(new Uint8Array(12)))
function check(condition, message = 'Invalid request') {
  if (!condition) throw new Error(message)
}
function clean(value, max = 1200, required = true) {
  check(
    typeof value == 'string' && value.trim().length <= max && (!required || value.trim().length),
    'Check the required fields and length.',
  )
  return value.trim()
}
var fmt = (t) => '£' + (t / 100).toFixed(2)
function pence(amount) {
  check(
    typeof amount == 'string' && /^\d{1,6}(\.\d{1,2})?$/.test(amount),
    'Enter pounds with up to two decimals.',
  )
  let [pounds, fraction = ''] = amount.split('.'),
    result = Number(pounds) * 100 + Number(fraction.padEnd(2, '0'))
  check(result > 0, 'Enter an amount above zero.')
  return result
}
function allocate(total, weights) {
  check(
    Number.isSafeInteger(total) &&
      total > 0 &&
      total <= 99999999 &&
      weights.length >= 2 &&
      weights.length <= 20 &&
      weights.every((s) => Number.isInteger(s) && s >= 0 && s <= 366),
    'Check amount and weights.',
  )
  let weightSum = weights.reduce((s, n) => s + n, 0)
  check(weights.filter((s) => s > 0).length >= 2, 'Include at least two people.')
  let parts = weights.map((s, n) => ({
      i: n,
      n: Math.floor((total * s) / weightSum),
      rem: (total * s) % weightSum,
    })),
    spare = total - parts.reduce((s, n) => s + n.n, 0)
  for (let s of [...parts].sort((n, i) => i.rem - n.rem || n.i - i.i).slice(0, spare)) s.n++
  check(
    parts.every((s, n) => !weights[n] || s.n > 0),
    'The bill is too small to divide this way.',
  )
  return parts.map((s) => s.n)
}
var flows = {
    repair: {
      logged: {
        reported: 'I sent the report',
      },
      reported: {
        acknowledged: 'Log acknowledgement',
        booked: 'Log visit',
        claimed: 'Fix reported',
      },
      acknowledged: {
        booked: 'Log visit',
        claimed: 'Fix reported',
      },
      booked: {
        claimed: 'Fix reported',
        missed: 'Visit missed',
      },
      missed: {
        booked: 'Rebook visit',
        reported: 'Report again',
        claimed: 'Fix reported',
      },
      claimed: {
        confirmed: 'I checked • fixed',
        reopened: 'Still broken',
      },
      confirmed: {
        reopened: 'Issue returned',
      },
      reopened: {
        reported: 'I sent a follow-up',
        booked: 'Log visit',
        claimed: 'Fix reported',
      },
    },
    dispute: {
      draft: {
        submitted: 'I submitted it',
      },
      submitted: {
        response: 'Log response',
        escalated: 'Log escalation',
        resolved: 'Log resolution',
      },
      response: {
        escalated: 'Log escalation',
        resolved: 'Log resolution',
        submitted: 'Log reply',
      },
      escalated: {
        response: 'Log response',
        resolved: 'Log resolution',
      },
      resolved: {
        draft: 'Reopen dispute',
      },
    },
  },
  status = {
    logged: 'Logged',
    reported: 'Reported',
    acknowledged: 'Acknowledged',
    booked: 'Visit booked',
    missed: 'Missed visit',
    claimed: 'Check the fix',
    confirmed: 'Tenant confirmed',
    reopened: 'Reopened',
    draft: 'Draft',
    submitted: 'Submitted',
    response: 'Reply received',
    escalated: 'Escalated',
    resolved: 'Resolved',
    open: 'Collecting',
    settled: 'Settled',
    challenged: 'Under review',
  },
  advice = {
    logged: 'Send a written report, then record when you sent it.',
    reported: 'Ask for a reference and a visit date.',
    acknowledged: 'Agree access and confirm the visit time.',
    booked: 'Keep access instructions private. Check the result after the visit.',
    missed: 'Record the missed appointment and ask for a new date.',
    claimed: 'Check the work before closing. Record anything still wrong.',
    confirmed: 'Keep this record. Reopen if the fault returns.',
    reopened: 'Add a fresh photo or note and contact the provider again.',
    draft: 'Check the complaint route, facts and remedy before sharing.',
    submitted: 'Keep the submission reference and review the response date.',
    response: 'Check the reply against the remedy you asked for.',
    escalated: 'Record the advice or decision you receive.',
    resolved: 'Keep the outcome and any outstanding commitments.',
    open: 'Record payments here. The collector confirms receipt separately.',
    settled: 'All shares are confirmed in this ledger.',
    challenged: 'Resolve the disputed share before sending more reminders.',
  },
  routes = ['Private landlord or agent', 'Managed halls', 'University accommodation', 'Other or unsure'],
  emergency = (t) =>
    /\b(gas (smell|leak)|smell.{0,8}gas|fire\b|carbon monoxide|sparking|electric shock|immediate danger|live wires?)\b/i.test(
      t,
    )
function home(flatName, founder) {
  let data = {
    id: uid(),
    name: clean(flatName, 50),
    owner: founder.id,
    people: [founder],
    threads: [],
    rev: 0,
  }
  rotateGroup(data)
  return data
}
function rotateGroup(t) {
  let e = t.threads.find((a) => a.kind === 'group' && !a.archived)
  e && (e.archived = true)
  t.threads.unshift({
    id: uid(),
    kind: 'group',
    title: t.name,
    owner: t.owner,
    members: t.people.map((a) => a.id),
    events: [],
    seen: {},
    reactions: {},
  })
  t.rev++
}
function join(data, actor) {
  check(
    data.people.length < 20 && !data.people.some((a) => a.id === actor.id),
    'Already joined or flat at capacity.',
  )
  data.people.push(actor)
  rotateGroup(data)
}
function remove(data, actorId, memberId) {
  check(
    (data.owner === actorId || actorId === memberId) &&
      memberId !== data.owner &&
      data.people.some((r) => r.id === memberId),
    'Only the organiser can remove another member. Transfer ownership first.',
  )
  data.people = data.people.filter((r) => r.id !== memberId)
  for (let r of data.threads)
    r.members.includes(memberId) &&
      ((r.members = r.members.filter((o) => o !== memberId)),
      (r.kind === 'dm' || r.kind === 'group') && (r.archived = true))
  rotateGroup(data)
}
function view(data, actorId) {
  check(
    data.people.some((a) => a.id === actorId),
    'No flat access.',
  )
  return {
    ...data,
    threads: data.threads.filter((a) => a.members.includes(actorId)),
  }
}
function threadFor(data, threadId, actorId) {
  let result = view(data, actorId).threads.find((o) => o.id === threadId)
  check(result, 'No access to this conversation.')
  return result
}
var deadline = (t, e) => (
    check(
      Number.isSafeInteger(t) && t > e && t < e + 367 * 86400000,
      'Choose a future check within a year.',
    ),
    t
  ),
  closed = (t) => ['confirmed', 'resolved', 'settled'].includes(t)
function isDueFor(t, e) {
  return !t.due || closed(t.state) || !t.members.includes(e)
    ? false
    : t.kind === 'bill'
      ? t.owner === e || t.shares.some((a) => a.id === e && a.state === 'owed' && t.state === 'open')
      : t.owner === e
}
function dueList(data, actorId) {
  return view(data, actorId)
    .threads.filter((a) => isDueFor(a, actorId))
    .sort((a, r) => a.due - r.due)
}
function append(record, actor, now, eventType, fields) {
  let event = {
    id: uid(),
    thread: record.id,
    seq: record.events.length + 1,
    prev: record.events.at(-1)?.hash || null,
    actor: actor.id,
    name: actor.name,
    at: now,
    type: eventType,
    ...fields,
  }
  event.hash = hash(JSON.stringify(event))
  record.events.push(event)
  record.seen[actor.id] = event.seq
}
function verify(events) {
  return events.every(
    ({ hash: e, ...a }, r) =>
      a.thread === events[0].thread &&
      a.seq === r + 1 &&
      a.prev === (events[r - 1]?.hash || null) &&
      hash(JSON.stringify(a)) === e,
  )
}
function imageFields(t) {
  if (!t) return {}
  check(
    typeof t == 'string' && /^data:image\/jpeg;base64,\/9j\/[A-Za-z0-9+/=]+$/.test(t) && t.length < 960000,
    'Choose a smaller JPEG.',
  )
  let e = Uint8Array.from(atob(t.split(',')[1]), (a) => a.charCodeAt(0))
  check(e.length >= 10 && e.at(-2) === 255 && e.at(-1) === 217, 'Invalid JPEG.')
  return {
    photo: t,
    sha256: hash(e),
  }
}
function act(flatIdData, actorId, command, now = Date.now(), channel = 'app') {
  let member = flatIdData.people.find((i) => i.id === actorId)
  if (
    (check(member, 'No flat access.'),
    check(command && typeof command == 'object', 'Missing command.'),
    command.op === 'remove')
  ) {
    remove(flatIdData, actorId, command.person)
    return
  }
  if (command.op === 'transfer') {
    check(
      flatIdData.owner === actorId && flatIdData.people.some((i) => i.id === command.person),
      'Organiser access required.',
    )
    flatIdData.owner = command.person
    flatIdData.rev++
    return
  }
  let record
  if (command.op === 'create') {
    let i = command.kind
    if (
      (check(['dm', 'repair', 'dispute', 'bill'].includes(i), 'Unknown skill.'),
      (record = {
        id: uid(),
        kind: i,
        owner: actorId,
        events: [],
        seen: {},
        reactions: {},
        members: [actorId],
      }),
      i === 'dm')
    ) {
      check(
        command.person !== actorId && flatIdData.people.some((l) => l.id === command.person),
        'Select another member.',
      )
      let f = flatIdData.threads.find(
        (l) =>
          l.kind === 'dm' &&
          !l.archived &&
          l.members.includes(actorId) &&
          l.members.includes(command.person),
      )
      if (f) return f.id
      record.members.push(command.person)
      record.title = 'Direct message'
    } else {
      if (
        ((record.title = clean(command.title, 72)), (record.due = deadline(command.due, now)), i === 'bill')
      ) {
        record.total = pence(command.amount)
        check(
          Array.isArray(command.weights) &&
            command.weights.length === flatIdData.people.length &&
            command.weights[flatIdData.people.findIndex((m) => m.id === actorId)] > 0,
          'Check the bill participants.',
        )
        check(
          command.roster === flatIdData.people.map((m) => m.id).join(','),
          'The flat changed. Review the split again.',
        )
        let p = allocate(record.total, command.weights)
        record.shares = flatIdData.people
          .map((m, x) => ({
            ...m,
            weight: command.weights[x],
            amount: p[x],
            state: m.id === actorId ? 'covered' : 'owed',
          }))
          .filter((m) => m.weight)
        record.members = record.shares.map((m) => m.id)
        record.state = 'open'
      } else if (
        ((record.route = clean(command.route, 50)),
        check(routes.includes(record.route), 'Choose a provider.'),
        i === 'dispute')
      ) {
        if (((record.state = 'draft'), (record.remedy = clean(command.remedy, 400)), command.link)) {
          let p = threadFor(flatIdData, command.link, actorId)
          check(p.kind === 'repair', 'Select a repair.')
          record.link = p.id
          record.sourceHead = p.events.at(-1).hash
        }
      } else {
        record.state = 'logged'
        record.room = clean(command.room, 64)
        command.shared === true && (record.members = flatIdData.people.map((p) => p.id))
      }
      let { events: f, seen: l, reactions: d, ...u } = record
      append(record, member, now, 'created', {
        text: clean(command.text ?? '', 1200, i !== 'bill'),
        initial: structuredClone(u),
        channel: channel,
        ...imageFields(command.photo),
      })
    }
    flatIdData.threads.unshift(record)
  } else if (((record = threadFor(flatIdData, command.id, actorId)), command.op === 'seen')) {
    let i = Math.min(record.events.length, command.seq)
    if ((check(Number.isSafeInteger(i) && i >= 0), i <= (record.seen[actorId] || 0))) return record.id
    record.seen[actorId] = i
  } else if ((check(!record.archived, 'Archived conversation.'), command.op === 'message')) {
    let i = clean(command.text ?? '', 2000, !command.photo)
    command.quote &&
      check(
        record.events.some((f) => f.id === command.quote),
        'Original message unavailable.',
      )
    append(record, member, now, 'message', {
      text: i,
      quote: command.quote || null,
      ...imageFields(command.photo),
      channel: channel,
    })
  } else if (command.op === 'reference') {
    let i = threadFor(flatIdData, command.link, actorId)
    check(
      record.kind === 'group' &&
        ['repair', 'bill'].includes(i.kind) &&
        record.members.every((f) => i.members.includes(f)),
      'This thread is private to its participants.',
    )
    append(record, member, now, 'reference', {
      text: i.title,
      link: i.id,
      channel: channel,
    })
  } else if (command.op === 'react') {
    check(
      record.events.some((f) => f.id === command.event) &&
        ['👍', '❤️', '✅', '👀', '😂'].includes(command.emoji),
    )
    let i = (record.reactions[command.event] ??= {})
    i[actorId] === command.emoji ? delete i[actorId] : (i[actorId] = command.emoji)
  } else if (
    (check(
      command.expected === record.events.length,
      'This conversation changed. Review the latest entry.',
    ),
    command.op === 'advance')
  ) {
    check(
      record.owner === actorId && Object.hasOwn(flows[record.kind]?.[record.state] || {}, command.next),
      'Only the case owner can make this change at this stage.',
    )
    let i = record.state
    record.state = command.next
    record.due = closed(record.state) ? null : deadline(command.due, now)
    append(record, member, now, 'stage', {
      from: i,
      state: record.state,
      due: record.due,
      text: clean(command.text, 800),
      channel: channel,
    })
  } else if (command.op === 'observe') {
    check(
      record.kind === 'repair' &&
        record.owner !== actorId &&
        ['claimed', 'confirmed'].includes(record.state),
      'Only a different participant can add a second check here.',
    )
    check(
      ['looks fixed', 'still faulty', 'cannot check'].includes(command.verdict),
      'Choose an observation.',
    )
    let i = [...record.events].reverse().find((f) => f.type === 'stage' && f.state === 'claimed')
    check(
      i && !record.events.some((f) => f.actor === actorId && f.type === 'observation' && f.claim === i.id),
      'One second check per account per reported fix.',
    )
    command.verdict === 'still faulty' && ((record.state = 'reopened'), (record.due = now + 86400000))
    append(record, member, now, 'observation', {
      claim: i.id,
      state: record.state,
      due: record.due,
      verdict: command.verdict,
      text: clean(command.text, 800),
      channel: channel,
    })
  } else if (command.op === 'remind') {
    check(
      record.owner === actorId && record.state && !closed(record.state),
      'Only an active case owner can reschedule.',
    )
    record.due = deadline(command.due, now)
    append(record, member, now, 'reminder', {
      due: record.due,
      text: 'Follow-up rescheduled',
      channel: channel,
    })
  } else if (command.op === 'share') {
    let i = record.shares?.find((d) => d.id === command.person)
    check(i && i.id !== record.owner, 'Invalid share.')
    let f = actorId === i.id,
      l = actorId === record.owner
    check(
      (f && i.state === 'owed' && ['sent', 'disputed'].includes(command.next)) ||
        (l && i.state === 'sent' && ['received', 'owed'].includes(command.next)) ||
        (f && i.state === 'disputed' && command.next === 'owed'),
      'That payment change needs the other participant or a different stage.',
    )
    i.state = command.next
    record.state = record.shares.some((d) => d.state === 'disputed')
      ? 'challenged'
      : record.shares.every((d) => ['covered', 'received'].includes(d.state))
        ? 'settled'
        : 'open'
    record.state === 'settled' && (record.due = null)
    append(record, member, now, 'share', {
      person: i.id,
      party: i.name,
      amount: i.amount,
      share: i.state,
      state: record.state,
      text: clean(command.text ?? '', 450, ['disputed', 'owed'].includes(i.state)),
      channel: channel,
    })
  } else throw new Error('Unsupported action.')
  flatIdData.rev++
  return record.id
}
function classify(input) {
  let text = clean(input, 1200)
  return {
    kind: /dispute|complain|deduction|deposit|escalat/i.test(text)
      ? 'dispute'
      : /bill|split|electricity|broadband|invoice|£/i.test(text)
        ? 'bill'
        : 'repair',
    title: text.split(/[.\n]/)[0].slice(0, 60),
    text: text,
    room: text.match(/\b(kitchen|bedroom|bathroom|lounge|hallway|garden)\b/i)?.[0] || '',
    amount: text.match(/£\s*(\d+(?:[.]\d{1,2})?)(?![.\d])/)?.[1] || '',
    remedy: '',
  }
}
function draft(record) {
  let initial = record.events[0]
  return record.kind === 'dispute'
    ? 'Subject: ' +
        record.title +
        `

Please register my complaint and send me a reference.

` +
        initial.text +
        `

Requested outcome: ` +
        record.remedy +
        `

Please confirm the next step and your expected response date.`
    : record.kind === 'bill'
      ? record.title +
        ' • ' +
        fmt(record.total) +
        `
` +
        record.shares.map((a) => a.name + ' ' + fmt(a.amount) + ' (' + a.state + ')').join(`
`) +
        `
Please check your share and flag any errors.`
      : 'Repair request: ' +
        record.title +
        `
Location: ` +
        record.room +
        `

` +
        initial.text +
        `

` +
        (record.state === 'reopened' ? 'The issue has returned or remains unresolved. ' : '') +
        'Please confirm receipt, a reference and a proposed visit time.'
}
function brief(record) {
  check(record.state, 'Select a case.')
  return [
    'Flatloop • ' + record.kind + ' • summary for review',
    'Dates use UTC entry time. These are participant reports.',
    ...record.events
      .filter((e) => e.type !== 'message')
      .map(
        (e) =>
          new Date(e.at).toISOString().slice(0, 10) +
          '  ' +
          (e.type === 'created'
            ? 'Record opened'
            : e.type === 'observation'
              ? 'Other participant • ' + e.verdict
              : e.type === 'share'
                ? 'Share • ' + e.share
                : e.type === 'reminder'
                  ? 'Check rescheduled'
                  : status[e.state] || 'Update'),
      ),
  ].join(`
`)
}
function replyOptions(record) {
  return record.kind === 'repair'
    ? Object.keys(flows.repair[record.state] || {}).filter((e) =>
        ['acknowledged', 'booked', 'claimed'].includes(e),
      )
    : record.kind === 'dispute' && ['submitted', 'escalated'].includes(record.state)
      ? ['response']
      : []
}
export {
  hash,
  uid,
  check,
  clean,
  fmt,
  pence,
  allocate,
  flows,
  status,
  advice,
  routes,
  emergency,
  home,
  rotateGroup,
  join,
  remove,
  view,
  threadFor,
  deadline,
  closed,
  isDueFor,
  dueList,
  append,
  verify,
  imageFields,
  act,
  classify,
  draft,
  brief,
  replyOptions,
}
