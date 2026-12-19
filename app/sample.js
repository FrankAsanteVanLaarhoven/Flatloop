import { home, join, act, routes } from '../shared/core.mjs'
import { propertyProviders, providerEmergencyProfiles } from '../shared/uk_housing.mjs'
import { analyzeContract } from '../shared/contracts.mjs'
import { personalProfile } from './personal.default.js'

const BURGESS_HOUSE_ROOMS = [
  ['BH_102', 'Floor 1', 'Cluster 1', 'Premium Studio'],
  ['BH_112', 'Floor 1', 'Cluster 1', 'Premium Studio'],
  ['BH_114', 'Floor 1', 'Cluster 1', 'Deluxe Studio'],
  ['BH_119', 'Floor 1', 'Cluster 1', 'Premium Studio'],
  ['BH_121', 'Floor 1', 'Cluster 1', 'Premium Studio'],
  ['BH_123', 'Floor 1', 'Cluster 1', 'Premium Studio'],
  ['BH_124', 'Floor 1', 'Cluster 1', 'Premium Studio'],
  ['BH_126', 'Floor 1', 'Cluster 1', 'Premium Studio'],
  ['BH_203', 'Floor 2', 'Cluster 1', 'Premium Studio'],
  ['BH_205', 'Floor 2', 'Cluster 1', 'Premium Studio'],
  ['BH_208', 'Floor 2', 'Cluster 1', 'Premium Studio'],
  ['BH_210', 'Floor 2', 'Cluster 1', 'Premium Studio'],
  ['BH_214', 'Floor 2', 'Cluster 1', 'Premium Studio'],
  ['BH_218', 'Floor 2', 'Cluster 1', 'Premium Studio'],
  ['BH_220', 'Floor 2', 'Cluster 1', 'Premium Studio'],
  ['BH_221', 'Floor 2', 'Cluster 1', 'Premium Studio'],
  ['BH_223', 'Floor 2', 'Cluster 1', 'Premium Studio'],
  ['BH_224', 'Floor 2', 'Cluster 1', 'Premium Studio'],
  ['BH_225', 'Floor 2', 'Cluster 1', 'Premium Studio'],
  ['BH_304', 'Floor 3', 'Cluster 1', 'Deluxe Studio'],
  ['BH_306', 'Floor 3', 'Cluster 1', 'Premium Studio'],
  ['BH_315', 'Floor 3', 'Cluster 1', 'Premium Studio'],
].map(([code, floor, cluster, type]) => ({ id: 'rm_' + code, code, floor, cluster, type }))

const STUDENTFM_INSTALMENTS = [
  ['02/05/2026', 60836, 'due', 'Month 1 • Rolling £140/wk (£608.36/mo)'],
  ['02/06/2026', 60836, 'due', 'Month 2 • All-inclusive utilities'],
  ['02/07/2026', 60836, 'due', 'Month 3 • All-inclusive utilities'],
  ['02/08/2026', 60836, 'due', 'Month 4 • All-inclusive utilities'],
  ['02/09/2026', 60836, 'due', 'Month 5 • All-inclusive utilities'],
  ['02/10/2026', 60836, 'due', 'Month 6 • All-inclusive utilities'],
  ['02/11/2026', 60836, 'due', 'Month 7 • All-inclusive utilities'],
  ['02/12/2026', 60836, 'due', 'Month 8 • All-inclusive utilities'],
  ['02/01/2027', 60836, 'due', 'Month 9 • All-inclusive utilities'],
  ['02/02/2027', 60836, 'due', 'Month 10 • All-inclusive utilities'],
  ['02/03/2027', 60836, 'due', 'Month 11 • All-inclusive utilities'],
  ['02/04/2027', 62804, 'due', 'Month 12 • Final balancing instalment (£7,320.00 total)'],
].map(([chargeDate, amountPence, status, note], idx) => ({
  id: 'inst_' + (idx + 1),
  chargeDate,
  amountPence,
  status,
  note,
}))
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
  act(
    o,
    'a',
    {
      op: 'rent',
      action: 'setInstalments',
      instalments: STUDENTFM_INSTALMENTS,
    },
    l(199),
  )
  act(
    o,
    'a',
    {
      op: 'building',
      agentAddress: '5-7 Mill Fold, Mill Fold Way, Ripponden, West Yorks HX6 4DJ',
      portalUrl: 'https://studentfm-burgesshouse.concurrent.co.uk/tenancy',
      guarantorStatus: 'UK-resident guarantor (monthly instalments)',
      buildingRooms: BURGESS_HOUSE_ROOMS,
    },
    l(198),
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
  const statutoryDocs = [
    {
      title: 'Assured Shorthold Tenancy Agreement (Room BH_124 • 24 Pages)',
      category: 'contract',
      target: 'Student Facility Management Ltd (Concurrent)',
      fileName: 'Burgess-House-BH124-AST-2026-2027.pdf',
      amountPence: 732000,
      verified: true,
      notes: 'Issued 29/04/2026 • Term 02/05/2026–02/05/2027 • £140/wk (£608.36/mo x11 + £628.04) • All-inclusive utilities (Cl. 3.2/4.1).',
    },
    {
      title: 'Tenancy Deposit Receipt (£500.00 Paid 20 Apr 2026)',
      category: 'deposit',
      target: 'MyDeposits Custodial',
      fileName: 'Deposit-Payment-Receipt-500GBP.pdf',
      amountPence: 50000,
      verified: true,
      notes: 'Clause 17.1–17.2 • Protected with MyDeposits Custodial within 30 calendar days of receipt.',
    },
    {
      title: 'MyDeposits Prescribed Information & Tenant’s Guide',
      category: 'deposit',
      target: 'MyDeposits Custodial (Clause 24.2.3–24.2.4)',
      fileName: 'MyDeposits-Prescribed-Info-and-Guide.pdf',
      verified: true,
      notes: 'Required within 30 days of deposit receipt; keep for end-of-tenancy refund or ADR dispute.',
    },
    {
      title: 'University Student Status & Council Tax Class N Exemption Certificate',
      category: 'council_tax',
      target: 'Newcastle City Council & StudentFM (Clause 4.8)',
      fileName: 'Student-Council-Tax-Exemption-ClassN.pdf',
      verified: false,
      notes: 'ACTION REQUIRED: Produce to StudentFM within 7 days of 02/05/2026 and renew annually (Clause 4.8).',
    },
    {
      title: '24-Hour Check-In Inventory & Condition Report (Room BH_124)',
      category: 'deposit',
      target: 'StudentFM Operations Manager (Clause 6.1)',
      fileName: 'BH124-CheckIn-Inventory-24h.pdf',
      verified: false,
      notes: 'Check, amend with timestamped photos/video, and return within 24 hours of key collection.',
    },
    {
      title: 'Energy Performance Certificate (EPC) — Burgess House',
      category: 'submission',
      target: 'Statutory Tenancy Pack (Clause 24.2.1)',
      fileName: 'Burgess-House-EPC.pdf',
      verified: true,
      notes: 'Acknowledged under Clause 24.2.1 of the signed AST.',
    },
    {
      title: 'UK Government “How to Rent” Booklet',
      category: 'submission',
      target: 'Statutory Tenancy Pack (Clause 24.2.2)',
      fileName: 'How-to-Rent-England.pdf',
      verified: true,
      notes: 'Acknowledged under Clause 24.2.2 of the signed AST.',
    },
    {
      title: 'Gas Safety Certificate / Non-Applicable Confirmation',
      category: 'submission',
      target: 'Statutory Tenancy Pack (Clause 24.2.5)',
      fileName: 'Burgess-House-Gas-Safety-Confirm.pdf',
      verified: true,
      notes: 'Acknowledged under Clause 24.2.5 of the signed AST.',
    },
  ]
  for (let idx = 0; idx < statutoryDocs.length; idx++) {
    act(o, 'a', { op: 'document', ...statutoryDocs[idx] }, l(152 - idx))
  }
  if (personalProfile) {
    act(
      o,
      'a',
      {
        op: 'building',
        name: personalProfile.residenceName || 'Burgess House • Room BH_124',
        building: personalProfile.building,
        flatUnit: personalProfile.flatUnit,
        cluster: personalProfile.cluster,
        postcode: personalProfile.postcode,
        room: personalProfile.roomLabel,
        providerName: personalProfile.providerName,
        billsIncluded: true,
        tenancyStart: personalProfile.tenancyStart,
        tenancyEnd: personalProfile.tenancyEnd,
        tenantName: personalProfile.tenantName,
        tenantEmail: personalProfile.tenantEmail,
        tenantPhone: personalProfile.tenantPhone,
        landlordName: personalProfile.landlordName,
        agentAddress: personalProfile.agentAddress,
        portalUrl: personalProfile.portalUrl,
        guarantorStatus: personalProfile.guarantorStatus,
      },
      l(140),
    )
    if (personalProfile.fullContractText) {
      const fullParsed = analyzeContract(personalProfile.fullContractText, {
        title: personalProfile.contractTitle || 'Burgess House AST — Room BH_124 (2026–2027)',
        provider: personalProfile.providerName,
        source: 'Signed 24-Page AST (Concurrent • StudentFM)',
      })
      o.contracts = []
      act(o, 'a', { op: 'contract', ...fullParsed }, l(139))
    }
    if (personalProfile.emergencyDesk) {
      act(o, 'a', { op: 'emergency', ...personalProfile.emergencyDesk }, l(138))
    }
  }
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
