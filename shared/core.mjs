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
function home(flatName, founder, meta = {}) {
  let data = {
    id: uid(),
    name: clean(flatName, 50),
    building: clean(meta.building || '', 64, false),
    flatUnit: clean(meta.flatUnit || '', 32, false),
    cluster: clean(meta.cluster || '', 48, false),
    postcode: clean(meta.postcode || '', 16, false).toUpperCase(),
    providerName: clean(meta.providerName || '', 64, false),
    billsIncluded: !!meta.billsIncluded,
    tenancyStart: clean(meta.tenancyStart || '', 20, false),
    tenancyEnd: clean(meta.tenancyEnd || '', 20, false),
    rooms: {},
    owner: founder.id,
    people: [founder],
    threads: [],
    councilTax: null,
    deposit: null,
    rent: null,
    chores: [],
    contracts: [],
    meters: [],
    calendar: [],
    evidenceMedia: [],
    todos: [],
    documents: [],
    emergencyDesk: null,
    accessPass: null,
    compliance: { gasSafety: false, eicr: false, epc: false, alarms: false, howToRent: false },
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
function nextCycleDue(freq, from = Date.now()) {
  let d = new Date(from)
  if (freq === 'daily') d.setDate(d.getDate() + 1)
  else if (freq === 'monthly') d.setMonth(d.getMonth() + 1)
  else d.setDate(d.getDate() + 7)
  return d.getTime()
}
function hubDueList(data, actorId) {
  check(
    data.people.some((a) => a.id === actorId),
    'No flat access.',
  )
  let items = []
  for (let c of data.chores || []) {
    if (!c.archived && c.due && (c.assignee === actorId || !c.assignee))
      items.push({
        id: 'chore:' + c.id,
        kind: 'chore',
        title: c.title,
        subtitle: c.frequency + ' • ' + (c.zone || 'Shared area'),
        due: c.due,
        ref: c.id,
      })
  }
  if (data.rent && data.rent.nextDue) {
    items.push({
      id: 'rent:due',
      kind: 'rent',
      title: 'Rent payment (' + fmt(data.rent.amount) + ')',
      subtitle: data.rent.frequency + ' • due day ' + data.rent.dueDay,
      due: data.rent.nextDue,
      ref: 'rent',
    })
  }
  if (data.councilTax && data.councilTax.status !== 'exempt_confirmed' && data.councilTax.due) {
    items.push({
      id: 'council:due',
      kind: 'council',
      title: 'Council tax exemption (' + (data.councilTax.councilName || 'Local council') + ')',
      subtitle: data.councilTax.status.replace(/_/g, ' '),
      due: data.councilTax.due,
      ref: 'council',
    })
  }
  if (data.deposit && data.deposit.status !== 'refunded' && data.deposit.due) {
    items.push({
      id: 'deposit:due',
      kind: 'deposit',
      title: 'Deposit check (' + fmt(data.deposit.amount || 0) + ')',
      subtitle: (data.deposit.scheme || 'Scheme') + ' • ' + data.deposit.status.replace(/_/g, ' '),
      due: data.deposit.due,
      ref: 'deposit',
    })
  }
  for (let ev of data.calendar || []) {
    if (ev.start && ev.start >= Date.now() - 86400000 && ['inspection', 'repair', 'council', 'rent'].includes(ev.category)) {
      items.push({
        id: 'cal:' + ev.id,
        kind: 'calendar',
        title: ev.title,
        subtitle: ev.category + (ev.location ? ' • ' + ev.location : ''),
        due: ev.start,
        ref: ev.id,
      })
    }
  }
  for (let td of data.todos || []) {
    if (!td.done && td.due) {
      items.push({
        id: 'todo:' + td.id,
        kind: 'todo',
        title: td.title,
        subtitle: (td.priority === 'urgent' ? 'Urgent • ' : '') + (td.notes || 'Personal to-do'),
        due: td.due,
        ref: td.id,
      })
    }
  }
  return items.sort((a, b) => a.due - b.due)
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
  if (command.op === 'building') {
    if (command.action === 'addRoom') {
      flatIdData.buildingRooms = flatIdData.buildingRooms || []
      const code = clean(command.code, 24)
      flatIdData.buildingRooms.push({
        id: uid(),
        code,
        floor: clean(command.floor || 'Floor 1', 24, false),
        cluster: clean(command.cluster || 'Cluster 1', 24, false),
        type: clean(command.type || 'Premium Studio', 36, false),
      })
      flatIdData.buildingRooms = flatIdData.buildingRooms.slice(0, 120)
      flatIdData.rev++
      return code
    }
    if (command.action === 'deleteRoom') {
      flatIdData.buildingRooms = (flatIdData.buildingRooms || []).filter(
        (r) => r.id !== command.roomId && r.code !== command.roomId,
      )
      flatIdData.rev++
      return command.roomId
    }
    if (command.name) flatIdData.name = clean(command.name, 50)
    if (command.building !== undefined) flatIdData.building = clean(command.building, 80, false)
    if (command.flatUnit !== undefined) flatIdData.flatUnit = clean(command.flatUnit, 32, false)
    if (command.cluster !== undefined) flatIdData.cluster = clean(command.cluster, 48, false)
    if (command.postcode !== undefined) flatIdData.postcode = clean(command.postcode, 16, false).toUpperCase()
    if (command.providerName !== undefined) flatIdData.providerName = clean(command.providerName, 80, false)
    if (command.billsIncluded !== undefined) flatIdData.billsIncluded = !!command.billsIncluded
    if (command.tenancyStart !== undefined) flatIdData.tenancyStart = clean(command.tenancyStart, 20, false)
    if (command.tenancyEnd !== undefined) flatIdData.tenancyEnd = clean(command.tenancyEnd, 20, false)
    if (command.tenantName && command.tenantName.trim()) {
      member.name = clean(command.tenantName, 64)
    }
    if (
      command.tenantEmail !== undefined ||
      command.tenantPhone !== undefined ||
      command.landlordName !== undefined ||
      command.agentAddress !== undefined ||
      command.portalUrl !== undefined ||
      command.guarantorStatus !== undefined ||
      command.tenantName !== undefined
    ) {
      const prevP = flatIdData.tenantProfile || {}
      flatIdData.tenantProfile = {
        tenantName: clean(command.tenantName ?? prevP.tenantName ?? member.name, 64, false),
        tenantEmail: clean(command.tenantEmail ?? prevP.tenantEmail ?? '', 96, false),
        tenantPhone: clean(command.tenantPhone ?? prevP.tenantPhone ?? '', 32, false),
        landlordName: clean(command.landlordName ?? prevP.landlordName ?? '', 96, false),
        agentAddress: clean(command.agentAddress ?? prevP.agentAddress ?? '', 160, false),
        portalUrl: clean(command.portalUrl ?? prevP.portalUrl ?? '', 180, false),
        guarantorStatus: clean(command.guarantorStatus ?? prevP.guarantorStatus ?? 'UK-resident guarantor (monthly)', 64, false),
      }
    }
    if (Array.isArray(command.buildingRooms)) {
      flatIdData.buildingRooms = command.buildingRooms.slice(0, 120).map((r) => ({
        id: r.id || uid(),
        code: clean(r.code, 24),
        floor: clean(r.floor || 'Floor 1', 24, false),
        cluster: clean(r.cluster || 'Cluster 1', 24, false),
        type: clean(r.type || 'Studio', 36, false),
      }))
    }
    if (command.room !== undefined) {
      flatIdData.rooms = flatIdData.rooms || {}
      let target = command.person && flatIdData.people.some((p) => p.id === command.person) ? command.person : actorId
      flatIdData.rooms[target] = clean(command.room, 40, false)
    }
    let grp = flatIdData.threads.find((t) => t.kind === 'group' && !t.archived)
    if (grp) grp.title = flatIdData.name
    flatIdData.rev++
    return flatIdData.id
  }
  if (command.op === 'council') {
    let validStatus = ['not_started', 'gathering_docs', 'ready_to_file', 'submitted', 'exempt_confirmed']
    let st = command.status || 'gathering_docs'
    check(validStatus.includes(st), 'Invalid council tax status.')
    let prev = flatIdData.councilTax || { docs: {}, history: [] }
    let docs = { ...(prev.docs || {}), ...(command.docs && typeof command.docs === 'object' ? command.docs : {}) }
    let dueVal = command.due ? Number(command.due) : prev.due || now + 7 * 86400000
    let entry = {
      at: now,
      by: member.name,
      status: st,
      note: clean(command.note || 'Updated council tax filing', 280, false),
    }
    flatIdData.councilTax = {
      councilId: clean(command.councilId ?? prev.councilId ?? 'newcastle', 40),
      councilName: clean(command.councilName ?? prev.councilName ?? 'Newcastle City Council', 80),
      university: clean(command.university ?? prev.university ?? '', 80, false),
      courseEnd: clean(command.courseEnd ?? prev.courseEnd ?? '', 20, false),
      renewalDate: clean(command.renewalDate ?? prev.renewalDate ?? '', 20, false),
      courseStatus: clean(command.courseStatus ?? prev.courseStatus ?? 'active_student', 32, false),
      studentRef: clean(command.studentRef ?? prev.studentRef ?? '', 60, false),
      moveInDate: clean(command.moveInDate ?? prev.moveInDate ?? flatIdData.tenancyStart ?? '', 20, false),
      previousCouncil: clean(command.previousCouncil ?? prev.previousCouncil ?? '', 80, false),
      previousCloseoutDone:
        command.previousCloseoutDone !== undefined ? !!command.previousCloseoutDone : !!prev.previousCloseoutDone,
      submissionRef: clean(command.submissionRef ?? prev.submissionRef ?? '', 60, false),
      status: st,
      docs,
      due: st === 'exempt_confirmed' ? null : dueVal,
      updatedAt: now,
      history: [...(prev.history || []).slice(-19), entry],
    }
    if (command.postToChat) {
      let grp = flatIdData.threads.find((t) => t.kind === 'group' && !t.archived)
      grp &&
        append(grp, member, now, 'message', {
          text:
            'Council Tax update (' +
            flatIdData.councilTax.councilName +
            '): ' +
            st.replace(/_/g, ' ') +
            (flatIdData.councilTax.submissionRef ? ' • Ref ' + flatIdData.councilTax.submissionRef : ''),
          quote: null,
          channel,
        })
    }
    flatIdData.rev++
    return 'council'
  }
  if (command.op === 'deposit') {
    let validStatus = [
      'pending_protection',
      'protected',
      'checkout_prep',
      'refund_requested',
      'deduction_proposed',
      'dispute_escalated',
      'refunded',
    ]
    let prev = flatIdData.deposit || { history: [] }
    let st = command.status || prev.status || 'protected'
    check(validStatus.includes(st), 'Invalid deposit status.')
    let amt =
      command.amount !== undefined && command.amount !== ''
        ? typeof command.amount === 'number'
          ? command.amount
          : pence(String(command.amount))
        : prev.amount || 0
    let ded =
      command.proposedDeduction !== undefined && command.proposedDeduction !== '' && command.proposedDeduction !== '0'
        ? typeof command.proposedDeduction === 'number'
          ? command.proposedDeduction
          : pence(String(command.proposedDeduction))
        : command.proposedDeduction === '' || command.proposedDeduction === '0'
          ? 0
          : prev.proposedDeduction || 0
    let entry = {
      at: now,
      by: member.name,
      status: st,
      note: clean(command.note || 'Updated deposit tracker', 280, false),
    }
    flatIdData.deposit = {
      amount: amt,
      scheme: clean(command.scheme ?? prev.scheme ?? 'DPS', 40),
      certificateId: clean(command.certificateId ?? prev.certificateId ?? '', 64, false),
      paidDate: clean(command.paidDate ?? prev.paidDate ?? '', 20, false),
      protectedDate: clean(command.protectedDate ?? prev.protectedDate ?? '', 20, false),
      prescribedInfoReceived:
        command.prescribedInfoReceived !== undefined ? !!command.prescribedInfoReceived : !!prev.prescribedInfoReceived,
      tenancyEnd: clean(command.tenancyEnd ?? prev.tenancyEnd ?? flatIdData.tenancyEnd ?? '', 20, false),
      checkinInventoryDone:
        command.checkinInventoryDone !== undefined ? !!command.checkinInventoryDone : !!prev.checkinInventoryDone,
      checkoutInventoryDone:
        command.checkoutInventoryDone !== undefined ? !!command.checkoutInventoryDone : !!prev.checkoutInventoryDone,
      proposedDeduction: ded,
      deductionReason: clean(command.deductionReason ?? prev.deductionReason ?? '', 300, false),
      status: st,
      due: st === 'refunded' ? null : command.due ? Number(command.due) : prev.due || now + 14 * 86400000,
      updatedAt: now,
      history: [...(prev.history || []).slice(-19), entry],
    }
    flatIdData.rev++
    return 'deposit'
  }
  if (command.op === 'rent') {
    let prev = flatIdData.rent || { payments: [], instalments: [] }
    if (command.action === 'setInstalments' && Array.isArray(command.instalments)) {
      prev.instalments = command.instalments.slice(0, 36).map((item) => ({
        id: item.id || uid(),
        chargeDate: clean(item.chargeDate, 24),
        amountPence: Number(item.amountPence || pence(String(item.amount || '0'))),
        status: item.status === 'paid' ? 'paid' : 'due',
        paidAt: item.paidAt || null,
        note: clean(item.note || '', 120, false),
      }))
      flatIdData.rent = prev
      flatIdData.rev++
      return 'rent'
    }
    if (command.action === 'addInstalment') {
      prev.instalments = prev.instalments || []
      const amt = pence(String(command.amount || '0'))
      check(amt > 0, 'Enter an instalment amount above £0.00.')
      const item = {
        id: uid(),
        chargeDate: clean(command.chargeDate, 24),
        amountPence: amt,
        status: command.status === 'paid' ? 'paid' : 'due',
        paidAt: command.status === 'paid' ? now : null,
        note: clean(command.note || '', 120, false),
      }
      prev.instalments.push(item)
      flatIdData.rent = prev
      flatIdData.rev++
      return item.id
    }
    if (command.action === 'toggleInstalment') {
      const item = (prev.instalments || []).find((x) => x.id === command.instalmentId)
      check(item, 'Instalment not found.')
      item.status = item.status === 'paid' ? 'due' : 'paid'
      item.paidAt = item.status === 'paid' ? now : null
      if (item.status === 'paid') {
        prev.payments = [
          { id: uid(), at: now, actor: actorId, name: member.name, amount: item.amountPence, note: 'Instalment ' + item.chargeDate },
          ...(prev.payments || []),
        ].slice(0, 36)
      }
      flatIdData.rent = prev
      flatIdData.rev++
      return item.id
    }
    if (command.action === 'deleteInstalment') {
      prev.instalments = (prev.instalments || []).filter((x) => x.id !== command.instalmentId)
      flatIdData.rent = prev
      flatIdData.rev++
      return command.instalmentId
    }
    if (command.action === 'markPaid') {
      check(prev.amount > 0, 'Configure a rent schedule first.')
      let pay = {
        id: uid(),
        at: now,
        actor: actorId,
        name: member.name,
        amount: prev.amount,
        note: clean(command.note || 'Rent paid', 180, false),
      }
      prev.payments = [pay, ...(prev.payments || [])].slice(0, 24)
      prev.lastPaidAt = now
      let nextD = new Date(prev.nextDue || now)
      if (prev.frequency === 'weekly') nextD.setDate(nextD.getDate() + 7)
      else if (prev.frequency === 'termly') nextD.setMonth(nextD.getMonth() + 3)
      else nextD.setMonth(nextD.getMonth() + 1)
      prev.nextDue = nextD.getTime()
      flatIdData.rent = prev
      flatIdData.rev++
      return pay.id
    }
    let freq = command.frequency || prev.frequency || 'monthly'
    check(['weekly', 'monthly', 'termly'].includes(freq), 'Choose weekly, monthly, or termly.')
    let amt =
      command.amount !== undefined && command.amount !== ''
        ? typeof command.amount === 'number'
          ? command.amount
          : pence(String(command.amount))
        : prev.amount
    check(amt > 0, 'Enter rent amount above zero.')
    let dueDay = Math.min(28, Math.max(1, Number(command.dueDay || prev.dueDay || 1)))
    let nextDue = command.nextDue ? Number(command.nextDue) : prev.nextDue || now + 7 * 86400000
    flatIdData.rent = {
      amount: amt,
      frequency: freq,
      dueDay,
      nextDue,
      reminderDays: Math.min(14, Math.max(1, Number(command.reminderDays || prev.reminderDays || 3))),
      providerRef: clean(command.providerRef ?? prev.providerRef ?? '', 80, false),
      splitMode: clean(command.splitMode ?? prev.splitMode ?? 'individual', 24),
      payments: prev.payments || [],
      lastPaidAt: prev.lastPaidAt || null,
      updatedAt: now,
    }
    flatIdData.rev++
    return 'rent'
  }
  if (command.op === 'chore') {
    flatIdData.chores = flatIdData.chores || []
    let action = command.action || 'create'
    if (action === 'create') {
      let freq = command.frequency || 'weekly'
      check(['daily', 'weekly', 'monthly'].includes(freq), 'Choose daily, weekly, or monthly.')
      let roster =
        Array.isArray(command.roster) && command.roster.length
          ? command.roster.filter((id) => flatIdData.people.some((p) => p.id === id))
          : flatIdData.people.map((p) => p.id)
      check(roster.length >= 1, 'Select at least one housemate.')
      let assignee = roster.includes(command.assignee) ? command.assignee : roster[0]
      let chore = {
        id: uid(),
        title: clean(command.title, 72),
        zone: clean(command.zone || 'Shared', 40, false) || 'Shared',
        frequency: freq,
        roster,
        assignee,
        due: command.due ? Number(command.due) : nextCycleDue(freq, now),
        completions: [],
        streak: 0,
        createdAt: now,
      }
      flatIdData.chores.unshift(chore)
      if (command.postToChat) {
        let grp = flatIdData.threads.find((t) => t.kind === 'group' && !t.archived)
        let who = flatIdData.people.find((p) => p.id === assignee)?.name || 'Flatmate'
        grp &&
          append(grp, member, now, 'message', {
            text:
              'New ' +
              freq +
              ' chore: ' +
              chore.title +
              ' (' +
              chore.zone +
              ') — assigned to ' +
              who +
              '.',
            quote: null,
            channel,
          })
      }
      flatIdData.rev++
      return chore.id
    }
    if (action === 'rebalance') {
      let ids = flatIdData.people.map((p) => p.id)
      check(ids.length >= 1, 'No members to balance.')
      flatIdData.chores.forEach((c, idx) => {
        if (!c.archived) {
          c.roster = ids
          c.assignee = ids[idx % ids.length]
        }
      })
      flatIdData.rev++
      return 'rebalanced'
    }
    let chore = flatIdData.chores.find((c) => c.id === command.choreId)
    check(chore, 'Chore not found.')
    if (action === 'complete') {
      let idx = chore.roster.indexOf(chore.assignee)
      let nextAssignee = chore.roster[(idx + 1) % chore.roster.length] || chore.assignee
      chore.completions = [
        { at: now, actor: actorId, name: member.name, note: clean(command.note || '', 160, false) },
        ...(chore.completions || []),
      ].slice(0, 30)
      chore.streak = (chore.streak || 0) + 1
      chore.lastDoneAt = now
      chore.assignee = nextAssignee
      chore.due = nextCycleDue(chore.frequency, now)
      if (command.postToChat) {
        let grp = flatIdData.threads.find((t) => t.kind === 'group' && !t.archived)
        let nextName = flatIdData.people.find((p) => p.id === nextAssignee)?.name || 'Flatmate'
        grp &&
          append(grp, member, now, 'message', {
            text:
              'Completed chore: ' +
              chore.title +
              ' (' +
              chore.frequency +
              '). Next up: ' +
              nextName +
              '.',
            quote: null,
            channel,
          })
      }
    } else if (action === 'swap') {
      let target = command.toPerson
      check(
        flatIdData.people.some((p) => p.id === target),
        'Select a current flatmate.',
      )
      chore.assignee = target
      if (!chore.roster.includes(target)) chore.roster.push(target)
    } else if (action === 'delete') {
      flatIdData.chores = flatIdData.chores.filter((c) => c.id !== chore.id)
    } else {
      throw new Error('Unsupported chore action.')
    }
    flatIdData.rev++
    return chore.id
  }
  if (command.op === 'contract') {
    flatIdData.contracts = flatIdData.contracts || []
    let entry = {
      id: uid(),
      title: clean(command.title || 'Tenancy Agreement', 80),
      provider: clean(command.provider || 'Property Management Team', 64, false),
      source: clean(command.source || 'Extracted text', 64, false),
      analyzedAt: now,
      addedBy: member.name,
      score: Number(command.score || 80),
      flagCount: Number(command.flagCount || 0),
      watchCount: Number(command.watchCount || 0),
      summaryPlain: clean(command.summaryPlain || command.summary8yo || '', 600, false),
      summary8yo: clean(command.summaryPlain || command.summary8yo || '', 600, false),
      extracted: command.extracted || {},
      dos: Array.isArray(command.dos) ? command.dos.slice(0, 12) : [],
      donts: Array.isArray(command.donts) ? command.donts.slice(0, 12) : [],
      accountability: Array.isArray(command.accountability) ? command.accountability.slice(0, 12) : [],
      clauses: Array.isArray(command.clauses) ? command.clauses.slice(0, 20) : [],
    }
    flatIdData.contracts.unshift(entry)
    flatIdData.contracts = flatIdData.contracts.slice(0, 10)
    flatIdData.rev++
    return entry.id
  }
  if (command.op === 'meter') {
    flatIdData.meters = flatIdData.meters || []
    let util = command.utility || 'electricity'
    let stage = command.stage || 'move_in'
    check(['electricity', 'gas', 'water'].includes(util), 'Select electricity, gas, or water.')
    check(['move_in', 'monthly', 'move_out'].includes(stage), 'Select move-in, monthly, or move-out.')
    let item = {
      id: uid(),
      at: now,
      actor: actorId,
      name: member.name,
      utility: util,
      stage,
      reading: clean(command.reading, 32),
      note: clean(command.note || '', 240, false),
      ...imageFields(command.photo),
    }
    item.hash = hash(JSON.stringify({ utility: item.utility, stage: item.stage, reading: item.reading, at: item.at, actor: item.actor }))
    flatIdData.meters.unshift(item)
    flatIdData.meters = flatIdData.meters.slice(0, 60)
    flatIdData.rev++
    return item.id
  }
  if (command.op === 'compliance') {
    flatIdData.compliance = {
      ...(flatIdData.compliance || {}),
      gasSafety: !!command.gasSafety,
      eicr: !!command.eicr,
      epc: !!command.epc,
      alarms: !!command.alarms,
      howToRent: !!command.howToRent,
      updatedAt: now,
    }
    flatIdData.rev++
    return 'compliance'
  }
  if (command.op === 'emergency') {
    flatIdData.emergencyDesk = {
      providerId: clean(command.providerId || 'custom', 40),
      name: clean(command.name || flatIdData.providerName || 'Management Desk', 80),
      officePhone: clean(command.officePhone || '', 24, false),
      onsitePhone: clean(command.onsitePhone || '', 24, false),
      lockoutPhone: clean(command.lockoutPhone || '', 24, false),
      email: clean(command.email || '', 120, false),
      portal: clean(command.portal || '', 180, false),
      officeHours: clean(command.officeHours || '', 160, false),
      lockoutCost: clean(command.lockoutCost || '', 180, false),
      lockoutObligations: clean(command.lockoutObligations || '', 400, false),
      updatedAt: now,
    }
    flatIdData.rev++
    return 'emergency'
  }
  if (command.op === 'calendar') {
    flatIdData.calendar = flatIdData.calendar || []
    let action = command.action || 'add'
    if (action === 'delete') {
      flatIdData.calendar = flatIdData.calendar.filter((e) => e.id !== command.eventId)
      flatIdData.rev++
      return command.eventId
    }
    if (action === 'importBatch' && Array.isArray(command.events)) {
      let added = 0
      for (let ev of command.events.slice(0, 60)) {
        if (!ev.title || !ev.start) continue
        flatIdData.calendar.push({
          id: uid(),
          title: clean(ev.title, 80),
          category: ['inspection', 'repair', 'rent', 'council', 'uni', 'other'].includes(ev.category) ? ev.category : 'uni',
          start: Number(ev.start),
          end: Number(ev.end || Number(ev.start) + 3600000),
          location: clean(ev.location || '', 80, false),
          notes: clean(ev.notes || '', 240, false),
          source: clean(ev.source || 'ics', 20, false),
          addedBy: member.name,
        })
        added++
      }
      flatIdData.calendar.sort((a, b) => a.start - b.start)
      flatIdData.calendar = flatIdData.calendar.slice(0, 120)
      flatIdData.rev++
      return String(added)
    }
    let start = Number(command.start)
    check(Number.isSafeInteger(start) && start > 0, 'Choose a valid event date and time.')
    let cat = ['inspection', 'repair', 'rent', 'council', 'uni', 'other'].includes(command.category)
      ? command.category
      : 'inspection'
    let ev = {
      id: uid(),
      title: clean(command.title, 80),
      category: cat,
      start,
      end: Number(command.end || start + 3600000),
      location: clean(command.location || flatIdData.flatUnit || flatIdData.name, 80, false),
      notes: clean(command.notes || '', 240, false),
      source: 'flatloop',
      addedBy: member.name,
    }
    flatIdData.calendar.push(ev)
    flatIdData.calendar.sort((a, b) => a.start - b.start)
    if (command.postToChat) {
      let grp = flatIdData.threads.find((t) => t.kind === 'group' && !t.archived)
      grp &&
        append(grp, member, now, 'message', {
          text:
            'Calendar scheduled (' +
            cat.toUpperCase() +
            '): ' +
            ev.title +
            ' on ' +
            new Date(ev.start).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' }),
          quote: null,
          channel,
        })
    }
    flatIdData.rev++
    return ev.id
  }
  if (command.op === 'accessPass') {
    let prev = flatIdData.accessPass || {}
    flatIdData.accessPass = {
      cardLabel: clean(command.cardLabel ?? prev.cardLabel ?? (flatIdData.flatUnit || 'Room Access Pass'), 60),
      cardUid: clean(command.cardUid ?? prev.cardUid ?? '', 48, false),
      qrPayload: clean(command.qrPayload ?? prev.qrPayload ?? '', 180, false),
      intercomPin: clean(command.intercomPin ?? prev.intercomPin ?? '', 24, false),
      biometricRequired:
        command.biometricRequired !== undefined ? !!command.biometricRequired : prev.biometricRequired !== false,
      bleTagName: clean(command.bleTagName ?? prev.bleTagName ?? '', 48, false),
      proximityAlertMeters: Math.min(10, Math.max(1, Number(command.proximityAlertMeters || prev.proximityAlertMeters || 4))),
      spareKeyHolder: clean(command.spareKeyHolder ?? prev.spareKeyHolder ?? '', 80, false),
      lastKeyPing: command.ping ? now : prev.lastKeyPing || null,
      updatedAt: now,
    }
    flatIdData.rev++
    return 'accessPass'
  }
  if (command.op === 'todo') {
    flatIdData.todos = flatIdData.todos || []
    let action = command.action || 'create'
    if (action === 'create') {
      let item = {
        id: uid(),
        title: clean(command.title, 120),
        notes: clean(command.notes || '', 300, false),
        priority: command.priority === 'urgent' ? 'urgent' : 'normal',
        due: command.due ? Number(command.due) : null,
        done: false,
        actor: actorId,
        createdAt: now,
        updatedAt: now,
      }
      flatIdData.todos.unshift(item)
      flatIdData.todos = flatIdData.todos.slice(0, 100)
      flatIdData.rev++
      return item.id
    }
    let idx = flatIdData.todos.findIndex((t) => t.id === command.todoId)
    check(idx !== -1, 'To-do item not found.')
    let item = flatIdData.todos[idx]
    if (action === 'toggle') {
      item.done = command.done !== undefined ? !!command.done : !item.done
      item.updatedAt = now
    } else if (action === 'update') {
      if (command.title !== undefined) item.title = clean(command.title, 120)
      if (command.notes !== undefined) item.notes = clean(command.notes, 300, false)
      if (command.priority !== undefined) item.priority = command.priority === 'urgent' ? 'urgent' : 'normal'
      if (command.due !== undefined) item.due = command.due ? Number(command.due) : null
      if (command.done !== undefined) item.done = !!command.done
      item.updatedAt = now
    } else if (action === 'delete') {
      flatIdData.todos.splice(idx, 1)
    } else {
      throw new Error('Unsupported to-do action.')
    }
    flatIdData.rev++
    return item.id
  }
  if (command.op === 'document') {
    flatIdData.documents = flatIdData.documents || []
    let action = command.action || 'add'
    if (action === 'delete') {
      flatIdData.documents = flatIdData.documents.filter((d) => d.id !== command.docId)
      flatIdData.rev++
      return command.docId
    }
    if (action === 'toggleVerified') {
      let item = flatIdData.documents.find((d) => d.id === command.docId)
      check(item, 'Document not found.')
      item.verified = !item.verified
      item.updatedAt = now
      flatIdData.rev++
      return item.id
    }
    if (action === 'update') {
      let item = flatIdData.documents.find((d) => d.id === command.docId)
      check(item, 'Document not found.')
      if (command.title !== undefined) item.title = clean(command.title, 90)
      if (command.category !== undefined) item.category = clean(command.category || 'submission', 32)
      if (command.target !== undefined) item.target = clean(command.target || 'Council / Landlord', 64, false)
      if (command.notes !== undefined) item.notes = clean(command.notes || '', 300, false)
      if (command.fileName) item.fileName = clean(command.fileName, 96, false)
      if (command.sha256) item.sha256 = clean(command.sha256, 64)
      if (command.verified !== undefined) item.verified = !!command.verified
      if (command.photo) Object.assign(item, imageFields(command.photo))
      item.updatedAt = now
      flatIdData.rev++
      return item.id
    }
    let doc = {
      id: uid(),
      title: clean(command.title, 90),
      category: clean(command.category || 'submission', 32),
      target: clean(command.target || 'Council / Landlord', 64, false),
      fileName: clean(command.fileName || '', 96, false),
      mimeType: clean(command.mimeType || 'application/octet-stream', 64, false),
      amountPence: Number(command.amountPence || 0),
      dueDate: clean(command.dueDate || '', 24, false),
      notes: clean(command.notes || '', 300, false),
      verified: command.verified !== undefined ? !!command.verified : true,
      sha256: clean(command.sha256 || hash(actorId + ':' + now + ':' + command.title), 64),
      ...imageFields(command.photo),
      actor: actorId,
      name: member.name,
      at: now,
    }
    flatIdData.documents.unshift(doc)
    flatIdData.documents = flatIdData.documents.slice(0, 60)
    flatIdData.rev++
    return doc.id
  }
  if (command.op === 'evidence') {
    flatIdData.evidenceMedia = flatIdData.evidenceMedia || []
    let scope = ['private_flat', 'shared_space'].includes(command.scope) ? command.scope : 'private_flat'
    let mediaType = ['video', 'image'].includes(command.mediaType) ? command.mediaType : 'video'
    let item = {
      id: uid(),
      at: now,
      actor: actorId,
      name: member.name,
      scope,
      mediaType,
      title: clean(command.title, 72),
      room: clean(command.room || 'Flat', 48, false),
      notes: clean(command.notes || '', 300, false),
      durationSec: Number(command.durationSec || 0),
      sha256: clean(command.sha256 || hash(member.id + ':' + now + ':' + command.title), 64),
      sharedToChat: !!command.postToChat,
    }
    flatIdData.evidenceMedia.unshift(item)
    flatIdData.evidenceMedia = flatIdData.evidenceMedia.slice(0, 40)
    if (command.postToChat) {
      let grp = flatIdData.threads.find((t) => t.kind === 'group' && !t.archived)
      grp &&
        append(grp, member, now, 'message', {
          text:
            'Evidence logged (' +
            (mediaType === 'video' ? 'Video ' + item.durationSec + 's' : 'Photo') +
            ' • ' +
            item.room +
            '): ' +
            item.title +
            (item.notes ? ' — ' + item.notes : '') +
            ' [SHA-256: ' +
            item.sha256.slice(0, 12) +
            ']',
          quote: null,
          channel,
        })
    }
    flatIdData.rev++
    return item.id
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
  hubDueList,
  nextCycleDue,
  append,
  verify,
  imageFields,
  act,
  classify,
  draft,
  brief,
  replyOptions,
}
