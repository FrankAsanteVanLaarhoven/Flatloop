import { home, join, act, routes } from '../shared/core.mjs'
import { propertyProviders, providerEmergencyProfiles } from '../shared/uk_housing.mjs'
import { analyzeContract } from '../shared/contracts.mjs'
function sample() {
  let t = {
      id: 'a',
      name: 'Alex Morgan',
    },
    e = {
      id: 'b',
      name: 'Maya Patel',
    },
    a = {
      id: 'c',
      name: 'Owen Reed',
    },
    r = {
      id: 'd',
      name: 'Zara Khan',
    },
    o = home('Willow House', t, {
      building: 'Burgess House • St James’ Blvd',
      flatUnit: 'Room BH_124',
      cluster: 'Floor 1, Cluster 1 • Premium Studio',
      postcode: 'NE1 4BW',
      providerName: 'Student Facility Management Ltd (StudentFM)',
      billsIncluded: true,
      tenancyStart: '2026-05-02',
      tenancyEnd: '2027-05-02',
    })
  for (let g of [e, a, r]) join(o, g)
  o.rooms = {
    a: 'Room BH_124 • Premium Studio',
    b: 'Room BH_126 • Premium Studio',
    c: 'Room BH_203 • Floor 2, Cluster 1',
    d: 'Room BH_114 • Deluxe Studio',
  }
  o.threads = o.threads.slice(0, 1)
  let s = o.threads[0].id,
    n = Date.now(),
    i = 86400000,
    f = 60000,
    l = (g) => n - g * f,
    d = (g, q, H, B) =>
      act(
        o,
        g,
        {
          op: 'message',
          id: q,
          text: H,
        },
        l(B),
      ),
    u = (g, q, H) =>
      act(
        o,
        g,
        {
          op: 'create',
          route: routes[0],
          ...q,
        },
        l(H),
      ),
    p = u(
      'a',
      {
        kind: 'dm',
        person: 'b',
      },
      3510,
    )
  d('b', p, 'Could you grab some washing-up liquid?', 2980)
  d('a', p, 'Already sorted, it’s under the sink!', 2970)
  d('b', p, 'Perfect, thank you!', 90)
  let m = u(
    'a',
    {
      kind: 'dm',
      person: 'c',
    },
    3200,
  )
  d('c', m, 'I left your post on the table.', 1620)
  d('a', m, 'Thanks Owen 👍', 1610)
  let x = u(
    'a',
    {
      kind: 'dispute',
      title: 'Deposit deduction',
      text: 'The proposed cleaning deduction includes a mark visible in my check-in inventory.',
      remedy: 'Please review the inventory and send an itemised breakdown.',
      due: n + i * 4,
    },
    1570,
  )
  d('a', x, 'I’ve found the check-in inventory.', 1490)
  let v = u(
    'a',
    {
      kind: 'repair',
      title: 'Kitchen tap leak',
      room: 'Kitchen',
      shared: true,
      text: 'Water collects under the tap whenever it runs. The cupboard below is damp.',
      due: n + i,
    },
    1380,
  )
  function S(g, q, H) {
    act(
      o,
      'a',
      {
        op: 'advance',
        id: v,
        next: g,
        text: q,
        due: n + i,
        expected: o.threads.find((B) => B.id === v).events.length,
      },
      l(H),
    )
  }
  S('reported', 'I emailed the letting agent and requested a visit.', 1330)
  S('acknowledged', 'The agent replied with reference KA-104.', 1210)
  d('b', s, 'Morning! Any news on the kitchen tap?', 48)
  d('a', s, 'Yes, the plumber is coming tomorrow morning.', 43)
  S('booked', 'The plumber is due tomorrow between 10 and 12.', 42)
  act(
    o,
    'a',
    {
      op: 'reference',
      id: s,
      link: v,
    },
    l(41),
  )
  d('c', s, 'I’ll be in. I can let them through 👍', 34)
  act(
    o,
    'b',
    {
      op: 'react',
      id: s,
      event: o.threads.find((g) => g.id === s).events.at(-1).id,
      emoji: '❤️',
    },
    l(33),
  )
  let L = u(
    'b',
    {
      kind: 'bill',
      title: 'Electricity bill',
      amount: '86.40',
      weights: [1, 1, 1, 1],
      roster: 'a,b,c,d',
      text: 'This month’s meter reading is on the invoice.',
      due: n + i * 2,
    },
    24,
  )
  for (let [g, q] of [
    ['c', 'sent'],
    ['b', 'received'],
  ])
    act(
      o,
      g,
      {
        op: 'share',
        id: L,
        person: 'c',
        next: q,
        expected: o.threads.find((H) => H.id === L).events.length,
      },
      l(g === 'b' ? 20 : 21),
    )
  d('b', s, 'I’ve split the electricity bill four ways.', 16)
  act(
    o,
    'b',
    {
      op: 'reference',
      id: s,
      link: L,
    },
    l(15),
  )
  d('d', s, 'Thanks Maya, I’ll send mine this afternoon.', 5)
  act(
    o,
    'a',
    {
      op: 'council',
      councilId: 'newcastle',
      councilName: 'Newcastle City Council',
      university: 'Newcastle University',
      courseEnd: '2028-06-30',
      renewalDate: '2027-09-15',
      courseStatus: 'active_student',
      studentRef: 'NCL-EXEMPT-2026-8841',
      moveInDate: '2026-05-02',
      previousCouncil: 'Newcastle City Council (Previous Flat)',
      previousCloseoutDone: false,
      status: 'gathering_docs',
      docs: {
        student_cert: true,
        tenancy_agreement: true,
        prev_council_close: false,
        move_in_meters: true,
        checkin_inventory: true,
        deposit_cert: true,
        electoral_roll: false,
      },
      due: n + i * 3,
      note: 'Submit Student Exemption Reference within 7 days and confirm previous address close-out.',
    },
    l(220),
  )
  act(
    o,
    'a',
    {
      op: 'deposit',
      amount: '500.00',
      scheme: 'MyDeposits',
      certificateId: 'MYDEP-2026-BH124',
      paidDate: '2026-04-20',
      protectedDate: '2026-05-04',
      prescribedInfoReceived: true,
      tenancyEnd: '2027-05-02',
      checkinInventoryDone: true,
      checkoutInventoryDone: false,
      status: 'protected',
      due: n + i * 14,
      note: 'Protected in MyDeposits Custodial within 14 days of receipt.',
    },
    l(210),
  )
  act(
    o,
    'a',
    {
      op: 'rent',
      amount: '608.36',
      frequency: 'monthly',
      dueDay: 2,
      nextDue: n + i * 6,
      reminderDays: 3,
      providerRef: 'BH124-STUDENTFM',
      splitMode: 'individual',
    },
    l(200),
  )
  act(o, 'a', { op: 'emergency', ...providerEmergencyProfiles[0] }, l(195))
  act(
    o,
    'a',
    {
      op: 'accessPass',
      cardLabel: 'Burgess House • Room BH_124 Keycard',
      cardUid: 'BH124-F1C1-ACCESS',
      qrPayload: 'FLATLOOP-ACCESS:BURGESS-HOUSE:BH_124:FLOOR1-CLUSTER1',
      intercomPin: '4820#',
      biometricRequired: true,
      bleTagName: 'BH_124 Key Tag (3–5m Guard)',
      proximityAlertMeters: 4,
      spareKeyHolder: 'On-Site Reception (93–105 Burgess House)',
    },
    l(192),
  )
  act(
    o,
    'a',
    {
      op: 'calendar',
      title: 'Hot water boiler follow-up inspection (StudentFM Engineers)',
      category: 'repair',
      start: n + i,
      end: n + i + 7200000,
      location: 'Burgess House • Plant Room & Floor 1',
      notes: 'Engineers returning for follow-up temperature & pressure checks.',
    },
    l(191),
  )
  act(
    o,
    'a',
    {
      op: 'calendar',
      title: 'Quarterly room & fire-safety inspection (24h notice)',
      category: 'inspection',
      start: n + i * 9,
      end: n + i * 9 + 3600000,
      location: 'Room BH_124, Floor 1, Cluster 1',
      notes: 'Standard clause 5.5 inspection — 24h written notice required.',
    },
    l(190),
  )
  act(
    o,
    'a',
    {
      op: 'chore',
      action: 'create',
      title: 'Wipe kitchen counters & empty sink',
      zone: 'Kitchen',
      frequency: 'daily',
      roster: ['a', 'b', 'c', 'd'],
      assignee: 'a',
      due: n + 6 * 3600000,
    },
    l(190),
  )
  act(
    o,
    'b',
    {
      op: 'chore',
      action: 'create',
      title: 'Take bins & recycling out to street',
      zone: 'Bins / Hallway',
      frequency: 'weekly',
      roster: ['b', 'c', 'd', 'a'],
      assignee: 'b',
      due: n + i * 2,
    },
    l(185),
  )
  act(
    o,
    'c',
    {
      op: 'chore',
      action: 'create',
      title: 'Hoover stairs, lounge & hallway',
      zone: 'Communal',
      frequency: 'weekly',
      roster: ['c', 'd', 'a', 'b'],
      assignee: 'c',
      due: n + i * 4,
    },
    l(180),
  )
  act(
    o,
    'd',
    {
      op: 'chore',
      action: 'create',
      title: 'Deep clean fridge, oven & bathroom grout',
      zone: 'Kitchen & Bath',
      frequency: 'monthly',
      roster: ['d', 'a', 'b', 'c'],
      assignee: 'd',
      due: n + i * 11,
    },
    l(175),
  )
  const parsedContract = analyzeContract(propertyProviders[0].sampleText, {
    title: propertyProviders[0].sampleTitle,
    provider: 'Student Facility Management Ltd (StudentFM)',
    source: 'Imported Tenancy Agreement (Concurrent)',
  })
  act(o, 'a', { op: 'contract', ...parsedContract }, l(170))
  act(
    o,
    'a',
    {
      op: 'meter',
      utility: 'electricity',
      stage: 'move_in',
      reading: '48219 kWh',
      note: 'Hallway cupboard smart meter on move-in day.',
    },
    l(165),
  )
  act(
    o,
    'a',
    {
      op: 'meter',
      utility: 'gas',
      stage: 'move_in',
      reading: '19044 m³',
      note: 'External white meter box by front gate.',
    },
    l(164),
  )
  act(
    o,
    'a',
    {
      op: 'compliance',
      gasSafety: true,
      eicr: true,
      epc: true,
      alarms: true,
      howToRent: true,
    },
    l(160),
  )
  act(
    o,
    'a',
    {
      op: 'todo',
      action: 'create',
      title: 'Send university Council Tax exemption certificate to StudentFM',
      notes: 'Required within 7 days of tenancy start under Clause 4.8.',
      priority: 'urgent',
      due: n + i * 2,
    },
    l(155),
  )
  act(
    o,
    'a',
    {
      op: 'todo',
      action: 'create',
      title: 'Check hot water temperature after engineer morning visit',
      notes: 'Confirm restored pressure in Room BH_124.',
      priority: 'normal',
      due: n + i,
    },
    l(154),
  )
  act(
    o,
    'a',
    {
      op: 'document',
      title: 'Burgess House Signed AST (Room BH_124)',
      category: 'contract',
      target: 'StudentFM / Personal Archive',
      fileName: 'Burgess-House-BH124-AST.pdf',
      notes: 'Rolling monthly £608.36 • £500 MyDeposits Custodial',
    },
    l(152),
  )
  for (let g of o.threads)
    g.kind === 'bill'
      ? (g.seen.a = 2)
      : g.id === s
        ? (g.seen.a = g.events.length - 2)
        : g.id !== p && (g.seen.a = g.events.length)
  return {
    h: o,
    me: 'a',
  }
}
export { sample }
