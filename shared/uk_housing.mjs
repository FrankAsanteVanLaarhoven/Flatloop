// UK student housing reference data: registered local councils, deposit schemes,
// provider emergency/lockout desks, 1-click complaint triage catalogue, and realistic contract templates.
// No third-party landlord, council, or operator partnership is implied.

export const ukCouncils = [
  {
    id: 'newcastle',
    name: 'Newcastle City Council',
    region: 'North East',
    portal: 'https://www.newcastle.gov.uk/services/council-tax/discounts-and-exemptions/students',
    email: 'counciltax@newcastle.gov.uk',
    exemptionClass: 'Class N (Full-Time Student Exemption — 100%)',
    requiredDocs: ['student_cert', 'tenancy_agreement', 'prev_council_close', 'move_in_meters'],
  },
  {
    id: 'manchester',
    name: 'Manchester City Council',
    region: 'North West',
    portal: 'https://www.manchester.gov.uk/info/500337/discounts_and_exemptions/4280/students',
    email: 'counciltax@manchester.gov.uk',
    exemptionClass: 'Class N (Full-Time Student Exemption — 100%)',
    requiredDocs: ['student_cert', 'tenancy_agreement', 'prev_council_close', 'move_in_meters'],
  },
  {
    id: 'leeds',
    name: 'Leeds City Council',
    region: 'Yorkshire',
    portal: 'https://www.leeds.gov.uk/council-tax/discounts-and-exemptions/students',
    email: 'counciltax@leeds.gov.uk',
    exemptionClass: 'Class N (Full-Time Student Exemption — 100%)',
    requiredDocs: ['student_cert', 'tenancy_agreement', 'prev_council_close', 'move_in_meters'],
  },
  {
    id: 'bristol',
    name: 'Bristol City Council',
    region: 'South West',
    portal: 'https://www.bristol.gov.uk/residents/council-tax/discounts-and-exemptions/student-exemption',
    email: 'counciltax@bristol.gov.uk',
    exemptionClass: 'Class N (Full-Time Student Exemption — 100%)',
    requiredDocs: ['student_cert', 'tenancy_agreement', 'prev_council_close', 'move_in_meters'],
  },
  {
    id: 'sheffield',
    name: 'Sheffield City Council',
    region: 'Yorkshire',
    portal: 'https://www.sheffield.gov.uk/council-tax/discounts-exemptions/students',
    email: 'counciltax@sheffield.gov.uk',
    exemptionClass: 'Class N (Full-Time Student Exemption — 100%)',
    requiredDocs: ['student_cert', 'tenancy_agreement', 'prev_council_close', 'move_in_meters'],
  },
  {
    id: 'nottingham',
    name: 'Nottingham City Council',
    region: 'East Midlands',
    portal: 'https://www.nottinghamcity.gov.uk/information-for-residents/council-tax/council-tax-discounts-and-exemptions/students/',
    email: 'counciltax@nottinghamcity.gov.uk',
    exemptionClass: 'Class N (Full-Time Student Exemption — 100%)',
    requiredDocs: ['student_cert', 'tenancy_agreement', 'prev_council_close', 'move_in_meters'],
  },
  {
    id: 'birmingham',
    name: 'Birmingham City Council',
    region: 'West Midlands',
    portal: 'https://www.birmingham.gov.uk/info/20005/council_tax/159/student_council_tax_exemption',
    email: 'counciltax@birmingham.gov.uk',
    exemptionClass: 'Class N (Full-Time Student Exemption — 100%)',
    requiredDocs: ['student_cert', 'tenancy_agreement', 'prev_council_close', 'move_in_meters'],
  },
  {
    id: 'liverpool',
    name: 'Liverpool City Council',
    region: 'North West',
    portal: 'https://liverpool.gov.uk/council-tax/discounts-and-exemptions/student-discount-or-exemption/',
    email: 'counciltax@liverpool.gov.uk',
    exemptionClass: 'Class N (Full-Time Student Exemption — 100%)',
    requiredDocs: ['student_cert', 'tenancy_agreement', 'prev_council_close', 'move_in_meters'],
  },
  {
    id: 'edinburgh',
    name: 'City of Edinburgh Council',
    region: 'Scotland',
    portal: 'https://www.edinburgh.gov.uk/council-tax-discounts/student-discounts',
    email: 'counciltax@edinburgh.gov.uk',
    exemptionClass: 'Full-Time Student Exemption (Scotland — 100%)',
    requiredDocs: ['student_cert', 'tenancy_agreement', 'prev_council_close', 'move_in_meters'],
  },
  {
    id: 'glasgow',
    name: 'Glasgow City Council',
    region: 'Scotland',
    portal: 'https://www.glasgow.gov.uk/article/4182/Student-Discount-or-Exemption',
    email: 'counciltax@glasgow.gov.uk',
    exemptionClass: 'Full-Time Student Exemption (Scotland — 100%)',
    requiredDocs: ['student_cert', 'tenancy_agreement', 'prev_council_close', 'move_in_meters'],
  },
  {
    id: 'cardiff',
    name: 'Cardiff Council',
    region: 'Wales',
    portal: 'https://www.cardiff.gov.uk/ENG/resident/Council-tax/discounts-and-exemptions/Pages/default.aspx',
    email: 'counciltax@cardiff.gov.uk',
    exemptionClass: 'Class N (Full-Time Student Exemption — 100%)',
    requiredDocs: ['student_cert', 'tenancy_agreement', 'prev_council_close', 'move_in_meters'],
  },
  {
    id: 'camden',
    name: 'London Borough of Camden',
    region: 'London',
    portal: 'https://www.camden.gov.uk/student-discount-or-exemption',
    email: 'counciltax@camden.gov.uk',
    exemptionClass: 'Class N (Full-Time Student Exemption — 100%)',
    requiredDocs: ['student_cert', 'tenancy_agreement', 'prev_council_close', 'move_in_meters'],
  },
  {
    id: 'westminster',
    name: 'Westminster City Council',
    region: 'London',
    portal: 'https://www.westminster.gov.uk/council-tax/discounts-and-exemptions/student-exemption',
    email: 'counciltax@westminster.gov.uk',
    exemptionClass: 'Class N (Full-Time Student Exemption — 100%)',
    requiredDocs: ['student_cert', 'tenancy_agreement', 'prev_council_close', 'move_in_meters'],
  },
  {
    id: 'durham',
    name: 'Durham County Council',
    region: 'North East',
    portal: 'https://www.durham.gov.uk/article/3716/Council-Tax-student-discount',
    email: 'counciltax@durham.gov.uk',
    exemptionClass: 'Class N (Full-Time Student Exemption — 100%)',
    requiredDocs: ['student_cert', 'tenancy_agreement', 'prev_council_close', 'move_in_meters'],
  },
  {
    id: 'york',
    name: 'City of York Council',
    region: 'Yorkshire',
    portal: 'https://www.york.gov.uk/StudentCouncilTax',
    email: 'counciltax@york.gov.uk',
    exemptionClass: 'Class N (Full-Time Student Exemption — 100%)',
    requiredDocs: ['student_cert', 'tenancy_agreement', 'prev_council_close', 'move_in_meters'],
  },
  {
    id: 'oxford',
    name: 'Oxford City Council',
    region: 'South East',
    portal: 'https://www.oxford.gov.uk/council-tax-discounts-exemptions/student-council-tax-exemption',
    email: 'counciltax@oxford.gov.uk',
    exemptionClass: 'Class N (Full-Time Student Exemption — 100%)',
    requiredDocs: ['student_cert', 'tenancy_agreement', 'prev_council_close', 'move_in_meters'],
  },
  {
    id: 'cambridge',
    name: 'Cambridge City Council',
    region: 'East of England',
    portal: 'https://www.cambridge.gov.uk/council-tax-discounts-and-exemptions',
    email: 'counciltax@cambridge.gov.uk',
    exemptionClass: 'Class N (Full-Time Student Exemption — 100%)',
    requiredDocs: ['student_cert', 'tenancy_agreement', 'prev_council_close', 'move_in_meters'],
  },
  {
    id: 'custom',
    name: 'Other UK Local Council (GOV.UK lookup)',
    region: 'United Kingdom',
    portal: 'https://www.gov.uk/find-local-council',
    email: '',
    exemptionClass: 'Class N (Full-Time Student Exemption — 100%)',
    requiredDocs: ['student_cert', 'tenancy_agreement', 'prev_council_close', 'move_in_meters'],
  },
]

export const moveInDocs = [
  {
    id: 'student_cert',
    label: 'Student Status Certificate (Exemption Reference)',
    why: 'Proves full-time university enrolment for 100% Class N Council Tax exemption (often due within 7 days of tenancy start).',
    critical: true,
  },
  {
    id: 'tenancy_agreement',
    label: 'Signed Tenancy Agreement (AST / Licence)',
    why: 'Confirms liability start date, end date, and named tenants at this address.',
    critical: true,
  },
  {
    id: 'prev_council_close',
    label: 'Previous Address Council Close-Out Notice',
    why: 'Prevents double billing or arrears demands from your previous council when moving or changing university.',
    critical: true,
  },
  {
    id: 'move_in_meters',
    label: 'Move-In Utility & Water Meter Readings',
    why: 'Protects private-house tenants against previous occupant electricity, gas, and water usage.',
    critical: false,
  },
  {
    id: 'checkin_inventory',
    label: 'Check-In Inventory Returned (24h Window)',
    why: 'Many student ASTs require returning inventory amendments within 24 hours of key collection.',
    critical: true,
  },
  {
    id: 'deposit_cert',
    label: 'Deposit Protection Certificate & Prescribed Info',
    why: 'Landlord must legally protect your deposit within 30 calendar days (Housing Act 2004).',
    critical: true,
  },
  {
    id: 'electoral_roll',
    label: 'Electoral Register Update',
    why: 'Keeps UK voting registration and credit address history accurate.',
    critical: false,
  },
]

export const depositSchemes = [
  {
    id: 'MyDeposits',
    name: 'mydeposits Custodial',
    url: 'https://www.mydeposits.co.uk/tenants/get-your-deposit-back/',
  },
  {
    id: 'DPS',
    name: 'Deposit Protection Service (DPS)',
    url: 'https://www.depositprotection.com/im-a-tenant/i-want-to-get-my-deposit-back/',
  },
  {
    id: 'TDS',
    name: 'Tenancy Deposit Scheme (TDS)',
    url: 'https://www.tenancydepositscheme.com/is-my-deposit-protected/',
  },
  {
    id: 'SafeDeposits',
    name: 'SafeDeposits Scotland',
    url: 'https://www.safedepositsscotland.com/',
  },
  {
    id: 'Unprotected',
    name: 'Not yet protected / Unknown',
    url: 'https://www.gov.uk/tenancy-deposit-protection/if-your-landlord-doesnt-protect-your-deposit',
  },
]

// Provider Emergency & Lockout Desk Profiles (editable per flat)
export const providerEmergencyProfiles = [
  {
    id: 'studentfm_burgess',
    name: 'StudentFM — Burgess House (Newcastle)',
    officePhone: '+441422825026',
    onsitePhone: '+441422825026',
    lockoutPhone: '+441422825026',
    email: 'office@studentfm.co.uk',
    portal: 'https://studentfm-burgesshouse.concurrent.co.uk/tenancy',
    officeHours: 'Mon–Fri 09:00–17:30 • On-site operations office at 93–105 Burgess House',
    lockoutCost: '£0 during reception hours (ID required); £50–£80 out-of-hours callout / keycard replacement',
    lockoutObligations:
      'Under Clause 6.10 & 13.10, tenants must keep keys/access fobs secure, must not lend them, and must return all keys at tenancy end. Lost keys incur reasonable replacement cost (Tenant Fees Act 2019 requires evidence of actual cost).',
  },
  {
    id: 'unite_pbsa',
    name: 'Managed PBSA / Student Halls (24/7 Reception)',
    officePhone: '+443003038642',
    onsitePhone: '+443003038642',
    lockoutPhone: '+443003038642',
    email: '',
    portal: '',
    officeHours: '24/7 on-site security & reception desk',
    lockoutCost: 'Temporary master key open typically free at desk; replacement fob £15–£50',
    lockoutObligations:
      'Present photo ID at reception. Report lost keycards immediately so management can deactivate the lost RFID credential.',
  },
  {
    id: 'private_agent',
    name: 'Private Landlord / Letting Agent',
    officePhone: '',
    onsitePhone: '',
    lockoutPhone: '',
    email: '',
    portal: '',
    officeHours: 'Check your agency emergency out-of-hours line in your tenancy pack',
    lockoutCost: 'Out-of-hours locksmith typically £65–£120; replacement key charged at evidenced cost only',
    lockoutObligations:
      'Under the UK Tenant Fees Act 2019, landlords/agents can only charge the reasonable, evidenced cost of replacing a lost key or lock—no arbitrary penalty surcharge.',
  },
]

// 1-Click Complaint & Maintenance Triage Catalogue
export const triageCatalogue = {
  urgent: [
    {
      id: 'fire_smoke',
      label: 'Fire / Smoke / Alarm',
      icon: 'Flame',
      room: 'Building / Studio',
      text: 'URGENT SAFETY REPORT: Fire, smoke, or life-safety alarm issue reported. Evacuate immediately if unsafe, call 999, and notify on-site management.',
      emergencyCall: true,
    },
    {
      id: 'no_hot_water',
      label: 'No Hot Water',
      icon: 'Droplets',
      room: 'Bathroom / Kitchen',
      text: 'URGENT ESSENTIAL SERVICE: Loss of hot water supply to the premises. Please advise restoration timeline and engineer attendance.',
    },
    {
      id: 'no_heating',
      label: 'No Heating',
      icon: 'Flame',
      room: 'Studio / Living Area',
      text: 'URGENT ESSENTIAL SERVICE: Heating installation is not working. Under Section 11 Landlord and Tenant Act 1985, please arrange urgent repair.',
    },
    {
      id: 'water_leak',
      label: 'Water Leakage',
      icon: 'Droplets',
      room: 'Kitchen / Bathroom',
      text: 'URGENT REPAIR: Active water leak detected with risk of damp or property damage. Please isolate and attend urgently.',
    },
  ],
  standard: [
    { id: 'lights', label: 'Lights / Power', icon: 'Zap', room: 'Room / Communal', text: 'Lighting or electrical socket fault reported.' },
    { id: 'meter', label: 'Utility Meter', icon: 'Gauge', room: 'Meter Cupboard', text: 'Utility or smart meter display/reading fault.' },
    { id: 'cooker', label: 'Cooker / Hob', icon: 'Flame', room: 'Kitchen', text: 'Cooker or induction hob is not heating correctly.' },
    { id: 'internet', label: 'Internet / Wi-Fi', icon: 'Radio', room: 'Room / Studio', text: 'Building Wi-Fi or wired ethernet connection outage or severe drop.' },
    { id: 'fridge', label: 'Fridge / Freezer', icon: 'Sliders', room: 'Kitchen', text: 'Fridge or freezer not cooling to safe food temperature.' },
    { id: 'microwave_oven', label: 'Microwave / Oven', icon: 'Cpu', room: 'Kitchen', text: 'Microwave or oven appliance fault.' },
    { id: 'tv', label: 'TV / Aerial', icon: 'Monitor', room: 'Living Area', text: 'Provided TV or aerial socket fault.' },
    { id: 'window', label: 'Window / Lock', icon: 'Lock', room: 'Room / Studio', text: 'Window latch, seal, or opening mechanism is not working properly.' },
  ],
}

export const propertyProviders = [
  {
    id: 'studentfm_burgess_ast',
    name: 'StudentFM — Burgess House Studio AST (All-Inclusive)',
    sampleTitle: 'Burgess House — Room BH_124 Premium Studio AST (2026–2027)',
    sampleText: `Assured Shorthold Tenancy Agreement
Premises: Room BH_124, Premium Studio (Floor 1, Cluster 1)
Building: Burgess House, 93-105 St James' Blvd, Newcastle upon Tyne, NE1 4BW
Landlord's Agent: Student Facility Management Ltd (StudentFM), 5-7 Mill Fold, Ripponden, HX6 4DJ
Start Date: 02/05/2026
End Date: 02/05/2027
Deposit: £500.00 protected with MyDeposits Custodial within 30 calendar days. Prescribed Information and scheme leaflet served within 30 days.
Rent: £140.00 per week (£608.36 rolling monthly instalments on the 2nd of each month; £7,320.00 total). Late rent more than 14 days overdue incurs interest at 3% per annum above Bank of England base rate.
Utilities and Outgoings (Clause 3.2 & 4.1-4.8): The Rent includes normal residential use of electricity, gas, water, sewerage utility services and internet subject to Fair Use Policies. If a supplier increases utility charges during the Term, the Landlord may require the Tenant to pay the increase within 14 days with written evidence. Tenant must obtain their own TV Licence if watching live TV or BBC iPlayer.
Council Tax (Clause 4.8-4.9): The Tenant must obtain and renew a full-time student Council Tax exemption certificate and produce it to the Landlord/Agent within 7 days of the start of the Term (and within 7 days of any request). Tenant must reimburse any Council Tax paid by the Landlord if exemption is not supplied.
Notice & Entry (Clause 5.5): Due notice for entry is 7 days for planned maintenance, 24 hours for inspections/viewings/repairs, and immediate in an emergency. No notice required for Communal Areas.
House Rules (Clause 5.6-5.7): No pets (except assistance animals with written consent). No business use. Quiet hours in communal areas 11pm to 7am. Private motorised vehicles are prohibited in the city under the Building Management and Travel Plan (except loading/unloading once on move-in and move-out). Do not dry laundry on radiators. No smoking anywhere in the Building or grounds. Do not obstruct communal fire escape corridors with bicycles or items. No deep fat fryers, portable electric heaters, rice steamers, candles, incense, extra fridges or microwaves.
Inventory & Keys (Clause 6.1, 6.10, 13.10): Tenant must check, amend and return the Inventory within 24 hours of collecting the key. Take care of keys/access devices, do not lend them, and return all keys by the End Date or pay reasonable replacement/lock-change costs.
Visitors & Assignment (Clause 8.1, 8.9-8.10): Written consent required for overnight visitors. No subletting. Application to assign or surrender early incurs a £100 administration fee payable whether successful or not, and requires finding a suitable replacement student tenant. Tenancy variation at tenant request incurs £50 (or higher reasonable costs).
Landlord Repairs & Liability (Clause 11 & 12): Under Section 11 Landlord and Tenant Act 1985, Landlord keeps structure, exterior, heating, hot water, water/gas/electricity supply installations in repair. Tenant is responsible for easily replaceable items (bulbs, extraction filters, vacuum bags), keeping premises clean, and reporting disrepair/pests promptly. Communal damage where culprit is unidentified may be divided among residents with a 7-day written appeal right. Landlord insurance does NOT cover tenant personal possessions.`,
  },
  {
    id: 'private_house_ast',
    name: 'Private Shared Student House AST (Separate Bills + Water)',
    sampleTitle: 'Jesmond Shared House — 4-Bed Student AST (Separate Bills)',
    sampleText: `ASSURED SHORTHOLD TENANCY AGREEMENT
Property: 14 Osborne Road, Jesmond, Newcastle upon Tyne, NE2 2AA
Landlord / Property Management Team: Northgate Student Lettings Ltd
Term: Fixed term of 12 months commencing 1 September 2026 and ending 31 August 2027.
Rent: £2,400.00 per calendar month (£600.00 per tenant) payable on the 1st day of each month. Joint and Several Liability applies.
Security Deposit: £2,400.00 total (£600.00 per tenant) protected within 30 days in the Deposit Protection Service (DPS) custodial scheme.
Bills and Water: Electricity, gas, water bill (Northumbrian Water), sewerage, and broadband are NOT included in the rent. Tenants must register utility and water accounts on move-in with meter readings and submit Newcastle City Council Student Exemption Certificates within 14 days.
Break Clause: No tenant break clause during the initial 12-month fixed term.
Repairs & Access: Section 11 Landlord and Tenant Act 1985 applies. Minimum 24 hours written notice before entry except in emergencies.
End of Tenancy Cleaning: Tenants must pay a mandatory £220 professional end-of-tenancy cleaning fee upon check-out.`,
  },
  {
    id: 'unite_halls',
    name: 'Managed PBSA Halls Licence (All-Inclusive, Termly)',
    sampleTitle: 'City Quarter Halls — Student Room Licence (44 Weeks)',
    sampleText: `STUDENT ACCOMMODATION TENANCY AGREEMENT
Provider: City Quarter Managed Halls
Property: Flat 12C, Room 3, City Quarter, Newcastle, NE1 4ST
Term: 44 weeks from 12 September 2026 to 17 July 2027.
Rent: £185.00 per week, payable in 3 termly instalments aligned with Student Finance England dates.
Deposit: £250.00 protected with Tenancy Deposit Scheme (TDS) within 30 days.
Bills and Council Tax: Electricity, water, heating, Wi-Fi and basic contents insurance ARE included in the rent. Full-time students are exempt from Council Tax upon submitting a valid university enrolment certificate to Newcastle City Council.
Liability: Individual room agreement only — you are NOT liable for your flatmates' rent.
Repairs & Entry: 24 hours written notice for room inspections; immediate access for urgent safety repairs.
Quiet Hours: 23:00 to 07:00.`,
  },
]

export function councilById(id) {
  return ukCouncils.find((c) => c.id === id) || ukCouncils[ukCouncils.length - 1]
}

export function buildCouncilFilingPacket(flat, filing) {
  const council = councilById(filing.councilId)
  const missing = moveInDocs
    .filter((d) => d.critical && !filing.docs?.[d.id])
    .map((d) => `- [MISSING] ${d.label}`)
  const ready = moveInDocs
    .filter((d) => filing.docs?.[d.id])
    .map((d) => `- [READY] ${d.label}`)
  const occupants = (flat.people || []).map((p, i) => {
    const room = flat.rooms?.[p.id] ? ` (${flat.rooms[p.id]})` : ''
    return `  ${i + 1}. ${p.name}${room}`
  })
  return [
    `COUNCIL TAX STUDENT EXEMPTION APPLICATION (CLASS N)`,
    `To: ${council.name} (${council.email || 'Online Council Portal'})`,
    `Portal: ${council.portal}`,
    `Exemption Type: ${council.exemptionClass}`,
    ``,
    `PROPERTY & TENANCY DETAILS`,
    `Building / Flat: ${flat.building || flat.name}${flat.flatUnit ? ', ' + flat.flatUnit : ''}`,
    `Postcode: ${flat.postcode || 'Add postcode in Residence Settings'}`,
    `Tenancy Start / Move-In Date: ${filing.moveInDate || flat.tenancyStart || 'Not set'}`,
    `Tenancy End Date: ${flat.tenancyEnd || 'Not set'}`,
    `Property Management Team: ${flat.providerName || 'Not set'}`,
    ``,
    `STUDENT ELIGIBILITY & LIFECYCLE`,
    `University / Institution: ${filing.university || 'Add university name'}`,
    `Student Exemption Reference No.: ${filing.studentRef || 'Enter university exemption ref'}`,
    `Course End / Graduation Date: ${filing.courseEnd || 'Add course end date'}`,
    `Next Annual Renewal Check: ${filing.renewalDate || 'Before next academic session'}`,
    `Previous Council Close-Out: ${filing.previousCouncil || 'N/A'} (${filing.previousCloseoutDone ? 'Closed' : 'Action required'})`,
    ``,
    `FULL-TIME STUDENT OCCUPANTS (${occupants.length})`,
    ...occupants,
    ``,
    `DOCUMENT CHECKLIST`,
    ...(ready.length ? ready : ['- None marked ready yet']),
    ...(missing.length ? ['', 'OUTSTANDING BEFORE FILING:', ...missing] : ['', 'All mandatory documents marked ready.']),
    ``,
    `DECLARATION: All adult occupants at this residence are full-time students qualifying for 100% Council Tax exemption under Class N. Please confirm exemption, update records for any move/renewal, and issue confirmation for our landlord/agent.`,
  ].join('\n')
}

export function buildDepositRefundLetter(flat, deposit) {
  const pounds = deposit.amount ? '£' + (deposit.amount / 100).toFixed(2) : '£0.00'
  const scheme = depositSchemes.find((s) => s.id === deposit.scheme)?.name || deposit.scheme || 'Deposit Scheme'
  return [
    `Subject: Formal Tenancy Deposit Return Request — ${flat.building || flat.name}${flat.flatUnit ? ', ' + flat.flatUnit : ''}`,
    ``,
    `Dear ${flat.providerName || 'Landlord / Property Management Team'},`,
    ``,
    `Our tenancy at ${flat.building || flat.name}${flat.flatUnit ? ', ' + flat.flatUnit : ''} (${flat.postcode || 'UK'}) ends on ${deposit.tenancyEnd || flat.tenancyEnd || '[tenancy end date]'}.`,
    ``,
    `Please arrange the full return of our tenancy deposit of ${pounds} (Scheme: ${scheme}, Reference: ${deposit.certificateId || 'Pending confirmation'}) within 10 calendar days of tenancy end / agreement, in accordance with UK tenancy deposit scheme rules.`,
    ``,
    deposit.proposedDeduction
      ? `We do not agree to the proposed deduction of £${(deposit.proposedDeduction / 100).toFixed(2)} (${deposit.deductionReason || 'disputed'}). We hold timestamped check-in and check-out evidence and request immediate release of the undisputed balance and itemised invoices, failing which we will refer the disputed sum to free Alternative Dispute Resolution (ADR) with ${scheme}.`
      : `The premises have been returned in line with the check-in inventory, allowing for fair wear and tear.`,
    ``,
    `Kind regards,`,
    `${(flat.people || []).map((p) => p.name).join(', ')}`,
  ].join('\n')
}
