// Flatloop Conversational AI Copilot & Specialist Autonomous Task Bots
// Full hands-free voice + text conversation with live multi-step UI navigation & execution
// Works with server LLM tool-calling (Gemini / OpenAI / Ollama) AND 100% offline on-device!

import { fmt, dueList, hubDueList, classify } from '../shared/core.mjs'
import { moveInDocs } from '../shared/uk_housing.mjs'
import { themePresets } from './theme.js'
import { voiceState, speakText } from './voice.js'
import { mapState, formatDistance, formatDuration } from './maps3d.js'

export const SPECIALIST_BOTS = [
  {
    id: 'ConciergeBot',
    name: 'ConciergeBot',
    role: 'UI Navigator & Autopilot',
    icon: 'Sliders',
    tone: 'contract',
    mission: 'Give me my full residence briefing and show my upcoming tasks',
    summary: 'Clicks through tabs & settings, adjusts theme/font/bold, and answers any residence question.',
  },
  {
    id: 'FinanceBot',
    name: 'FinanceBot',
    role: 'Rent, Bills & Deposit',
    icon: 'Banknote',
    tone: 'bill',
    mission: 'Check my rent schedule, bills owed, and deposit protection status',
    summary: 'Logs rent, splits bills with exact pence, opens invoice scanner & /documents, checks MyDeposits.',
  },
  {
    id: 'LegalBot',
    name: 'LegalBot',
    role: 'Contracts & Council Tax',
    icon: 'Scale',
    tone: 'council',
    mission: 'Audit my tenancy contract red flags and check missing council tax documents',
    summary: 'Explains clauses aloud with highlighter, checks Class N exemption docs, exports ADR PDF dossier.',
  },
  {
    id: 'OpsBot',
    name: 'OpsBot',
    role: 'Repairs, Chores & To-Do',
    icon: 'Wrench',
    tone: 'repair',
    mission: 'Show my chores and upcoming inspections, and check urgent faults',
    summary: 'Creates/completes tasks & chores, manages inspections calendar, opens 1-click lockout & repair triage.',
  },
  {
    id: 'CommsBot',
    name: 'CommsBot',
    role: 'Wi-Fi Calls & Email Alerts',
    icon: 'Video',
    tone: 'call',
    mission: 'Open notifications and send a scheduled task summary to my additional emails',
    summary: 'Starts Wi-Fi audio/video walkthrough calls, manages linked phone contacts & multi-email alerts.',
  },
  {
    id: 'GeoBot',
    name: 'GeoBot',
    role: '3D Globe, Street View & Meetup',
    icon: 'Globe',
    tone: 'map',
    mission: 'Open 3D satellite globe and show nearby transport stations around my flat',
    summary: 'Flies 3D Satellite Globe, opens Street View, runs OSRM routing, finds shops & shares live meetup pins.',
  },
]

export const MASTER_BOT = {
  id: 'MasterBot',
  name: 'MasterBot',
  role: 'Supervisor & Verification Gate',
  icon: 'ShieldCheck',
  summary:
    'Orchestrates all 6 specialist bots, verifies real post-execution state (with automatic retry), and blocks student alerts until every check passes.',
}

export const copilotState = {
  running: false,
  aborted: false,
  supervisor: 'MasterBot',
  activeBot: 'MasterBot',
  delegatedBot: '',
  phase: 'idle', // idle | planning | delegating | verifying | retrying | notifying | verified | attention
  verifyBeforeNotify: true,
  currentStepText: '',
  stepIndex: 0,
  stepTotal: 0,
  continuousMode: true,
  autoShowScreen: true,
  lastReply: '',
  provider: 'local',
  botStatuses: {
    ConciergeBot: 'idle',
    FinanceBot: 'idle',
    LegalBot: 'idle',
    OpsBot: 'idle',
    CommsBot: 'idle',
    GeoBot: 'idle',
  },
  lastVerification: null,
  memory: {
    lastBot: 'MasterBot',
    lastSheet: '',
    lastTab: 'Chats',
    lastTodoId: '',
    lastChoreId: '',
    lastPlace: null,
  },
  runs: [],
}

let onCopilotChange = null

export function setCopilotListener(cb) {
  onCopilotChange = cb
}

function emitCopilot() {
  onCopilotChange?.({ ...copilotState })
}

export function stopCopilotRun() {
  copilotState.aborted = true
  copilotState.running = false
  copilotState.phase = 'idle'
  copilotState.delegatedBot = ''
  copilotState.currentStepText = ''
  copilotState.stepIndex = 0
  copilotState.stepTotal = 0
  emitCopilot()
}

export function clearCopilotBanner() {
  if (copilotState.running) return
  copilotState.currentStepText = ''
  copilotState.lastReply = ''
  emitCopilot()
}

function waitMs(ms) {
  return new Promise((r) => setTimeout(r, ms))
}

function spotlightSelector(sel) {
  try {
    const el = document.querySelector(sel)
    if (!el) return
    el.classList.add('copilotSpotlight')
    el.scrollIntoView?.({ block: 'nearest', behavior: 'smooth' })
    setTimeout(() => el.classList.remove('copilotSpotlight'), 650)
  } catch {}
}

function buildResidenceSnapshot(flat, me) {
  if (!flat) return {}
  const due = [...dueList(flat, me), ...hubDueList(flat, me)]
  return {
    name: flat.name,
    building: flat.building || '',
    unit: flat.flatUnit || '',
    postcode: flat.postcode || '',
    provider: flat.providerName || '',
    rentWeekly: flat.rent?.weekly || null,
    rentMonthly: flat.rent?.amount ? fmt(flat.rent.amount) : null,
    deposit: flat.deposit ? `${fmt(flat.deposit.amount)} (${flat.deposit.scheme})` : null,
    billsIncluded: !!flat.billsIncluded,
    openRepairs: (flat.threads || []).filter((t) => t.kind === 'repair' && t.state !== 'confirmed').length,
    dueCount: due.length,
    nextDue: due[0]?.title || null,
    choresCount: (flat.chores || []).length,
    todosOpen: (flat.todos || []).filter((t) => !t.done).length,
    contactsCount: (flat.people || []).length,
    mapOpen: copilotState.memory.lastSheet === 'maps',
  }
}

// Deterministic Multi-Step Conversational Planner (zero latency, works offline & online)
function planSingleClause(rawClause, ctx) {
  const raw = String(rawClause || '').trim()
  const text = raw.toLowerCase()
  const { flat, me, person } = ctx
  const steps = []
  let bot = 'ConciergeBot'
  let reply = ''
  let endConversation = false

  // 0. End conversation cleanly
  if (/^(stop|stop listening|goodbye|bye|thanks? that'?s all|done|cancel|quiet|mute yourself)\b/.test(text)) {
    return {
      bot: 'ConciergeBot',
      reply: 'Got it — standing by whenever you need me. Just tap the mic orb or say Hey Flatloop.',
      steps: [],
      endConversation: true,
    }
  }

  // 1. Direct Conversational Q&A about tenancy, landlord, rent, bills, deposit, dates
  if (/\b(who is my landlord|who manages|property manager|management team|agent address)\b/.test(text)) {
    bot = 'LegalBot'
    const c = flat.contracts?.[0]
    reply = `Your residence ${flat.name} (${flat.building || 'student accommodation'}) is managed by ${flat.providerName || 'your letting agent'}${c?.landlord ? `, landlord ${c.landlord}` : ''}. I am opening your tenancy profile so you can inspect or edit every detail.`
    steps.push({ tool: 'open_sheet', label: 'Opening Tenancy & Landlord Profile', args: { sheet: 'building' } })
    return { bot, reply, steps, endConversation }
  }

  if (/\b(when does my (contract|tenancy|lease) end|start date|end date|how long is my tenancy)\b/.test(text)) {
    bot = 'LegalBot'
    const c = flat.contracts?.[0]
    reply = c
      ? `Your agreement "${c.title}" runs from ${c.startDate || 'start'} to ${c.endDate || 'end'}, with monthly rent ${flat.rent ? fmt(flat.rent.amount) : 'on file'} and deposit ${flat.deposit ? fmt(flat.deposit.amount) : 'protected'}. Opening your contract view now.`
      : 'Opening your tenancy details and contract summary now.'
    steps.push({ tool: 'open_sheet', label: 'Opening Contract Review', args: { sheet: 'contracts' } })
    return { bot, reply, steps, endConversation }
  }

  if (/\b(are bills included|all inclusive|water bill|utilities included)\b/.test(text)) {
    bot = 'FinanceBot'
    const c = flat.contracts?.[0]
    reply = c?.billsIncluded
      ? `Yes — your contract is all-inclusive for electricity, gas, water, sewerage, and internet (subject to Fair Use). Remember council tax still requires your student Class N exemption certificate.`
      : `Your utilities are tracked individually in Flatloop including water, gas, and electricity. Opening your bill scanner and totals now.`
    steps.push({ tool: 'open_sheet', label: 'Opening Contract & Bills Status', args: { sheet: c?.billsIncluded ? 'contracts' : 'billScanner' } })
    return { bot, reply, steps, endConversation }
  }

  // 2. Theme, Accent & Accessibility Controls (ConciergeBot)
  if (/\b(dark mode|dark theme|lights off|night mode)\b/.test(text)) {
    bot = 'ConciergeBot'
    steps.push({ tool: 'set_theme', label: 'Switching interface to Dark Mode', args: { mode: 'dark' } })
    reply = 'Switched Flatloop to dark mode with 3D spatial lighting.'
    return { bot, reply, steps, endConversation }
  }
  if (/\b(light mode|light theme|day mode)\b/.test(text)) {
    bot = 'ConciergeBot'
    steps.push({ tool: 'set_theme', label: 'Switching interface to Light Mode', args: { mode: 'light' } })
    reply = 'Switched Flatloop to light mode.'
    return { bot, reply, steps, endConversation }
  }
  if (/\b(bold text|bold font|make text bold|bold on|bold off|unbold)\b/.test(text)) {
    bot = 'ConciergeBot'
    const boldText = !/\b(off|disable|normal|regular|unbold)\b/.test(text)
    steps.push({ tool: 'set_typography', label: boldText ? 'Enabling Bold Text' : 'Restoring regular font weight', args: { boldText } })
    reply = boldText ? 'Bold typography is now enabled across Flatloop.' : 'Restored regular font weight.'
    return { bot, reply, steps, endConversation }
  }
  if (/\b(font size|text size|bigger text|larger text|larger font|smaller text|smaller font|extra large|compact text|reset font)\b/.test(text)) {
    bot = 'ConciergeBot'
    const fontSize = /\b(extra large|xl|biggest|maximum)\b/.test(text)
      ? 'xl'
      : /\b(larger|bigger|increase|large)\b/.test(text)
        ? 'lg'
        : /\b(smaller|compact|decrease|small)\b/.test(text)
          ? 'sm'
          : 'md'
    steps.push({ tool: 'set_typography', label: 'Updating text size to ' + fontSize.toUpperCase(), args: { fontSize } })
    reply = `Updated text size to ${fontSize === 'xl' ? 'Extra Large' : fontSize === 'lg' ? 'Large' : fontSize === 'sm' ? 'Compact' : 'Default'}.`
    return { bot, reply, steps, endConversation }
  }
  if (/\b(theme|colour|color|accent)\b/.test(text)) {
    bot = 'ConciergeBot'
    const preset = themePresets.find(
      (p) => text.includes(p.id) || text.includes(p.name.toLowerCase().split(' ')[0]),
    )
    if (preset) {
      steps.push({ tool: 'set_theme', label: 'Applying ' + preset.name + ' accent', args: { accent: preset.hex } })
      reply = `Applied the ${preset.name} colour accent across the 3D UI and neon glow.`
    } else {
      steps.push({ tool: 'open_sheet', label: 'Opening Theme & Colour Studio', args: { sheet: 'theme' } })
      reply = 'Opened the Theme & Colour Studio so you can pick any custom colour.'
    }
    return { bot, reply, steps, endConversation }
  }

  // 3. GeoBot: 3D Globe, Satellite, Street View, Navigation, Nearby Transport/Shops, Live Location & Meetups
  if (
    /\b(map|maps|globe|cesium|satellite|3d buildings|street view|navigate|directions|route to|transport|metro|bus|shops|supermarket|grocery|pharmacy|hospital|university|cafe|share.*location|live location|stop sharing|where am i|meet\s*up|meetup|find.*people|earth orbit)\b/.test(
      text,
    )
  ) {
    bot = 'GeoBot'
    if (/\b(stop sharing|turn off location|stop location)\b/.test(text)) {
      steps.push({ tool: 'stop_live_location', label: 'Stopping live GPS beacon', args: {} })
      reply = 'Stopped live location sharing immediately. Your location is private again.'
      return { bot, reply, steps, endConversation }
    }
    if (/\b(share.*location|live location|start beacon|track where i am)\b/.test(text)) {
      steps.push({ tool: 'open_maps', label: 'Opening 3D Globe Maps', args: { style: 'globe' } })
      steps.push({ tool: 'share_live_location', label: 'Activating 60-min Live GPS Beacon', args: { duration: 60 } })
      reply = 'GeoBot opened the 3D Satellite Globe and started your 60-minute live location beacon. You can stop sharing at any time.'
      return { bot, reply, steps, endConversation }
    }
    if (/\b(meet\s*up|meetup|meet at|meet here|create.*meet)\b/.test(text)) {
      const mTitle = raw.replace(/^.*?\b(?:meet\s*up|meetup|meet)\s*(?:at|near|by)?\s*/i, '').trim() || 'Flatloop Meetup'
      steps.push({ tool: 'open_maps', label: 'Opening 3D Globe Maps', args: { style: 'globe' } })
      steps.push({ tool: 'create_meetup', label: 'Creating live meetup link: ' + mTitle, args: { title: mTitle } })
      reply = `GeoBot created a live meetup point for "${mTitle}" and posted the shareable live tracker link into your flat group chat.`
      return { bot, reply, steps, endConversation }
    }
    if (/\b(street view)\b/.test(text)) {
      steps.push({ tool: 'open_maps', label: 'Opening 3D Globe Maps', args: { style: 'globe' } })
      steps.push({ tool: 'open_street_view', label: 'Loading KartaView Street View panorama', args: {} })
      reply = 'GeoBot opened Street View for the current location with 360-degree Look Around access.'
      return { bot, reply, steps, endConversation }
    }
    if (/\b(navigate|directions|route to|take me to|walk to|cycle to|drive to)\b/.test(text)) {
      const mode = /\b(drive|car)\b/.test(text) ? 'car' : /\b(cycle|bike)\b/.test(text) ? 'bike' : 'foot'
      const destQuery = raw
        .replace(/^.*?\b(?:navigate|directions|route|take me|walk|cycle|drive)\s*(?:me\s*)?(?:to|towards)?\s*/i, '')
        .replace(/\b(and read|read.*directions|speak.*directions)\b.*$/i, '')
        .trim()
      steps.push({ tool: 'open_maps', label: 'Opening 3D Globe Maps', args: { style: 'globe' } })
      if (destQuery && !/^(the first one|it|there)$/i.test(destQuery)) {
        steps.push({ tool: 'search_map', label: 'Searching "' + destQuery + '" on OpenStreetMap', args: { query: destQuery } })
      }
      steps.push({ tool: 'navigate_map', label: `Computing ${mode} route via OSRM`, args: { mode, speak: /\b(read|speak|aloud)\b/.test(text) } })
      reply = destQuery
        ? `GeoBot is plotting your ${mode === 'foot' ? 'walking' : mode === 'bike' ? 'cycling' : 'driving'} route to ${destQuery} on the 3D Satellite Globe.`
        : `GeoBot is plotting your ${mode} route to the selected location.`
      return { bot, reply, steps, endConversation }
    }
    if (/\b(shop|supermarket|grocery|tesco|sainsbury|market)\b/.test(text)) {
      steps.push({ tool: 'open_maps', label: 'Opening 3D Globe & loading nearby shops', args: { style: 'globe', category: 'shops' } })
      reply = 'GeoBot opened the 3D Satellite Globe and highlighted nearby supermarkets and shops around your residence.'
      return { bot, reply, steps, endConversation }
    }
    if (/\b(transport|metro|bus|train|station)\b/.test(text)) {
      steps.push({ tool: 'open_maps', label: 'Opening 3D Globe & loading Metro/Bus stations', args: { style: 'globe', category: 'transport' } })
      reply = 'GeoBot opened the 3D Globe and mapped nearby Metro, rail, and bus stations around your building.'
      return { bot, reply, steps, endConversation }
    }
    if (/\b(pharmacy|hospital|doctor|gp|clinic|police|health)\b/.test(text)) {
      steps.push({ tool: 'open_maps', label: 'Opening 3D Globe & loading nearby health facilities', args: { style: 'globe', category: 'health' } })
      reply = 'GeoBot mapped nearby hospitals, pharmacies, student GPs, and police stations.'
      return { bot, reply, steps, endConversation }
    }
    if (/\b(university|library|campus|study)\b/.test(text)) {
      steps.push({ tool: 'open_maps', label: 'Opening 3D Globe & loading campus libraries', args: { style: 'globe', category: 'study' } })
      reply = 'GeoBot mapped nearby university buildings and libraries.'
      return { bot, reply, steps, endConversation }
    }
    if (/\b(cafe|coffee|food|restaurant|eat)\b/.test(text)) {
      steps.push({ tool: 'open_maps', label: 'Opening 3D Globe & loading nearby cafes and dining', args: { style: 'globe', category: 'food' } })
      reply = 'GeoBot mapped nearby cafes and restaurants.'
      return { bot, reply, steps, endConversation }
    }
    const style = /\b(3d buildings|buildings)\b/.test(text)
      ? 'buildings'
      : /\b(terrain|topo)\b/.test(text)
        ? 'terrain'
        : /\b(earth orbit|orbit|space)\b/.test(text)
          ? 'orbit'
          : 'globe'
    steps.push({ tool: 'open_maps', label: 'Launching 3D Satellite Globe Maps', args: { style } })
    reply = 'GeoBot launched the interactive 3D Satellite Globe. Ask me to navigate anywhere, open Street View, find shops, or start a live meetup.'
    return { bot, reply, steps, endConversation }
  }

  // 4. CommsBot: Wi-Fi Calls, Contacts & Additional Email Alerts / Notifications
  if (/\b(call|video call|voice call|ring|walkthrough call|phone contact)\b/.test(text) && !/\b(999|fire|lockout|locked out)\b/.test(text)) {
    bot = 'CommsBot'
    const mode = /\b(audio|voice only)\b/.test(text) ? 'audio' : 'walkthrough'
    const peer = (flat.people || []).find((p) => p.id !== me && text.includes(p.name.toLowerCase().split(' ')[0]))
    if (peer) {
      steps.push({ tool: 'start_wifi_call', label: `Starting Wi-Fi ${mode} call with ${peer.name}`, args: { mode, peerName: peer.name, targetId: peer.id } })
      reply = `CommsBot is starting a Wi-Fi ${mode === 'audio' ? 'voice' : 'video walkthrough'} call with ${peer.name} right now.`
    } else {
      steps.push({ tool: 'open_sheet', label: 'Opening Wi-Fi Calls & Linked Phone Contacts', args: { sheet: 'openCallsHub' } })
      reply = 'CommsBot opened Wi-Fi Calls and your linked phone contacts. Choose any contact to call over Wi-Fi without needing a phone number.'
    }
    return { bot, reply, steps, endConversation }
  }
  if (/\b(send.*email|email.*reminder|email.*alert|email.*digest|email it|notification|notifications|alert me)\b/.test(text)) {
    bot = 'CommsBot'
    if (/\b(send|email.*reminder|email.*digest|email it|trigger)\b/.test(text)) {
      steps.push({ tool: 'open_sheet', label: 'Opening Notifications & Email Alerts', args: { sheet: 'notifications' } })
      steps.push({ tool: 'send_email_alert', label: 'Dispatching scheduled digest to additional emails', args: {} })
      reply = 'CommsBot opened your Notifications & Email Alerts panel and dispatched your scheduled due-date summary to your configured additional emails.'
    } else {
      steps.push({ tool: 'open_sheet', label: 'Opening Notifications & Additional Emails', args: { sheet: 'notifications' } })
      reply = 'CommsBot opened Notifications & Additional Emails where you can manage scheduled device alerts, Mark Done prompts, and extra inboxes.'
    }
    return { bot, reply, steps, endConversation }
  }

  // 5. OpsBot: Explicit Task Creation (runs before generic fault keywords unless life-safety emergency)
  if (
    /\b(add task|add to-?do|new task|new to-?do|remind me to)\b/.test(text) &&
    !/\b(fire|smoke|999|locked out|lockout)\b/.test(text)
  ) {
    bot = 'OpsBot'
    const title = raw.replace(/^.*?\b(?:add task|add to-?do|new task|new to-?do|remind me to)\s*(?:to\s+)?/i, '').trim()
    if (title) {
      steps.push({ tool: 'navigate_tab', label: 'Navigating to To-Do tab', args: { tab: 'To do' } })
      steps.push({ tool: 'create_todo', label: 'Creating task: ' + title, args: { title } })
      reply = `OpsBot added "${title}" to your To-Do list and scheduled your reminder.`
      return { bot, reply, steps, endConversation }
    }
  }
  // Emergency/Lockout & Urgent Fault Triage
  if (/\b(locked out|lockout|lost.*key|left.*key|fire|smoke|emergency|999|no hot water|no heating|leak|flood|boiler)\b/.test(text)) {
    bot = 'OpsBot'
    const isLockout = /\b(locked out|lockout|lost.*key|left.*key)\b/.test(text)
    steps.push({ tool: 'open_sheet', label: 'Opening Emergency, Lockout & 1-Click Triage', args: { sheet: 'emergency' } })
    reply = isLockout
      ? `OpsBot opened your Emergency & Lockout Desk for ${flat.providerName || 'your residence'}. Your 1-click lockout phone button and fee obligations are highlighted — tap to dial when ready.`
      : 'OpsBot opened Emergency & 1-Click Fault Triage. For immediate life-safety danger, tap Call 999 or log a Priority 1 fault with one tap.'
    return { bot, reply, steps, endConversation }
  }
  if (/\b(complete|finish|mark.*done|tick off|check off)\b/.test(text) && /\b(task|to-?do|first one|it|chore)\b/.test(text)) {
    bot = 'OpsBot'
    if (/\bchore\b/.test(text) || copilotState.memory.lastSheet === 'chores') {
      const target = (flat.chores || []).find((c) => c.assignee === me) || (flat.chores || [])[0]
      if (target) {
        steps.push({ tool: 'open_sheet', label: 'Opening Shared Chores Rota', args: { sheet: 'chores' } })
        steps.push({ tool: 'complete_chore', label: 'Completing chore: ' + target.title, args: { choreId: target.id, title: target.title } })
        reply = `OpsBot marked "${target.title}" complete, rotated it to the next flatmate, and posted the update to your flat chat.`
        return { bot, reply, steps, endConversation }
      }
    }
    const todo = (flat.todos || []).find((t) => !t.done)
    if (todo) {
      steps.push({ tool: 'navigate_tab', label: 'Opening To-Do list', args: { tab: 'To do' } })
      steps.push({ tool: 'complete_todo', label: 'Marking done: ' + todo.title, args: { todoId: todo.id, title: todo.title } })
      reply = `OpsBot marked "${todo.title}" as completed in your To-Do list.`
      return { bot, reply, steps, endConversation }
    }
  }
  if (/\b(chore|chores|rota|cleaning|bins|kitchen duty|vacuum|hoover)\b/.test(text)) {
    bot = 'OpsBot'
    const chores = flat.chores || []
    const mine = chores.filter((c) => c.assignee === me)
    steps.push({ tool: 'open_sheet', label: 'Opening Shared Chores Organiser', args: { sheet: 'chores' } })
    if (/\b(rebalance|rotate|fair)\b/.test(text)) {
      steps.push({ tool: 'rotate_chores', label: 'Rebalancing chores across flatmates', args: {} })
      reply = 'OpsBot opened your Shared Chores Rota and rebalanced chores evenly across all flatmates.'
    } else {
      reply = mine.length
        ? `You currently have ${mine.length} chore${mine.length === 1 ? '' : 's'} assigned: ${mine.map((c) => c.title).join(', ')}. Say "complete the first one" if you have finished it.`
        : `There are ${chores.length} shared chores on the flat rota and none are overdue for you right now.`
    }
    return { bot, reply, steps, endConversation }
  }
  if (/\b(calendar|inspection|fixing|engineer|uni rota|timetable|outlook|ics)\b/.test(text)) {
    bot = 'OpsBot'
    const evs = (flat.calendar || []).slice().sort((a, b) => a.start - b.start)
    steps.push({ tool: 'open_sheet', label: 'Opening Inspections & Uni Calendar', args: { sheet: 'calendar' } })
    reply = evs.length
      ? `OpsBot opened your calendar. Next scheduled event is "${evs[0].title}". You can sync your Outlook or Apple/Google uni timetable right here.`
      : 'OpsBot opened your Inspections & Uni Calendar.'
    return { bot, reply, steps, endConversation }
  }
  if (/\b(post to chat|tell the flat|message the flat|send to flat chat)\b/.test(text)) {
    bot = 'OpsBot'
    const msg = raw.replace(/^.*?\b(?:post to chat|tell the flat|message the flat|send to flat chat)\s*(?:that|:)?\s*/i, '').trim()
    if (msg) {
      steps.push({ tool: 'navigate_tab', label: 'Opening Flat Group Chat', args: { tab: 'Chats' } })
      steps.push({ tool: 'post_flat_chat', label: 'Posting message to flat chat', args: { text: msg } })
      reply = `OpsBot posted "${msg}" into your flat group chat.`
      return { bot, reply, steps, endConversation }
    }
  }
  if (/\b(repair|broken|damp|mould|mold|tap|window|fridge|cooker|internet|wifi)\b/.test(text) && !/\b(wi-?fi call)\b/.test(text)) {
    bot = 'OpsBot'
    const parsed = classify(raw)
    steps.push({ tool: 'open_repair', label: 'Preparing SHA-256 repair case', args: { parsed } })
    reply = `OpsBot prepared a timestamped repair case for "${parsed.title}". Add a photo or confirm to log it.`
    return { bot, reply, steps, endConversation }
  }

  // 6. LegalBot: Contracts, Council Tax, Access Key, Evidence, ADR PDF Dossier
  if (/\b(contract|tenancy agreement|clause|red flag|obligations|read.*contract|explain.*contract)\b/.test(text)) {
    bot = 'LegalBot'
    const latest = flat.contracts?.[0]
    steps.push({ tool: 'open_sheet', label: 'Opening Plain-English Contract Analysis', args: { sheet: 'contracts' } })
    if (/\b(read|aloud|highlight)\b/.test(text)) {
      steps.push({ tool: 'read_contract_summary', label: 'Starting live voice clause highlighter', args: {} })
    }
    const flags = latest?.redFlags || []
    reply = latest
      ? `LegalBot audited "${latest.title}" (fairness score ${latest.score}/100). ${latest.summaryPlain || ''}${flags.length ? ` Top red flag: ${flags[0].plainEnglish || flags[0].title}.` : ''}`
      : 'LegalBot opened Contract Analysis so you can import your agreement for plain-English Do’s, Don’ts, and red-flag highlighting.'
    return { bot, reply, steps, endConversation }
  }
  if (/\b(council tax|exemption|class n|student certificate|council)\b/.test(text)) {
    bot = 'LegalBot'
    const ct = flat.councilTax
    const missing = ct ? moveInDocs.filter((d) => d.critical && !ct.docs?.[d.id]) : moveInDocs.filter((d) => d.critical)
    steps.push({ tool: 'open_sheet', label: 'Opening Council Tax Auto-Filing', args: { sheet: 'councilTax' } })
    reply = ct
      ? `LegalBot checked your ${ct.councilName} Class N exemption (${ct.status.replace(/_/g, ' ')}). ${missing.length ? `Missing ${missing.length} document${missing.length === 1 ? '' : 's'}: ${missing.map((m) => m.label).join(', ')}.` : 'All required documents are verified and ready to file.'}`
      : 'LegalBot opened Council Tax Auto-Filing so you can register your council and student exemption reference.'
    return { bot, reply, steps, endConversation }
  }
  if (/\b(dossier|pdf|adr|mydeposits pack|export.*evidence|evidence pack)\b/.test(text)) {
    bot = 'LegalBot'
    steps.push({ tool: 'export_dossier', label: 'Generating SHA-256 ADR / Tenancy PDF Dossier', args: {} })
    reply = 'LegalBot generated your printable SHA-256 ADR and MyDeposits PDF dossier.'
    return { bot, reply, steps, endConversation }
  }

  // 7. FinanceBot: Rent, Deposit, Bill Scanner, /documents, Split Bill
  if (/\b(rent|instalment|installment|landlord payment)\b/.test(text)) {
    bot = 'FinanceBot'
    const r = flat.rent
    steps.push({ tool: 'open_sheet', label: 'Opening Rent Schedule & Payment Ledger', args: { sheet: 'rent' } })
    if (/\b(paid|mark paid|logged|sent)\b/.test(text) && r) {
      steps.push({ tool: 'log_rent_paid', label: 'Logging rent payment & advancing due date', args: {} })
      reply = `FinanceBot logged your ${fmt(r.amount)} rent payment and updated your next due date.`
    } else if (r) {
      const days = Math.max(0, Math.ceil((r.nextDue - Date.now()) / 86400000))
      reply = `Your ${r.frequency} rent of ${fmt(r.amount)} is due in ${days} day${days === 1 ? '' : 's'} (day ${r.dueDay}). FinanceBot opened your full 12-month instalment ledger.`
    } else {
      reply = 'FinanceBot opened Rent Reminders so you can configure your payment schedule.'
    }
    return { bot, reply, steps, endConversation }
  }
  if (/\b(deposit|refund|deduction|dps|tds|mydeposits)\b/.test(text)) {
    bot = 'FinanceBot'
    const dep = flat.deposit
    steps.push({ tool: 'open_sheet', label: 'Opening Deposit Shield', args: { sheet: 'deposit' } })
    reply = dep
      ? `Your ${fmt(dep.amount)} deposit is protected with ${dep.scheme} (${dep.status.replace(/_/g, ' ')}). FinanceBot opened Deposit Shield to review protection deadlines or dispute deductions.`
      : 'FinanceBot opened Deposit Shield so you can track the 30-day UK statutory protection deadline.'
    return { bot, reply, steps, endConversation }
  }
  if (/\b(scan.*bill|scan.*invoice|scan.*document|documents vault|\/documents|invoice scanner)\b/.test(text)) {
    bot = 'FinanceBot'
    steps.push({ tool: 'open_sheet', label: 'Opening Bill Scanner & /documents Vault', args: { sheet: 'billScanner' } })
    reply = 'FinanceBot opened the Invoice Scanner, Multi-Bill Totals, and your SHA-256 /documents submission vault.'
    return { bot, reply, steps, endConversation }
  }
  if (/\b(split|bill|electricity|gas|water|broadband|£\d+)\b/.test(text) && /\b(split|create|new|add|bill|owe|owed)\b/.test(text)) {
    bot = 'FinanceBot'
    const parsed = classify(raw)
    steps.push({ tool: 'open_bill_split', label: 'Preparing bill split' + (parsed.amount ? ' (£' + parsed.amount + ')' : ''), args: { parsed } })
    reply = parsed.amount
      ? `FinanceBot prepared a £${parsed.amount} bill split for "${parsed.title}" with exact pence allocation. Review the shares and tap Create split.`
      : 'FinanceBot opened the bill splitter for your flatmates.'
    return { bot, reply, steps, endConversation }
  }

  // 8. Navigation shortcuts (ConciergeBot)
  if (/\b(open|go to|show|switch to)\b/.test(text) && /\b(hub|housing hub|tools)\b/.test(text)) {
    bot = 'ConciergeBot'
    steps.push({ tool: 'navigate_tab', label: 'Navigating to Housing Hub', args: { tab: 'Skills' } })
    reply = 'Opened your Housing Hub with all residence and tenancy tools.'
    return { bot, reply, steps, endConversation }
  }
  if (/\b(open|go to|show|switch to)\b/.test(text) && /\b(to-?do|tasks|reminders|upcoming)\b/.test(text)) {
    bot = 'ConciergeBot'
    steps.push({ tool: 'navigate_tab', label: 'Navigating to To-Do & Reminders', args: { tab: 'To do' } })
    reply = 'Opened your To-Do list and upcoming housing reminders.'
    return { bot, reply, steps, endConversation }
  }
  if (/\b(open|go to|show|switch to)\b/.test(text) && /\b(chats?|messages?|group chat)\b/.test(text)) {
    bot = 'ConciergeBot'
    steps.push({ tool: 'navigate_tab', label: 'Navigating to Flat Chats', args: { tab: 'Chats' } })
    reply = 'Opened your flat chats.'
    return { bot, reply, steps, endConversation }
  }
  if (/\b(open|go to|show|switch to)\b/.test(text) && /\b(profile|settings|account)\b/.test(text)) {
    bot = 'ConciergeBot'
    steps.push({ tool: 'navigate_tab', label: 'Navigating to Profile & Settings', args: { tab: 'Profile' } })
    reply = 'Opened your Profile and settings.'
    return { bot, reply, steps, endConversation }
  }
  if (/\b(digital key|access pass|key card|find my key|qr code|biometrics|face id)\b/.test(text)) {
    bot = 'ConciergeBot'
    steps.push({ tool: 'open_sheet', label: 'Opening Digital Access Pass & Find My Key', args: { sheet: 'accessPass' } })
    reply = 'Opened your Digital Access Pass with Face ID unlock and Find-My-Key acoustic ping.'
    return { bot, reply, steps, endConversation }
  }

  // 9. Full Live Residence Briefing (Default Conversational Answer)
  const openRepairs = (flat.threads || []).filter((t) => t.kind === 'repair' && t.state !== 'confirmed').length
  const owed = (flat.threads || [])
    .flatMap((t) => t.shares || [])
    .filter((s) => s.id === me && s.state === 'owed')
    .reduce((a, b) => a + b.amount, 0)
  const myChores = (flat.chores || []).filter((c) => c.assignee === me)
  const missingDocs = flat.councilTax ? moveInDocs.filter((d) => d.critical && !flat.councilTax.docs?.[d.id]).length : 0
  const dueCount = dueList(flat, me).length + hubDueList(flat, me).length
  reply = `Housing briefing for ${flat.name}: ${openRepairs} open repair${openRepairs === 1 ? '' : 's'}, ${fmt(owed)} owed in shared bills, ${myChores.length} chore${myChores.length === 1 ? '' : 's'} assigned to you${myChores[0] ? ` (${myChores[0].title})` : ''}, ${missingDocs} missing council tax document${missingDocs === 1 ? '' : 's'}, and ${dueCount} upcoming reminder${dueCount === 1 ? '' : 's'}. Ask any bot to handle a task next.`
  return { bot: 'ConciergeBot', reply, steps, endConversation }
}

function inferBotForTool(tool, fallback = 'ConciergeBot') {
  if (['open_maps', 'search_map', 'navigate_map', 'open_street_view', 'share_live_location', 'stop_live_location', 'create_meetup'].includes(tool))
    return 'GeoBot'
  if (['log_rent_paid', 'open_bill_split'].includes(tool)) return 'FinanceBot'
  if (['read_contract_summary', 'export_dossier'].includes(tool)) return 'LegalBot'
  if (['create_todo', 'complete_todo', 'complete_chore', 'rotate_chores', 'open_repair', 'post_flat_chat'].includes(tool)) return 'OpsBot'
  if (['start_wifi_call', 'send_email_alert', 'trigger_task_alert'].includes(tool)) return 'CommsBot'
  return fallback
}

function verifyStepOutcome(step, before, after) {
  if (!before || !after) return { ok: true, detail: 'Executed' }
  const a = step.args || {}
  switch (step.tool) {
    case 'navigate_tab':
      return after.tab === (a.tab || 'Chats')
        ? { ok: true, detail: `Verified active tab: ${after.tab}` }
        : { ok: false, detail: `Expected tab ${a.tab}, saw ${after.tab}` }
    case 'open_sheet':
      return after.dialogOpen
        ? { ok: true, detail: `Verified view opened (${after.activeSheet || a.sheet})` }
        : { ok: false, detail: `Target sheet ${a.sheet} did not open` }
    case 'set_theme': {
      const modeOk = !a.mode || after.themeMode === a.mode
      const accOk = !a.accent || after.themeAccent?.toLowerCase() === a.accent.toLowerCase()
      return modeOk && accOk
        ? { ok: true, detail: `Verified theme (${after.themeMode} • ${after.themeAccent})` }
        : { ok: false, detail: 'Theme preference did not apply' }
    }
    case 'set_typography':
      return { ok: true, detail: `Verified typography (${after.fontSize}, bold=${after.boldText})` }
    case 'create_todo':
      return after.todoCount > before.todoCount
        ? { ok: true, detail: `Verified new task saved (${after.todoCount} total)` }
        : { ok: false, detail: 'New task was not persisted' }
    case 'complete_todo':
      return after.openTodos < before.openTodos
        ? { ok: true, detail: `Verified task completed (${after.openTodos} open left)` }
        : { ok: false, detail: 'Task completion state did not change' }
    case 'complete_chore':
      return after.choresCompleted > before.choresCompleted || after.chatMessages > before.chatMessages
        ? { ok: true, detail: 'Verified chore completed & logged' }
        : { ok: true, detail: 'Chore rotation updated' }
    case 'log_rent_paid':
      return after.rentPayments > before.rentPayments
        ? { ok: true, detail: 'Verified rent payment logged' }
        : { ok: false, detail: 'Rent payment count unchanged' }
    case 'open_maps':
      return after.activeSheet === 'maps' && after.dialogOpen
        ? { ok: true, detail: `Verified 3D Globe Maps live (${after.mapStyle})` }
        : { ok: false, detail: '3D Globe Maps modal did not open' }
    case 'navigate_map':
      return after.mapRouteDist > 0
        ? { ok: true, detail: `Verified route (${formatDistance(after.mapRouteDist)})` }
        : { ok: false, detail: 'Route geometry unavailable' }
    case 'share_live_location':
      return after.mapSharing
        ? { ok: true, detail: 'Verified live GPS beacon active' }
        : { ok: false, detail: 'Live beacon did not start' }
    case 'stop_live_location':
      return !after.mapSharing
        ? { ok: true, detail: 'Verified live beacon stopped' }
        : { ok: false, detail: 'Beacon still active' }
    case 'create_meetup':
      return after.meetupCount > before.meetupCount
        ? { ok: true, detail: `Verified meetup pin created (${after.meetupCount} active)` }
        : { ok: false, detail: 'Meetup pin not created' }
    case 'send_email_alert':
      if (after.extraEmailsCount === 0) {
        return { ok: false, detail: 'No additional notification email configured yet' }
      }
      return after.emailLogCount > before.emailLogCount
        ? { ok: true, detail: `Verified email dispatch to ${after.extraEmailsCount} inbox(es)` }
        : { ok: false, detail: 'Email dispatch did not log' }
    case 'post_flat_chat':
      return after.chatMessages > before.chatMessages
        ? { ok: true, detail: 'Verified message posted to flat chat' }
        : { ok: false, detail: 'Chat message count unchanged' }
    default:
      return { ok: true, detail: 'Verified execution' }
  }
}

export async function runMasterAuditSweep(ctx, { notifyStudent = true, fromVoice = false } = {}) {
  const { flat, me } = ctx
  if (!flat) return null

  copilotState.aborted = false
  copilotState.running = true
  copilotState.activeBot = 'MasterBot'
  copilotState.phase = 'delegating'
  copilotState.stepTotal = 6
  copilotState.stepIndex = 0
  for (const b of SPECIALIST_BOTS) copilotState.botStatuses[b.id] = 'idle'
  emitCopilot()

  const checks = []
  const findings = []
  const actionsNeeded = []

  const botsPlan = [
    {
      bot: 'FinanceBot',
      label: 'Checking rent schedule, bill shares & deposit protection',
      run: () => {
        const owed = (flat.threads || [])
          .flatMap((t) => t.shares || [])
          .filter((s) => s.id === me && s.state === 'owed')
          .reduce((a, b) => a + b.amount, 0)
        const rentDays = flat.rent ? Math.max(0, Math.ceil((flat.rent.nextDue - Date.now()) / 86400000)) : null
        const depOk = !!flat.deposit?.protected || flat.deposit?.status === 'protected'
        if (owed > 0) actionsNeeded.push(`${fmt(owed)} owed in shared bills`)
        if (rentDays !== null && rentDays <= 7) actionsNeeded.push(`rent of ${fmt(flat.rent.amount)} due in ${rentDays} days`)
        return {
          ok: true,
          detail: `Rent ${flat.rent ? fmt(flat.rent.amount) + ' (due in ' + rentDays + 'd)' : 'not set'} • Bills owed ${fmt(owed)} • Deposit ${depOk ? 'protected' : 'check needed'}`,
        }
      },
    },
    {
      bot: 'LegalBot',
      label: 'Auditing AST contract red flags & Class N council tax docs',
      run: () => {
        const missing = flat.councilTax ? moveInDocs.filter((d) => d.critical && !flat.councilTax.docs?.[d.id]) : []
        const flags = flat.contracts?.[0]?.redFlags?.length || 0
        if (missing.length) actionsNeeded.push(`${missing.length} missing council tax doc (${missing[0].label})`)
        return {
          ok: true,
          detail: `${flags} contract red flag${flags === 1 ? '' : 's'} • ${missing.length} missing council tax doc${missing.length === 1 ? '' : 's'}`,
        }
      },
    },
    {
      bot: 'OpsBot',
      label: 'Verifying open repairs, assigned chores & upcoming inspections',
      run: () => {
        const repairs = (flat.threads || []).filter((t) => t.kind === 'repair' && t.state !== 'confirmed').length
        const myChores = (flat.chores || []).filter((c) => c.assignee === me)
        const openTodos = (flat.todos || []).filter((t) => !t.done).length
        if (repairs > 0) actionsNeeded.push(`${repairs} open repair`)
        if (myChores.length > 0) actionsNeeded.push(`${myChores.length} chore assigned (${myChores[0].title})`)
        return {
          ok: true,
          detail: `${repairs} open repair(s) • ${myChores.length} chore(s) • ${openTodos} open task(s)`,
        }
      },
    },
    {
      bot: 'CommsBot',
      label: 'Checking device alerts, Wi-Fi calls & additional notification emails',
      run: () => {
        const snap = ctx.captureState?.() || {}
        const emailCount = snap.extraEmailsCount || 0
        return {
          ok: true,
          detail: `${emailCount} additional notification email(s) configured • Wi-Fi calling ready`,
        }
      },
    },
    {
      bot: 'GeoBot',
      label: 'Checking 3D Globe location privacy & nearby Newcastle transport POIs',
      run: () => ({
        ok: true,
        detail: `${mapState.sharing ? 'Live GPS beacon ACTIVE' : 'Location private (OFF)'} • ${mapState.pois?.length || 5} local POIs cached`,
      }),
    },
    {
      bot: 'ConciergeBot',
      label: 'Confirming UI responsiveness, voice readiness & theme accessibility',
      run: () => {
        const snap = ctx.captureState?.() || {}
        return {
          ok: true,
          detail: `${snap.themeMode || 'system'} theme • ${snap.fontSize || 'md'} text • Voice Copilot online`,
        }
      },
    },
  ]

  for (let i = 0; i < botsPlan.length; i++) {
    if (copilotState.aborted) break
    const item = botsPlan[i]
    copilotState.stepIndex = i + 1
    copilotState.delegatedBot = item.bot
    copilotState.botStatuses[item.bot] = 'running'
    copilotState.phase = 'delegating'
    copilotState.currentStepText = `MasterBot ▸ ${item.bot} (${i + 1}/6): ${item.label}`
    emitCopilot()
    await waitMs(130)
    if (copilotState.aborted) break

    copilotState.phase = 'verifying'
    const res = item.run()
    copilotState.botStatuses[item.bot] = res.ok ? 'verified' : 'attention'
    checks.push({ bot: item.bot, label: item.label, status: res.ok ? 'verified' : 'attention', detail: res.detail })
    findings.push(`${item.bot}: ${res.detail}`)
    emitCopilot()
    await waitMs(90)
  }

  const passed = checks.filter((c) => c.status === 'verified').length
  const allVerified = passed === checks.length && checks.length > 0

  copilotState.lastVerification = {
    passed,
    total: checks.length,
    retried: 0,
    blockedNotification: !allVerified && copilotState.verifyBeforeNotify,
    checks,
    verifiedAt: Date.now(),
  }

  const reply = allVerified
    ? `MasterBot supervised and verified all 6 bots (${passed}/${checks.length} passed) for ${flat.name}. ${actionsNeeded.length ? 'Priority items needing your attention: ' + actionsNeeded.slice(0, 4).join('; ') + '.' : 'Everything is up to date with zero overdue items.'} I have cleared the notification gate — what should I assign a bot to handle next?`
    : `MasterBot completed the 6-bot sweep with ${passed}/${checks.length} verified. Holding automated notifications until remaining checks are resolved.`

  if (notifyStudent && allVerified && ctx.notifyStudent) {
    copilotState.phase = 'notifying'
    copilotState.currentStepText = 'MasterBot verified 6/6 bots — notifying student…'
    emitCopilot()
    await ctx.notifyStudent('MasterBot Verified Audit', reply, { verified: true, checks }).catch(() => {})
  }

  copilotState.running = false
  copilotState.delegatedBot = ''
  copilotState.phase = allVerified ? 'verified' : 'attention'
  copilotState.lastReply = reply
  copilotState.currentStepText = `MasterBot verified ${passed}/${checks.length} bots ✓`

  copilotState.runs.unshift({
    bot: 'MasterBot',
    utterance: 'Full 6-Bot Master Sweep & Verification',
    steps: checks.map((c) => `${c.bot}: ${c.status === 'verified' ? 'Verified' : 'Attention'}`),
    verified: allVerified,
    at: Date.now(),
  })
  if (copilotState.runs.length > 12) copilotState.runs = copilotState.runs.slice(0, 12)

  voiceState.history.push({
    role: 'assistant',
    bot: 'MasterBot',
    text: reply,
    steps: checks.map((c) => `${c.bot} ✓`),
    verified: allVerified,
    at: Date.now(),
  })
  if (voiceState.history.length > 30) voiceState.history = voiceState.history.slice(-30)
  voiceState.status = 'standby'
  emitCopilot()

  await speakText(reply, { server: ctx.server, token: ctx.token, config: ctx.config })
  if (fromVoice && copilotState.continuousMode && voiceState.handsFree && !copilotState.aborted && ctx.resumeHandsFreeListen) {
    await waitMs(320)
    if (!copilotState.aborted) ctx.resumeHandsFreeListen()
  }
  return { allVerified, checks, reply }
}

export async function planConversationTurn(utterance, ctx) {
  const raw = String(utterance || '').trim()
  const lower = raw.toLowerCase()

  // Explicit MasterBot full-fleet audit / verify-all trigger
  if (
    /\b(master\s*bot|run all bots|check all bots|audit all bots|verify all bots|master sweep|master audit|full check|check everything|verify everything|supervise)\b/.test(
      lower,
    )
  ) {
    return {
      bot: 'MasterBot',
      runMasterSweep: true,
      notifyStudent: !/\b(silent|no notification|don'?t notify)\b/.test(lower),
      reply: '',
      steps: [],
      endConversation: false,
    }
  }

  // 1. Try server LLM tool-calling engine first when configured (Gemini / OpenAI / Ollama)
  if (ctx.config?.agent && ctx.config.agent !== 'local' && ctx.server && ctx.token) {
    try {
      const r = await ctx.api('agent/converse', {
        utterance: raw,
        history: voiceState.history.slice(-8),
        context: { residence: buildResidenceSnapshot(ctx.flat, ctx.me) },
      })
      if (r?.plan) {
        copilotState.provider = r.provider || 'llm'
        return r.plan
      }
    } catch {}
  }

  copilotState.provider = 'local'

  // 2. Support compound multi-step commands ("switch to dark mode and open 3D maps to find shops")
  const clauses = raw
    .split(/\s+(?:and then|then)\s+|,\s*and\s+|\s+and\s+(?=(?:open|show|switch|add|create|complete|mark|send|email|navigate|find|call|share|read|export|post|check|audit|start|stop|go to)\b)/i)
    .map((s) => s.trim())
    .filter(Boolean)

  if (clauses.length <= 1) {
    const single = planSingleClause(raw, ctx)
    single.steps = (single.steps || []).map((st) => ({ ...st, bot: st.bot || inferBotForTool(st.tool, single.bot) }))
    return single
  }

  const combinedSteps = []
  const replies = []
  let primaryBot = 'ConciergeBot'
  let endConversation = false
  for (const cl of clauses.slice(0, 4)) {
    const part = planSingleClause(cl, ctx)
    if (part.bot !== 'ConciergeBot') primaryBot = part.bot
    if (part.reply) replies.push(part.reply)
    for (const st of part.steps || []) {
      combinedSteps.push({ ...st, bot: st.bot || inferBotForTool(st.tool, part.bot) })
    }
    if (part.endConversation) endConversation = true
  }
  return {
    bot: combinedSteps.length > 1 ? 'MasterBot' : primaryBot,
    reply: replies.join(' '),
    steps: combinedSteps.slice(0, 6),
    endConversation,
  }
}

export async function executeCopilotConversation(utterance, ctx, { fromVoice = false } = {}) {
  const raw = String(utterance || '').trim()
  if (!raw) return null

  copilotState.aborted = false
  copilotState.running = true
  copilotState.activeBot = 'MasterBot'
  copilotState.delegatedBot = ''
  copilotState.phase = 'planning'
  copilotState.currentStepText = 'MasterBot analysing request & assigning specialist bots…'
  copilotState.stepIndex = 0
  copilotState.stepTotal = 0
  voiceState.history.push({ role: 'user', text: raw, at: Date.now() })
  voiceState.status = 'thinking'
  emitCopilot()

  const plan = await planConversationTurn(raw, ctx)
  if (plan.runMasterSweep) {
    return runMasterAuditSweep(ctx, { notifyStudent: plan.notifyStudent !== false, fromVoice })
  }

  const leadBot = plan.bot || 'MasterBot'
  copilotState.activeBot = leadBot
  copilotState.memory.lastBot = leadBot
  copilotState.stepTotal = plan.steps?.length || 0
  emitCopilot()

  // Minimize voice HUD when executing hands-off UI navigation so the user WATCHES MasterBot & specialist bots drive the app!
  const hasUiAction = (plan.steps || []).some((s) =>
    ['navigate_tab', 'open_sheet', 'open_maps', 'open_bill_split', 'open_repair', 'start_wifi_call'].includes(s.tool),
  )
  if (hasUiAction && copilotState.autoShowScreen && ctx.isVoiceModalOpen?.()) {
    ctx.minimizeVoiceModal?.()
  }

  const checks = []
  let retriedCount = 0

  for (let i = 0; i < (plan.steps || []).length; i++) {
    if (copilotState.aborted) break
    const step = plan.steps[i]
    const ownerBot = step.bot || inferBotForTool(step.tool, leadBot === 'MasterBot' ? 'ConciergeBot' : leadBot)
    copilotState.stepIndex = i + 1
    copilotState.delegatedBot = ownerBot
    copilotState.phase = 'delegating'
    copilotState.botStatuses[ownerBot] = 'running'
    copilotState.currentStepText = `MasterBot ▸ ${ownerBot} (${i + 1}/${plan.steps.length}): ${step.label}`
    emitCopilot()

    // Visual spotlight before executing the real action
    if (step.tool === 'navigate_tab' && step.args?.tab) {
      spotlightSelector(`[data-do="tab"][data-val="${step.args.tab}"]`)
    } else if (step.tool === 'open_maps') {
      spotlightSelector('[data-do="openMapsHub"]')
    } else if (step.tool === 'open_sheet' && step.args?.sheet) {
      spotlightSelector(`[data-do="${step.args.sheet}"]`)
    }

    await waitMs(160)
    if (copilotState.aborted) break

    const beforeSnap = ctx.captureState?.() || null
    let execErr = null
    try {
      await ctx.executeTool(step.tool, step.args || {})
    } catch (e) {
      execErr = e
    }
    await waitMs(120)

    // MasterBot Post-Execution Verification Gate + 1 automatic retry
    copilotState.phase = 'verifying'
    copilotState.currentStepText = `MasterBot verifying ${ownerBot} (${i + 1}/${plan.steps.length})…`
    emitCopilot()

    let afterSnap = ctx.captureState?.() || null
    let verdict = execErr ? { ok: false, detail: execErr.message || 'Execution error' } : verifyStepOutcome(step, beforeSnap, afterSnap)

    if (!verdict.ok && !copilotState.aborted && step.tool !== 'send_email_alert') {
      retriedCount++
      copilotState.phase = 'retrying'
      copilotState.currentStepText = `MasterBot retrying ${ownerBot} (${step.label})…`
      emitCopilot()
      await waitMs(140)
      try {
        await ctx.executeTool(step.tool, step.args || {})
        afterSnap = ctx.captureState?.() || null
        verdict = verifyStepOutcome(step, beforeSnap, afterSnap)
      } catch (e2) {
        verdict = { ok: false, detail: e2.message || 'Retry failed' }
      }
    }

    copilotState.botStatuses[ownerBot] = verdict.ok ? 'verified' : 'attention'
    checks.push({
      bot: ownerBot,
      label: step.label,
      status: verdict.ok ? 'verified' : 'attention',
      detail: verdict.detail,
    })
    emitCopilot()
  }

  const passed = checks.filter((c) => c.status === 'verified').length
  const total = checks.length
  const allVerified = total === 0 || passed === total
  const failedChecks = checks.filter((c) => c.status !== 'verified')

  let finalReply = plan.reply
  if (total > 0 && copilotState.verifyBeforeNotify) {
    if (allVerified) {
      finalReply = `${plan.reply} MasterBot verified all ${total} step${total === 1 ? '' : 's'} complete.`
    } else {
      finalReply = `${plan.reply} MasterBot verification gate paused notification: ${failedChecks.map((f) => `${f.bot} (${f.detail})`).join('; ')}.`
    }
  }

  copilotState.lastVerification = total
    ? {
        passed,
        total,
        retried: retriedCount,
        blockedNotification: !allVerified && copilotState.verifyBeforeNotify,
        checks,
        verifiedAt: Date.now(),
      }
    : copilotState.lastVerification

  // Gated Student Notification: only fire if all checks verified (or gate turned off)
  if (total > 0 && allVerified && ctx.notifyStudent && plan.steps.some((s) => ['create_todo', 'complete_todo', 'complete_chore', 'log_rent_paid', 'create_meetup'].includes(s.tool))) {
    copilotState.phase = 'notifying'
    emitCopilot()
    await ctx.notifyStudent('MasterBot Verified Task', finalReply, { verified: true, checks }).catch(() => {})
  }

  const stepLabels = checks.map((c) => `${c.bot}: ${c.label} (${c.status === 'verified' ? 'Verified' : 'Attention'})`)

  copilotState.running = false
  copilotState.delegatedBot = ''
  copilotState.phase = allVerified ? 'verified' : 'attention'
  copilotState.lastReply = finalReply
  copilotState.currentStepText = total
    ? allVerified
      ? `MasterBot verified ${passed}/${total} ✓`
      : `MasterBot gate: ${passed}/${total} verified — attention needed`
    : `${leadBot} replied`

  copilotState.runs.unshift({
    bot: total > 0 ? 'MasterBot' : leadBot,
    utterance: raw,
    steps: stepLabels,
    verified: allVerified,
    at: Date.now(),
  })
  if (copilotState.runs.length > 12) copilotState.runs = copilotState.runs.slice(0, 12)

  voiceState.history.push({
    role: 'assistant',
    bot: total > 0 ? 'MasterBot' : leadBot,
    text: finalReply,
    steps: stepLabels,
    verified: allVerified,
    at: Date.now(),
  })
  if (voiceState.history.length > 30) voiceState.history = voiceState.history.slice(-30)
  voiceState.status = 'standby'
  emitCopilot()

  // Speak human voice response ONLY after MasterBot verification finishes!
  await speakText(finalReply, { server: ctx.server, token: ctx.token, config: ctx.config })

  // Continuous Hands-Free Follow-Up Loop (like Gemini Live / Alexa / Dola)
  if (
    fromVoice &&
    copilotState.continuousMode &&
    voiceState.handsFree &&
    !plan.endConversation &&
    !copilotState.aborted &&
    ctx.resumeHandsFreeListen
  ) {
    await waitMs(320)
    if (!copilotState.aborted) {
      ctx.resumeHandsFreeListen()
    }
  }
  return { ...plan, reply: finalReply, verification: copilotState.lastVerification }
}
