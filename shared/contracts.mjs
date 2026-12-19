// Plain-English UK Student Tenancy Contract Analyzer
// Extracts structured tenancy terms, All-Inclusive vs Private+Water bill mode,
// clear Do's & Don'ts, Landlord vs Tenant accountability, and UK Tenant Fees Act 2019 red flags.
// Runs 100% locally on-device with zero external data leakage.

import { ukCouncils } from './uk_housing.mjs'

function moneyToPence(str) {
  if (!str) return 0
  const clean = str.replace(/,/g, '')
  const m = clean.match(/(\d+(?:\.\d{1,2})?)/)
  if (!m) return 0
  const [p, f = ''] = m[1].split('.')
  return Number(p) * 100 + Number(f.padEnd(2, '0'))
}

function parseDateGuess(str) {
  if (!str) return ''
  const iso = str.match(/\b(20\d{2}-\d{2}-\d{2})\b/)
  if (iso) return iso[1]
  const dmy = str.match(/\b(\d{2})\/(\d{2})\/(20\d{2})\b/)
  if (dmy) return `${dmy[3]}-${dmy[2]}-${dmy[1]}`
  const months = {
    jan: '01',
    feb: '02',
    mar: '03',
    apr: '04',
    may: '05',
    jun: '06',
    jul: '07',
    aug: '08',
    sep: '09',
    oct: '10',
    nov: '11',
    dec: '12',
  }
  const m = str.match(/\b(\d{1,2})\s+(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\s+(20\d{2})\b/i)
  if (m) {
    return `${m[3]}-${months[m[2].toLowerCase().slice(0, 3)]}-${m[1].padStart(2, '0')}`
  }
  return ''
}

export function analyzeContract(rawText, meta = {}) {
  const text = String(rawText || '').trim()
  const lines = text
    .split(/\n+/)
    .map((l) => l.trim())
    .filter(Boolean)

  // Rent extraction (handles weekly + monthly instalments like StudentFM £140/wk / £608.36/mo)
  const monthlyExplicit =
    text.match(/£\s*([\d,]+(?:\.\d{1,2})?)\s*(?:per\s*(?:calendar\s*)?month|pcm|rolling\s*monthly)/i) ||
    text.match(/rolling\s*monthly\s*rent[^£\d]*£?\s*([\d,]+(?:\.\d{1,2})?)/i) ||
    text.match(/\b\d{2}\/\d{2}\/\d{2}\s+([\d,]+\.\d{2})\b/)
  const weeklyExplicit = text.match(/£\s*([\d,]+(?:\.\d{1,2})?)\s*(?:per\s*week|pw|weekly)/i)
  const rentLine = lines.find((l) => /\brent\b/i.test(l) && /£\s*[\d,.]+/.test(l)) || ''
  const perTenantMatch = rentLine.match(/£\s*([\d,]+(?:\.\d{1,2})?)\s*(?:per\s*(?:tenant|person|student|room))/i)
  const firstRentMatch = rentLine.match(/£\s*([\d,]+(?:\.\d{1,2})?)/)

  const weeklyRentPence = moneyToPence(weeklyExplicit?.[1] || '')
  const monthlyRentPence =
    moneyToPence(perTenantMatch?.[1] || '') ||
    moneyToPence(monthlyExplicit?.[1] || '') ||
    (weeklyRentPence ? Math.round((weeklyRentPence * 52) / 12) : moneyToPence(firstRentMatch?.[1] || ''))
  const totalRentPence = moneyToPence(firstRentMatch?.[1] || '') || monthlyRentPence
  const termlyRent = /\btermly\b|student finance/i.test(text)
  const dueDayMatch =
    text.match(/\b(\d{1,2})(?:st|nd|rd|th)?\s+(?:day\s+)?of\s+each\s+month/i) ||
    text.match(/Start\s*Date:\s*(\d{2})\/\d{2}\/\d{4}/i)
  const rentDueDay = dueDayMatch ? Math.min(28, Math.max(1, Number(dueDayMatch[1]))) : 1

  // Deposit & Scheme
  const depositLine = lines.find((l) => /\bdeposit\b/i.test(l) && /£\s*[\d,.]+/.test(l)) || ''
  const depPerTenant = depositLine.match(/£\s*([\d,]+(?:\.\d{1,2})?)\s*(?:per\s*(?:tenant|person))/i)
  const depFirst = depositLine.match(/£\s*([\d,]+(?:\.\d{1,2})?)/)
  const depositPence = moneyToPence(depPerTenant?.[1] || depFirst?.[1] || '')
  const depositTotalPence = moneyToPence(depFirst?.[1] || '')

  const scheme = /\bMy\s*Deposits?\b/i.test(text)
    ? 'MyDeposits'
    : /\bDPS\b|Deposit Protection Service/i.test(text)
      ? 'DPS'
      : /\bTDS\b|Tenancy Deposit Scheme/i.test(text)
        ? 'TDS'
        : /SafeDeposits/i.test(text)
          ? 'SafeDeposits'
          : 'Unprotected'

  // Dates & Address
  const startMatch = text.match(/Start\s*Date:\s*([^\n]+)/i) || text.match(/(?:commencing|starting|from)\s+([^\n,;.]+)/i)
  const endMatch = text.match(/End\s*Date:\s*([^\n]+)/i) || text.match(/(?:ending|to)\s+(\d{1,2}\s+\w+\s+20\d{2}|\d{2}\/\d{2}\/20\d{2}|20\d{2}-\d{2}-\d{2})/i)
  const tenancyStart = parseDateGuess(startMatch?.[1] || '')
  const tenancyEnd = parseDateGuess(endMatch?.[1] || '')

  const postcodeMatch = text.match(/\b([A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2})\b/)
  const postcode = postcodeMatch ? postcodeMatch[1].toUpperCase() : ''

  const roomMatch = text.match(/\b(Room\s+[A-Z0-9_-]+|Flat\s+\d+[A-Z]?)\b/i)
  const buildingMatch = text.match(/Building:\s*([^\n,]+)/i)
  const providerLine = lines.find((l) => /landlord'?s?\s*agent|property management|provider|studentfm|letting/i.test(l)) || ''
  const providerName =
    meta.provider ||
    providerLine.replace(/^[^:]+:\s*/, '').slice(0, 64) ||
    'Property Management Team'

  const councilMatch = ukCouncils.find(
    (c) => c.id !== 'custom' && new RegExp('\\b' + c.id.replace('_', ' ') + '\\b', 'i').test(text),
  )

  // Bills inclusivity detection (All-Inclusive PBSA vs Private House with Water/Energy)
  const billsExcluded =
    /(?:electricity|gas|water|utilities|bills)[^.\n]{0,60}\bnot\s+included\b/i.test(text)
  const billsIncluded =
    !billsExcluded &&
    (/(?:rent\s+includes|are\s+included|included\s+in\s+the\s+rent|reasonable\s+allowance\s+for\s+normal\s+residential\s+use\s+of\s+utilities)/i.test(
      text,
    ))
  const waterSeparate = billsExcluded && /\bwater\b/i.test(text)

  // Key Legal & Practical Signals
  const jointLiability = /joint\s+and\s+several/i.test(text)
  const individualLiability = /individual\s+room\s+agreement|not\s+liable\s+for\s+your\s+flatmates/i.test(text)
  const fairUseCap = /fair\s+use\s+polic/i.test(text)
  const utilityIncreasePassThrough = /supplier\s+of\s+utilities\s+increases|supplier\s+increases\s+utility\s+charges/i.test(text)
  const tvLicenceClause = /television\s+licence|tv\s+licence/i.test(text)
  const council7DayRule = /within\s+7\s+days[^.\n]{0,60}council\s+tax/i.test(text)
  const inventory24hRule = /inventory[^.\n]{0,60}within\s+24\s+hours/i.test(text)
  const notice7dPlanned = /7\s+days\s+for\s+planned\s+maintenance/i.test(text)
  const notice24h = /24\s*hours?\s*(?:written\s*)?notice|due\s+notice\s+is\s+24\s+hours/i.test(text)
  const noBreakClause = /no\s+(?:tenant\s+)?break\s+clause|bound\s+for\s+the\s+whole\s+of\s+the\s+term/i.test(text)
  const overnightGuestConsent = /overnight\s+(?:visitors?|guests?)[^.\n]{0,80}(?:written\s+consent|prior\s+notice)/i.test(text)
  const carBanClause = /private\s+motor(?:ised)?\s+vehicle[^.\n]{0,80}prohibited|keep\s+or\s+drive\s+a\s+private\s+motor/i.test(text)
  const communalDamageSplit = /divide\s+the\s+amount\s+among\s+the\s+residents|communal\s+damage.*divided/i.test(text)
  const possessionsNotInsured = /does\s+not\s+(?:cover|insure)[^.\n]{0,40}possessions/i.test(text)

  // UK Tenant Fees Act 2019 Red Flags
  const illegalCleaningFee = /mandatory\s+£?\d+.*clean|professional\s+(?:end[- ]of[- ]tenancy\s+)?cleaning\s+fee/i.test(text)
  const illegalAdminFee = /check[- ]in\s+(?:admin\s+)?fee|non[- ]refundable\s+£?\d+.*(?:admin|fee|referencing)/i.test(text)
  const assignFeeMatch = text.match(/(?:assign|surrender)[^.\n£]{0,120}£\s*(\d+)/i)
  const highAssignmentFee = assignFeeMatch && Number(assignFeeMatch[1]) > 50
  const fiveWeeksRentCapPence = weeklyRentPence
    ? weeklyRentPence * 5
    : totalRentPence
      ? Math.round((totalRentPence * 12) / 52) * 5
      : 0
  const excessiveDeposit = fiveWeeksRentCapPence > 0 && depositTotalPence > fiveWeeksRentCapPence + 500

  const clauses = []

  // 1. Rent & Payment Terms
  clauses.push({
    id: 'rent',
    title: 'Rent & Payment Schedule',
    accountability: 'Tenant Responsible',
    risk: 'safe',
    plainEnglish: monthlyRentPence
      ? `Your fixed rent is £${(monthlyRentPence / 100).toFixed(2)} per month${weeklyRentPence ? ` (£${(weeklyRentPence / 100).toFixed(2)}/week)` : ''}, due on day ${rentDueDay} of each month${termlyRent ? ' (or in 3 termly Student Finance instalments)' : ''}. You cannot withhold rent unilaterally. If rent is more than 14 days late, statutory late interest is capped at 3% above the Bank of England base rate.`
      : 'No exact £ rent figure was detected in the supplied text. Confirm the instalment schedule before signing.',
    takeaway: `Keep automatic reminders active 3 days before day ${rentDueDay}.`,
    excerpt: rentLine || 'Rent schedule clause.',
  })

  // 2. Bills Mode (All-Inclusive vs Separate + Water)
  clauses.push({
    id: 'bills_mode',
    title: billsIncluded ? 'All-Inclusive Utilities & Bills' : 'Separate Utility & Water Bills',
    accountability: billsIncluded ? 'Landlord Included (Fair Use)' : 'Tenant Responsible',
    risk: utilityIncreasePassThrough || !billsIncluded ? 'watch' : 'safe',
    plainEnglish: billsIncluded
      ? `Electricity, gas, water, sewerage, and internet are INCLUDED in your fixed rent—you do not need to split separate utility bills with flatmates.${fairUseCap ? ' A Fair Use Policy applies to excessive consumption.' : ''}${utilityIncreasePassThrough ? ' Note: Clause 4.3 allows the landlord to pass on evidenced supplier price increases with 14 days notice.' : ''}${tvLicenceClause ? ' A UK TV Licence is NOT included if you watch live TV or BBC iPlayer.' : ''}`
      : `Utilities (electricity, gas${waterSeparate ? ', water bill' : ''}, and broadband) are NOT included in your rent. Register accounts on move-in with timestamped meter photos and split costs transparently in Flatloop.`,
    takeaway: billsIncluded
      ? 'Focus on Rent & Council Tax exemption rather than monthly utility splits. Check whether you need a TV Licence.'
      : 'Record Electricity, Gas, and Water meter readings on day 1 in the Meter Vault.',
    excerpt: lines.find((l) => /utilities|bills|electricity|water/i.test(l)) || 'Utilities clause.',
  })

  // 3. Council Tax Exemption Obligation
  clauses.push({
    id: 'council_tax',
    title: 'Council Tax Student Exemption',
    accountability: 'Tenant Responsible',
    risk: 'watch',
    plainEnglish: council7DayRule
      ? `Full-time students are 100% exempt from Council Tax (Class N), BUT this contract requires you to submit your university Council Tax Exemption Certificate to the agent within 7 days of tenancy start and renew it each academic year. If you miss it and the landlord is billed, you must reimburse them within 14 days.`
      : `Full-time students pay £0 Council Tax (Class N), provided you submit your university exemption reference to your local council on move-in and renew it if your course or property changes.`,
    takeaway: councilMatch
      ? `Auto-file Class N exemption with ${councilMatch.name} and set annual renewal & graduation reminders.`
      : 'Submit your Student Exemption Reference immediately and track renewal dates.',
    excerpt: lines.find((l) => /council\s+tax/i.test(l)) || 'Council tax obligation.',
  })

  // 4. Deposit Protection
  clauses.push({
    id: 'deposit',
    title: 'Tenancy Deposit Protection',
    accountability: 'Landlord Legal Duty (30 Days)',
    risk: excessiveDeposit || scheme === 'Unprotected' ? 'flag' : 'safe',
    plainEnglish: depositTotalPence
      ? `Your £${(depositTotalPence / 100).toFixed(2)} deposit must be protected in ${scheme !== 'Unprotected' ? scheme : 'a government-approved scheme'} within 30 calendar days, with Prescribed Information issued to you. Deductions can only cover proven unpaid rent, bills, or damage beyond fair wear and tear—and you have free access to scheme ADR disputes.`
      : 'Confirm your deposit amount, protection scheme (DPS / MyDeposits / TDS), and 30-day Prescribed Information receipt.',
    takeaway: excessiveDeposit
      ? 'RED FLAG: Deposit exceeds the UK statutory 5-week rent cap under the Tenant Fees Act 2019.'
      : `Track your ${scheme} certificate ID and keep check-in photos for full refund protection.`,
    excerpt: depositLine || 'Deposit protection clause.',
  })

  // 5. UK Tenant Fees Act Red Flags
  if (illegalCleaningFee || illegalAdminFee || highAssignmentFee) {
    const flaggedLine =
      lines.find((l) => /mandatory.*clean|cleaning fee|check[- ]in.*fee|admin fee|fee of £\d+/i.test(l)) || ''
    clauses.push({
      id: 'illegal_fees',
      title: highAssignmentFee && !illegalCleaningFee && !illegalAdminFee ? 'Early Assignment / Surrender Fee Review' : 'Prohibited Fee Alert (Tenant Fees Act 2019)',
      accountability: 'Statutory Protection (UK Law)',
      risk: 'flag',
      plainEnglish:
        illegalCleaningFee || illegalAdminFee
          ? 'RED FLAG: Mandatory professional cleaning fees and check-in/admin fees are unlawful under the UK Tenant Fees Act 2019. You only need to return the flat to the same cleanliness standard recorded on your check-in inventory (fair wear and tear excluded).'
          : `RED FLAG: This contract cites a £${assignFeeMatch[1]} administration fee for tenancy assignment or early surrender (payable even if refused). Under the UK Tenant Fees Act 2019, variation/assignment fees are capped at £50 unless the landlord provides written evidence of reasonable higher actual costs.`,
      takeaway: 'Request itemised proof of reasonable costs or challenge any unlawful fee in writing.',
      excerpt: flaggedLine,
    })
  }

  // 6. Check-In Inventory 24-Hour Deadline
  if (inventory24hRule) {
    clauses.push({
      id: 'inventory_24h',
      title: 'Strict 24-Hour Check-In Inventory Window',
      accountability: 'Tenant Responsible',
      risk: 'watch',
      plainEnglish:
        'You must inspect, amend, and return the Check-In Inventory within 24 hours of collecting your keys. Any pre-existing marks, scratches, or broken fixtures not noted within 24 hours are much harder to contest against deposit deductions at move-out.',
      takeaway: 'Use Flatloop’s Photo & Video Scene Recorder on move-in day before unpacking.',
      excerpt: lines.find((l) => /inventory.*24 hours/i.test(l)) || '24-hour inventory clause.',
    })
  }

  // 7. Repairs, Entry Notice & Accountability
  clauses.push({
    id: 'repairs_access',
    title: 'Repairs, Maintenance & Entry Notice',
    accountability: 'Landlord (Structure/Heating/Water) • Tenant (Daily Care)',
    risk: notice24h || notice7dPlanned ? 'safe' : 'watch',
    plainEnglish: `Under Section 11 of the Landlord and Tenant Act 1985, the landlord MUST keep the structure, exterior, heating, hot water, pipes, and electrical supply in working order. You are responsible for routine upkeep (light bulbs, extractor filters, cleanliness) and reporting faults promptly. Entry requires ${notice7dPlanned ? '7 days notice for planned maintenance, ' : ''}24 hours notice for inspections/viewings, and zero notice only in genuine emergencies.`,
    takeaway: 'Log every repair in Flatloop immediately and sync inspection dates to your Calendar.',
    excerpt: lines.find((l) => /section 11|due notice|24 hours/i.test(l)) || 'Repairs & notice clause.',
  })

  // 8. Additional Notable Clauses (No Break, Overnight Guests, Car Ban, Communal Split, Possessions Insurance)
  const extraWatchNotes = []
  if (noBreakClause) extraWatchNotes.push('Fixed term with no automatic break clause (leaving early requires finding an approved student replacement).')
  if (overnightGuestConsent) extraWatchNotes.push('Overnight guests require advance written consent from management.')
  if (carBanClause) extraWatchNotes.push('Private motor vehicles are prohibited under the building planning Travel Plan (except move-in/out loading).')
  if (communalDamageSplit) extraWatchNotes.push('Unattributed communal-area damage may be split among residents (you have 7 days to appeal in writing).')
  if (possessionsNotInsured) extraWatchNotes.push('Landlord building insurance does NOT cover your personal belongings (laptop/phone/bike).')

  if (extraWatchNotes.length || jointLiability || individualLiability) {
    clauses.push({
      id: 'house_rules_liability',
      title: 'Occupancy Rules, Liability & Insurance',
      accountability: jointLiability ? 'Joint & Several (All Flatmates)' : 'Individual Tenant',
      risk: jointLiability || extraWatchNotes.length >= 2 ? 'watch' : 'safe',
      plainEnglish:
        (jointLiability
          ? 'Joint and several liability applies: if one named flatmate defaults on rent or damages the flat, the landlord can recover the shortfall from any named tenant. '
          : individualLiability
            ? 'Individual room liability: you are responsible for your own room and rent, not your flatmates’ rent. '
            : '') + extraWatchNotes.join(' '),
      takeaway: 'Review the Do’s & Don’ts checklist below before hosting guests, moving items, or ending your tenancy.',
      excerpt: lines.find((l) => /overnight|joint|possessions|communal/i.test(l)) || 'Occupancy rules.',
    })
  }

  // Structured Do's, Don'ts, and Accountability Matrix
  const dos = [
    inventory24hRule ? 'Document and return inventory amendments with photos/video within 24 hours of key collection.' : 'Save timestamped move-in photos and meter readings on day 1.',
    council7DayRule ? 'Submit your Student Council Tax Exemption Certificate within 7 days of tenancy start and renew annually.' : 'File your Class N Council Tax Student Exemption with your local council.',
    'Report leaks, no hot water, heating faults, or pests promptly through Flatloop so you have a dated record.',
    'Keep keys/access devices secure and return all keys on or before the tenancy End Date.',
    'Allow access when given valid notice (7 days planned maintenance / 24 hours inspection) or in emergencies.',
  ]
  const donts = [
    'Do not tamper with smoke/fire detectors or leave bikes/items in communal fire escape corridors.',
    'Do not smoke inside the flat/building, dry laundry on radiators, or bring portable heaters/candles/deep fat fryers.',
    'Do not sublet, lend your room keys/access card, or host unapproved overnight guests without written consent.',
    'Do not pay mandatory cleaning or unlawful check-in fees—challenge fees that breach the UK Tenant Fees Act 2019.',
    'Do not withhold rent unilaterally if a repair is delayed; escalate through formal written notices and ADR instead.',
  ]
  const accountability = [
    { area: 'Structure, roof, heating, hot water & utility supply', owner: 'Landlord / Agent (Section 11)' },
    { area: '30-day Deposit Protection & Prescribed Information', owner: 'Landlord / Agent (Housing Act 2004)' },
    { area: 'Rent payment, Council Tax certificate & TV Licence', owner: 'Tenant' },
    { area: 'Routine cleaning, light bulbs, filters & key security', owner: 'Tenant' },
    { area: 'Personal belongings insurance (laptop/phone)', owner: 'Tenant (Not covered by landlord policy)' },
    { area: 'Communal area damage (if culprit unidentified)', owner: communalDamageSplit ? 'Shared Residents (7-day appeal right)' : 'Responsible Party' },
  ]

  const flagCount = clauses.filter((c) => c.risk === 'flag').length
  const watchCount = clauses.filter((c) => c.risk === 'watch').length
  const score = Math.max(30, 100 - flagCount * 22 - watchCount * 6)

  return {
    title: meta.title || lines[0]?.slice(0, 72) || 'Tenancy Agreement',
    provider: providerName,
    source: meta.source || 'Imported Contract',
    analyzedAt: Date.now(),
    score,
    flagCount,
    watchCount,
    summaryPlain:
      `Contract analysed (${billsIncluded ? 'All-Inclusive Utilities' : 'Separate Utility & Water Bills'}). ` +
      (flagCount > 0
        ? `Identified ${flagCount} red flag${flagCount === 1 ? '' : 's'} and ${watchCount} key obligations requiring attention.`
        : `No prohibited fee clauses detected; ${watchCount} key tenant obligations highlighted below.`),
    // Keep backwards-compatible alias `summary8yo` for existing scripts/tests while never displaying "8yo" in UI
    summary8yo:
      `Contract analysed (${billsIncluded ? 'All-Inclusive Utilities' : 'Separate Utility & Water Bills'}). ` +
      (flagCount > 0
        ? `Identified ${flagCount} red flag${flagCount === 1 ? '' : 's'} and ${watchCount} key obligations requiring attention.`
        : `No prohibited fee clauses detected; ${watchCount} key tenant obligations highlighted below.`),
    extracted: {
      monthlyRentPence,
      weeklyRentPence,
      totalRentPence,
      rentDueDay,
      rentFrequency: termlyRent ? 'termly' : 'monthly',
      depositPence: depositPence || depositTotalPence,
      depositTotalPence,
      depositScheme: scheme,
      tenancyStart,
      tenancyEnd,
      postcode,
      roomUnit: roomMatch ? roomMatch[1] : '',
      buildingName: buildingMatch ? buildingMatch[1].trim() : '',
      councilId: councilMatch?.id || 'newcastle',
      councilName: councilMatch?.name || 'Newcastle City Council',
      billsIncluded,
      waterSeparate,
      jointLiability,
      providerName,
    },
    dos,
    donts,
    accountability,
    clauses,
    rawSnippet: text.slice(0, 4000),
  }
}
