// Interactive UI renderers for Flatloop Residence Platform:
// Theme Studio, Loop Voice HUD, Emergency & Lockout Desk, 1-Click Triage Complaints,
// Live Photo/Video Evidence Recorder, Outlook/Uni Calendar (.ics Sync),
// Digital Access Pass & Find-My-Key Guard, Council Tax Lifecycle, Deposit Shield,
// Plain-English Contract Analysis (Do's/Don'ts/Accountability + Read-Aloud Highlighter),
// Rent Reminders, Chores Rota, and Residence/Compliance Vault.

import { fmt } from '../shared/core.mjs'
import {
  ukCouncils,
  moveInDocs,
  depositSchemes,
  propertyProviders,
  providerEmergencyProfiles,
  triageCatalogue,
  councilById,
  buildCouncilFilingPacket,
  buildDepositRefundLetter,
} from '../shared/uk_housing.mjs'
import { icon } from './art.js'
import { escapeHtml } from './platform.js'
import { getThemeState, resolvedScheme, themePresets, fontScaleOptions } from './theme.js'
import { voiceState, kokoroVoices, speechRecognitionAvailable } from './voice.js'
import { MASTER_BOT, SPECIALIST_BOTS, copilotState } from './bots.js'

function daysUntil(ts) {
  if (!ts) return null
  return Math.ceil((ts - Date.now()) / 86400000)
}

function daysBetweenIso(startIso, endIso) {
  if (!startIso || !endIso) return null
  const a = Date.parse(startIso),
    b = Date.parse(endIso)
  if (!Number.isFinite(a) || !Number.isFinite(b)) return null
  return Math.round((b - a) / 86400000)
}

// Deterministic crisp geometric SVG QR matrix (zero external library, zero AI art)
function renderQrSvg(payload) {
  const s = String(payload || 'FLATLOOP-PASS')
  const size = 21
  let h = 2166136261
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  const cells = []
  const finder = (ox, oy) => {
    for (let y = 0; y < 7; y++) {
      for (let x = 0; x < 7; x++) {
        const edge = x === 0 || y === 0 || x === 6 || y === 6
        const core = x >= 2 && x <= 4 && y >= 2 && y <= 4
        if (edge || core) cells.push(`<rect x="${ox + x}" y="${oy + y}" width="1" height="1" />`)
      }
    }
  }
  finder(0, 0)
  finder(size - 7, 0)
  finder(0, size - 7)
  let seed = h >>> 0
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const inFinder = (x < 8 && y < 8) || (x >= size - 8 && y < 8) || (x < 8 && y >= size - 8)
      if (inFinder) continue
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
      if ((seed >>> 24) & 1) cells.push(`<rect x="${x}" y="${y}" width="1" height="1" />`)
    }
  }
  return `<svg viewBox="-1 -1 ${size + 2} ${size + 2}" width="164" height="164" role="img" aria-label="Digital residence access QR code" fill="#0f172a"><rect x="-1" y="-1" width="${size + 2}" height="${size + 2}" fill="#ffffff" rx="1.5"/>${cells.join('')}</svg>`
}

export function renderThemeStudio() {
  const { mode, accent, fontSize, boldText } = getThemeState()
  const sysDark = matchMedia('(prefers-color-scheme: dark)').matches
  const resolved = resolvedScheme(mode)
  return (
    '<p class="muted">Select Light, Dark, or System appearance, pick any accent colour, and adjust text size and weight for accessibility. You can also change these by voice.</p>' +
    '<div class="seg" role="group" aria-label="Appearance mode">' +
    [
      ['system', 'Monitor', 'System (' + (sysDark ? 'Dark' : 'Light') + ')'],
      ['light', 'Sun', 'Light'],
      ['dark', 'Moon', 'Dark'],
    ]
      .map(
        ([val, ic, lbl]) =>
          '<button type="button" class="' +
          (mode === val ? 'on' : '') +
          '" data-do="setMode" data-val="' +
          val +
          '">' +
          icon(ic, 16) +
          '<span>' +
          lbl +
          '</span></button>',
      )
      .join('') +
    '</div>' +
    '<h3>Text size & bold readability</h3>' +
    '<div class="seg" role="group" aria-label="Text size">' +
    fontScaleOptions
      .map(
        (opt) =>
          '<button type="button" class="' +
          (fontSize === opt.id ? 'on' : '') +
          '" data-do="setFontSize" data-val="' +
          opt.id +
          '">' +
          escapeHtml(opt.label) +
          '</button>',
      )
      .join('') +
    '</div>' +
    '<div class="pair" style="margin-bottom:14px">' +
    '<button type="button" class="' +
    (boldText ? 'primary' : 'outline') +
    ' wide" data-do="toggleBoldText">' +
    icon('SlidersHorizontal', 16) +
    ' Bold text: ' +
    (boldText ? 'ON' : 'OFF') +
    '</button>' +
    '</div>' +
    '<h3>Accent colour picker</h3>' +
    '<div class="colorPickerRow">' +
    '<input type="color" id="accentPicker" value="' +
    escapeHtml(accent) +
    '" aria-label="Choose custom accent colour" />' +
    '<span class="flex"><b>Custom studio accent</b><small>Active: ' +
    escapeHtml(accent.toUpperCase()) +
    ' • ' +
    (resolved === 'dark' ? 'Dark' : 'Light') +
    ' mode</small></span>' +
    '</div>' +
    '<h3>Studio palettes</h3>' +
    '<div class="swatchGrid">' +
    themePresets
      .map(
        (p) =>
          '<button type="button" class="swatch ' +
          (accent.toLowerCase() === p.hex.toLowerCase() ? 'on' : '') +
          '" data-do="setAccent" data-val="' +
          p.hex +
          '"><span class="swatchDot" style="background:' +
          p.hex +
          '"></span><span>' +
          escapeHtml(p.name) +
          '</span></button>',
      )
      .join('') +
    '</div>'
  )
}

export function renderVoiceHud(config = {}) {
  const active = ['listening', 'speaking', 'thinking'].includes(voiceState.status) || copilotState.running
  const srOk = speechRecognitionAvailable()
  const agentTag =
    config.agent && config.agent !== 'local'
      ? 'MASTERBOT • ' + config.agent.toUpperCase() + ' LIVE'
      : 'MASTERBOT SUPERVISOR READY'
  const engineLabel =
    voiceState.engine === 'kokoro' && voiceState.kokoroReady
      ? 'KOKORO-82M NEURAL • ' + agentTag
      : config.tts
        ? 'NEURAL TTS • ' + agentTag
        : agentTag
  const statusText = copilotState.running
    ? copilotState.currentStepText || `MasterBot supervising ${copilotState.delegatedBot || 'bots'}…`
    : {
        standby: 'MasterBot ready — speak naturally to delegate & verify any task',
        listening: voiceState.interim ? '“' + voiceState.interim + '”' : 'Listening… MasterBot will assign & verify bots',
        thinking: 'MasterBot planning & delegating…',
        speaking: 'MasterBot speaking verified update… tap orb to pause',
        loading: voiceState.kokoroProgress || 'Loading Kokoro-82M neural voice…',
      }[voiceState.status]

  const vLast = copilotState.lastVerification
  const masterPhaseLabel =
    copilotState.phase === 'verifying'
      ? 'VERIFYING…'
      : copilotState.phase === 'retrying'
        ? 'AUTO-RETRYING'
        : copilotState.phase === 'delegating'
          ? 'DELEGATING'
          : copilotState.phase === 'verified'
            ? 'VERIFIED ✓'
            : copilotState.phase === 'attention'
              ? 'GATE HELD'
              : 'GATE ARMED'

  const masterLedgerHtml = vLast?.checks?.length
    ? '<div style="margin-top:8px;display:flex;flex-direction:column;gap:5px">' +
      vLast.checks
        .slice(0, 6)
        .map(
          (c) =>
            '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:11.5px;padding:5px 8px;border-radius:10px;background:var(--surface-elev);border:1px solid var(--stroke)">' +
            '<span style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap"><strong>' +
            escapeHtml(c.bot) +
            '</strong> • ' +
            escapeHtml(c.detail || c.label) +
            '</span>' +
            '<span class="pill" style="flex-shrink:0;font-size:10.5px">' +
            (c.status === 'verified' ? 'VERIFIED ✓' : 'ATTENTION') +
            '</span></div>',
        )
        .join('') +
      '</div>'
    : ''

  const botCardsHtml =
    '<div class="cardBlock masterCard" style="margin-bottom:12px">' +
    '<div class="cardTop"><span class="cardTitle">' +
    icon(MASTER_BOT.icon, 16) +
    ' MasterBot • Fleet Supervisor & QA Gate</span><span class="pill">' +
    escapeHtml(masterPhaseLabel) +
    '</span></div>' +
    '<small class="muted" style="display:block;margin-bottom:8px">' +
    escapeHtml(MASTER_BOT.summary) +
    '</small>' +
    '<div class="pair" style="flex-wrap:wrap">' +
    '<button type="button" class="primary" style="flex:1" data-do="runMasterSweep">' +
    icon('ShieldCheck', 15) +
    ' Run 6-Bot Master Sweep & Verify</button>' +
    '<button type="button" class="chipBtn ' +
    (copilotState.verifyBeforeNotify ? 'active' : 'subtle') +
    '" data-do="toggleMasterGate">Verify Gate: ' +
    (copilotState.verifyBeforeNotify ? 'ON' : 'OFF') +
    '</button>' +
    '</div>' +
    masterLedgerHtml +
    '</div>' +
    '<div class="cardBlock" style="margin-bottom:12px">' +
    '<div class="cardTop"><span class="cardTitle">' +
    icon('Cpu', 16) +
    ' Live Specialist Task Bots (Supervised)</span><span class="pill">6 Bots Ready</span></div>' +
    '<small class="muted" style="display:block;margin-bottom:8px">MasterBot routes your voice commands to the right bot, checks its completed state, and retries automatically before notifying you.</small>' +
    '<div class="botGrid">' +
    SPECIALIST_BOTS.map((b) => {
      const st = copilotState.botStatuses?.[b.id] || 'idle'
      const badge = st === 'verified' ? ' ✓' : st === 'running' ? ' • LIVE' : st === 'attention' ? ' !' : ''
      return (
        '<button type="button" class="botCard' +
        (copilotState.delegatedBot === b.id || copilotState.activeBot === b.id || st === 'verified' ? ' active' : '') +
        '" data-do="runSpecialistBot" data-val="' +
        escapeHtml(b.id) +
        '">' +
        '<span class="miniicon ' +
        escapeHtml(b.tone) +
        '" style="width:34px;height:34px;border-radius:11px;flex-shrink:0">' +
        icon(b.icon, 16) +
        '</span>' +
        '<span style="min-width:0;text-align:left"><strong style="display:block;font-size:12.5px">' +
        escapeHtml(b.name + badge) +
        '</strong><small class="muted" style="display:block;font-size:11px;line-height:1.25">' +
        escapeHtml(b.role) +
        '</small></span>' +
        '</button>'
      )
    }).join('') +
    '</div></div>'

  return (
    '<div class="voiceStage ' +
    (active ? 'active' : '') +
    '">' +
    '<span class="hudBadge"><span class="hudDot"></span>' +
    escapeHtml(engineLabel) +
    '</span>' +
    '<button type="button" class="arcReactor ' +
    voiceState.status +
    '" data-do="voiceToggle" aria-label="' +
    (voiceState.status === 'listening' ? 'Stop listening' : 'Start active voice conversation') +
    '">' +
    icon(voiceState.status === 'listening' ? 'MicOff' : voiceState.status === 'speaking' ? 'AudioLines' : 'Mic', 36) +
    '</button>' +
    '<div class="voiceBars" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div>' +
    '<p style="text-align:center;font-weight:700;color:#f1f5f9;font-size:13.5px">' +
    escapeHtml(statusText) +
    '</p>' +
    '<div class="pair" style="width:100%;flex-wrap:wrap">' +
    '<button type="button" class="chipBtn subtle" data-do="voiceHandsFree">' +
    icon('Repeat', 14) +
    ' Hands-free: ' +
    (voiceState.handsFree ? 'ON' : 'OFF') +
    '</button>' +
    '<button type="button" class="chipBtn ' +
    (voiceState.wakeWordEnabled ? 'active' : 'subtle') +
    '" data-do="voiceWakeToggle">' +
    icon('Radio', 14) +
    ' Wake "Hey Flatloop": ' +
    (voiceState.wakeWordEnabled ? 'ON' : 'OFF') +
    '</button>' +
    '<button type="button" class="chipBtn ' +
    (copilotState.autoShowScreen ? 'active' : 'subtle') +
    '" data-do="copilotAutoScreen">' +
    icon('Sliders', 14) +
    ' Auto-Drive UI: ' +
    (copilotState.autoShowScreen ? 'ON' : 'OFF') +
    '</button>' +
    '<button type="button" class="chipBtn subtle" data-do="voiceMute">' +
    icon(voiceState.muted ? 'VolumeX' : 'Volume2', 14) +
    (voiceState.muted ? ' Muted' : ' Audio ON') +
    '</button>' +
    '</div>' +
    (voiceState.wakeWordStatus
      ? '<small style="color:#c7d2fe;margin-top:6px;display:block;text-align:center">' +
        escapeHtml(voiceState.wakeWordStatus) +
        '</small>'
      : '') +
    '</div>' +
    '<form id="voicePromptForm" style="margin-bottom:12px">' +
    '<div class="finder" style="padding:4px 6px 4px 14px">' +
    icon('AudioLines', 17) +
    '<input name="utterance" placeholder="' +
    (srOk ? 'Type or speak a command…' : 'Enter a command for voice response…') +
    '" maxlength="280" required />' +
    '<button type="submit" class="chipBtn" aria-label="Run voice command">Send</button>' +
    '</div>' +
    '</form>' +
    (voiceState.history.length
      ? '<div class="voiceLog">' +
        voiceState.history
          .slice(-6)
          .map(
            (turn) =>
              '<div class="voiceTurn ' +
              turn.role +
              '"><b>' +
              (turn.role === 'user' ? 'You' : escapeHtml(turn.bot || 'Flatloop Copilot')) +
              '</b><p>' +
              escapeHtml(turn.text) +
              '</p>' +
              (turn.steps?.length
                ? '<div class="pair" style="flex-wrap:wrap;margin-top:6px">' +
                  turn.steps
                    .map((st) => '<span class="pill" style="font-size:11px">✓ ' + escapeHtml(st) + '</span>')
                    .join('') +
                  '</div>'
                : '') +
              (turn.cta
                ? '<div style="margin-top:8px"><button type="button" class="chipBtn" data-do="' +
                  escapeHtml(turn.cta.do) +
                  '" data-val="' +
                  escapeHtml(turn.cta.val || '') +
                  '">' +
                  escapeHtml(turn.cta.label) +
                  '</button></div>'
                : '') +
              '</div>',
          )
          .join('') +
        '</div>'
      : '') +
    botCardsHtml +
    '<div class="voiceChips">' +
    [
      'Give me my residence briefing',
      'Master Bot, run a full check across all 6 bots',
      'Switch to dark mode and open 3D maps to find nearby shops',
      'Navigate walking to Central Station and read directions',
      'Audit my tenancy contract and red flags',
      'Complete my first chore and email a reminder',
      'Share my live location to meet up',
      'Add task to check boiler pressure tomorrow',
    ]
      .map((p) => '<button type="button" data-do="voiceQuick" data-val="' + escapeHtml(p) + '">' + escapeHtml(p) + '</button>')
      .join('') +
    '</div>' +
    '<div class="cardBlock" style="margin-bottom:10px">' +
    '<div class="cardTop"><span class="cardTitle">' +
    icon('Radio', 16) +
    ' Wake Phone & Instant Hands-Free</span><span class="pill">iOS Siri + In-App</span></div>' +
    '<small>On a locked iPhone, say <strong>“Hey Siri, talk to Flatloop”</strong>, <strong>“Hey Siri, ask Flatloop”</strong>, or <strong>“Hey Siri, open Flatloop maps”</strong> — native Apple AppIntents wake your phone, launch Flatloop, and start listening automatically. While inside Flatloop, toggle <strong>Wake “Hey Flatloop”</strong> above or tap the floating mic orb on any screen for 1-click talk.</small>' +
    '</div>' +
    '<div class="cardBlock">' +
    '<div class="cardTop"><span class="cardTitle">' +
    icon('Cpu', 16) +
    ' Open-Source Neural Voice (Kokoro-82M)</span><span class="pill">Apache 2.0</span></div>' +
    '<small>' +
    escapeHtml(
      voiceState.kokoroProgress ||
        'Load Kokoro-82M neural speech locally on this device (~86 MB cached via WebGPU/WASM) or continue with instant system human voice.',
    ) +
    '</small>' +
    '<label>Voice profile<select id="voiceProfileSelect">' +
    kokoroVoices
      .map(
        (v) =>
          '<option value="' +
          v.id +
          '" ' +
          (voiceState.selectedVoice === v.id ? 'selected' : '') +
          '>' +
          escapeHtml(v.label) +
          '</option>',
      )
      .join('') +
    '</select></label>' +
    '<button type="button" class="' +
    (voiceState.kokoroReady ? 'soft' : 'primary') +
    ' wide" data-do="voiceLoadKokoro">' +
    icon('Download', 17) +
    (voiceState.kokoroReady ? 'Kokoro-82M Neural Voice Active' : 'Enable Kokoro-82M Neural Voice (Local)') +
    '</button>' +
    '</div>'
  )
}

export function renderEmergencyAndTriage(flat) {
  const desk = flat.emergencyDesk || providerEmergencyProfiles[0]
  return (
    '<div class="cardBlock flagCard">' +
    '<div class="cardTop"><span class="cardTitle">' +
    icon('Siren', 17) +
    ' Immediate Emergency Dispatch</span><span class="pill flag">24/7 Life Safety</span></div>' +
    '<small>For fire, smoke, gas leak, or immediate danger, evacuate first and dial UK emergency services directly, then alert on-site management.</small>' +
    '<div class="pair">' +
    '<a class="dangerBtn" href="tel:999">' +
    icon('PhoneOutgoing', 16) +
    ' Call 999 (Fire / Emergency)</a>' +
    '<a class="outline" href="tel:0800111999">' +
    icon('Flame', 16) +
    ' Gas Leak 0800 111 999</a>' +
    '</div>' +
    (desk.onsitePhone
      ? '<a class="primary wide" href="tel:' +
        escapeHtml(desk.onsitePhone) +
        '">' +
        icon('PhoneCall', 16) +
        ' Call On-Site Management (' +
        escapeHtml(desk.onsitePhone) +
        ')</a>'
      : '<div class="note">Add your property management emergency number below for 1-click calling.</div>') +
    '</div>' +
    '<div class="cardBlock">' +
    '<div class="cardTop"><span class="cardTitle">' +
    icon('KeySquare', 17) +
    ' Locked Out or Lost Keys</span><span class="pill watch">Cost & Rights</span></div>' +
    '<small><b>Provider:</b> ' +
    escapeHtml(desk.name) +
    '<br><b>Hours:</b> ' +
    escapeHtml(desk.officeHours || 'Check provider desk') +
    '<br><b>Expected Cost:</b> ' +
    escapeHtml(desk.lockoutCost || 'Evidenced replacement cost only under UK Tenant Fees Act 2019') +
    '</small>' +
    '<div class="note" style="margin:2px 0"><b>Your obligations:</b> ' +
    escapeHtml(desk.lockoutObligations || 'Keep keys secure and report lost cards immediately.') +
    '</div>' +
    '<div class="pair">' +
    (desk.lockoutPhone
      ? '<a class="primary" href="tel:' +
        escapeHtml(desk.lockoutPhone) +
        '">' +
        icon('PhoneCall', 16) +
        ' 1-Click Call Lockout Desk</a>'
      : '<button type="button" class="primary" data-do="contacts">Set Lockout Number</button>') +
    '<button type="button" class="soft" data-do="accessPass">' +
    icon('QrCode', 16) +
    ' Open Key Pass / Find Key</button>' +
    '</div>' +
    '</div>' +
    '<h3>Priority 1 • Urgent / Essential Service Faults</h3>' +
    '<div class="triageGrid">' +
    triageCatalogue.urgent
      .map(
        (item) =>
          '<button type="button" class="triageBtn urgent" data-do="quickComplaint" data-val="urgent|' +
          item.id +
          '">' +
          icon(item.icon, 18) +
          '<span>' +
          escapeHtml(item.label) +
          '</span></button>',
      )
      .join('') +
    '</div>' +
    '<h3>Priority 2 • Standard Maintenance Issues</h3>' +
    '<div class="triageGrid">' +
    triageCatalogue.standard
      .map(
        (item) =>
          '<button type="button" class="triageBtn" data-do="quickComplaint" data-val="standard|' +
          item.id +
          '">' +
          icon(item.icon, 18) +
          '<span>' +
          escapeHtml(item.label) +
          '</span></button>',
      )
      .join('') +
    '</div>' +
    '<div class="divider"></div>' +
    '<h3>Configure Provider Emergency & Lockout Desk</h3>' +
    '<form id="emergencyForm">' +
    '<label>Provider preset<select name="providerId" id="emergencyPreset">' +
    providerEmergencyProfiles
      .map(
        (p) =>
          '<option value="' +
          p.id +
          '" ' +
          (p.id === desk.providerId ? 'selected' : '') +
          '>' +
          escapeHtml(p.name) +
          '</option>',
      )
      .join('') +
    '</select></label>' +
    '<label>Management / Operator name<input name="name" value="' +
    escapeHtml(desk.name || '') +
    '" maxlength="80" required /></label>' +
    '<div class="pair">' +
    '<label>On-site emergency phone<input type="tel" name="onsitePhone" value="' +
    escapeHtml(desk.onsitePhone || '') +
    '" placeholder="+44..." maxlength="24" /></label>' +
    '<label>Lockout / key rescue phone<input type="tel" name="lockoutPhone" value="' +
    escapeHtml(desk.lockoutPhone || '') +
    '" placeholder="+44..." maxlength="24" /></label>' +
    '</div>' +
    '<label>Lockout / key replacement cost note<input name="lockoutCost" value="' +
    escapeHtml(desk.lockoutCost || '') +
    '" maxlength="180" /></label>' +
    '<label>Tenant key obligations<textarea name="lockoutObligations" rows="2" maxlength="400">' +
    escapeHtml(desk.lockoutObligations || '') +
    '</textarea></label>' +
    '<button type="submit" class="primary wide">Save emergency & lockout numbers</button>' +
    '</form>'
  )
}

export function renderEvidenceRecorder(flat, whenText, recordingState = {}) {
  const items = flat.evidenceMedia || []
  const isRec = !!recordingState.active
  return (
    '<p class="muted">Capture timestamped photos or live video clips with SHA-256 integrity hashes for your own studio/flat (landlord repair evidence) or shared kitchen, bathroom, and communal areas (shareable directly to your flat chat).</p>' +
    '<div class="cardBlock">' +
    '<div class="cardTop"><span class="cardTitle">' +
    icon('Video', 17) +
    ' Live Scene & Photo Capture</span><span class="pill">' +
    (isRec ? 'Recording ' + (recordingState.sec || 0) + 's' : 'SHA-256 Stamped') +
    '</span></div>' +
    '<div class="videoStage" id="liveVideoBox" ' +
    (isRec ? '' : 'hidden') +
    '><video id="liveVideoPreview" autoplay playsinline muted></video></div>' +
    '<div class="pair">' +
    (isRec
      ? '<button type="button" class="dangerBtn" data-do="stopVideoRec">' +
        icon('SquareStop', 16) +
        ' Stop & Hash Clip</button>'
      : '<button type="button" class="primary" data-do="startVideoRec">' +
        icon('Video', 16) +
        ' Start Live Video</button>') +
    '<button type="button" class="soft" data-do="pickSceneMedia">' +
    icon('Camera', 16) +
    ' Capture Photo / Video</button>' +
    '</div>' +
    '<form id="evidenceForm">' +
    '<label>Evidence title<input name="title" placeholder="e.g. Bathroom ceiling drip or shared kitchen check" maxlength="72" required /></label>' +
    '<div class="pair">' +
    '<label>Space type<select name="scope"><option value="private_flat">Own Flat / Studio (Landlord Evidence)</option><option value="shared_space">Shared Bathroom / Kitchen / Communal</option></select></label>' +
    '<label>Area / room<input name="room" value="Bathroom / Kitchen" maxlength="48" /></label>' +
    '</div>' +
    '<label>Details & observations<textarea name="notes" rows="2" placeholder="Describe water flow, fault, or shared area condition…" maxlength="300"></textarea></label>' +
    '<input type="hidden" name="mediaType" value="' +
    escapeHtml(recordingState.lastType || 'video') +
    '" />' +
    '<input type="hidden" name="durationSec" value="' +
    String(recordingState.lastSec || 0) +
    '" />' +
    '<input type="hidden" name="sha256" value="' +
    escapeHtml(recordingState.lastHash || '') +
    '" />' +
    (recordingState.lastHash
      ? '<div class="note">Captured clip verified • SHA-256: <code>' +
        escapeHtml(recordingState.lastHash.slice(0, 20)) +
        '…</code></div>'
      : '') +
    '<label class="toggle"><input type="checkbox" name="postToChat" checked /><span>Share summary & integrity hash to flat group chat</span></label>' +
    '<button type="submit" class="primary wide">Save timestamped scene evidence</button>' +
    '</form>' +
    '</div>' +
    (items.length
      ? '<h3>Logged photo & video evidence (' +
        items.length +
        ')</h3>' +
        items
          .slice(0, 10)
          .map(
            (m) =>
              '<div class="splitline"><span class="flex"><b>' +
              escapeHtml(m.title) +
              '</b><small>' +
              escapeHtml(
                (m.mediaType === 'video' ? 'Video' + (m.durationSec ? ' ' + m.durationSec + 's' : '') : 'Photo') +
                  ' • ' +
                  (m.scope === 'shared_space' ? 'Shared Space' : 'Private Flat') +
                  ' • ' +
                  m.room +
                  ' • ' +
                  whenText(m.at),
              ) +
              '</small></span><span class="pill">' +
              escapeHtml((m.sha256 || '').slice(0, 8)) +
              '</span></div>',
          )
          .join('')
      : '<p class="muted">No scene recordings saved yet.</p>')
  )
}

export function renderCalendar(flat, whenText) {
  const list = [...(flat.calendar || [])].sort((a, b) => a.start - b.start)
  return (
    '<div class="cardBlock">' +
    '<div class="cardTop"><span class="cardTitle">' +
    icon('Calendar', 17) +
    ' Residence & University Calendar</span><span class="pill">Outlook / Apple / Google</span></div>' +
    '<small>Track flat inspections (24h notice), contractor fix visits (7-day planned notice), rent dates, and council tax renewals alongside your university timetable.</small>' +
    '<div class="pair">' +
    '<button type="button" class="primary" data-do="importIcs">' +
    icon('Upload', 16) +
    ' Import Uni / Outlook (.ics)</button>' +
    '<button type="button" class="soft" data-do="exportIcs">' +
    icon('Download', 16) +
    ' Sync to Calendar (.ics)</button>' +
    '</div>' +
    '</div>' +
    (list.length
      ? '<h3>Upcoming schedule (' +
        list.length +
        ')</h3>' +
        list
          .slice(0, 16)
          .map(
            (ev) =>
              '<div class="choreRow">' +
              '<span class="miniicon ' +
              (ev.category === 'repair' ? 'repair' : ev.category === 'uni' ? 'council' : 'bill') +
              '">' +
              icon(ev.category === 'uni' ? 'GraduationCap' : ev.category === 'repair' ? 'Wrench' : 'CalendarDays', 17) +
              '</span>' +
              '<span class="flex"><b>' +
              escapeHtml(ev.title) +
              '</b><small>' +
              escapeHtml(ev.category.toUpperCase() + ' • ' + whenText(ev.start) + (ev.location ? ' • ' + ev.location : '')) +
              '</small></span>' +
              '<button type="button" class="ib" data-do="deleteCalEvent" data-val="' +
              ev.id +
              '" aria-label="Remove event">' +
              icon('Trash2', 16) +
              '</button>' +
              '</div>',
          )
          .join('')
      : '<p class="muted">No inspections or university events scheduled yet.</p>') +
    '<div class="divider"></div>' +
    '<h3>Schedule inspection, contractor visit, or deadline</h3>' +
    '<form id="calendarForm">' +
    '<label>Event title<input name="title" placeholder="e.g. Boiler engineer visit or room inspection" maxlength="80" required /></label>' +
    '<div class="pair">' +
    '<label>Category<select name="category"><option value="inspection">Property Inspection (24h Notice)</option><option value="repair">Contractor Fix Date</option><option value="council">Council Tax Renewal</option><option value="rent">Rent Instalment</option><option value="uni">University Lecture / Exam</option></select></label>' +
    '<label>Date & time<input type="datetime-local" name="start" required /></label>' +
    '</div>' +
    '<label>Location / cluster<input name="location" value="' +
    escapeHtml([flat.flatUnit, flat.building].filter(Boolean).join(', ')) +
    '" maxlength="80" /></label>' +
    '<label>Notes<input name="notes" placeholder="e.g. Must not clash with morning exam" maxlength="200" /></label>' +
    '<label class="toggle"><input type="checkbox" name="postToChat" checked /><span>Notify flat group chat of this date</span></label>' +
    '<button type="submit" class="primary wide">Add to calendar</button>' +
    '</form>'
  )
}

export function renderAccessKeyGuard(flat, unlocked = false, whenText = () => '') {
  const pass = flat.accessPass || {
    cardLabel: (flat.flatUnit || 'Room') + ' Access Pass',
    cardUid: '',
    qrPayload: 'FLATLOOP-ACCESS:' + (flat.postcode || 'RESIDENCE'),
    intercomPin: '',
    biometricRequired: true,
    bleTagName: 'Room Key Tag',
    proximityAlertMeters: 4,
    spareKeyHolder: 'On-Site Reception',
  }
  const locked = pass.biometricRequired && !unlocked
  return (
    '<div class="cardBlock">' +
    '<div class="cardTop"><span class="cardTitle">' +
    icon('QrCode', 17) +
    ' ' +
    escapeHtml(pass.cardLabel) +
    '</span><span class="pill ' +
    (locked ? 'watch' : 'safe') +
    '">' +
    (locked ? 'Biometric Locked' : 'Unlocked') +
    '</span></div>' +
    (locked
      ? '<div class="note">Protected by Face ID / Touch ID / device biometrics so nobody who picks up your phone can view your residence QR pass or intercom PIN.</div>' +
        '<button type="button" class="primary wide" data-do="unlockAccessPass">' +
        icon('Fingerprint', 18) +
        ' Unlock with Biometrics / Face ID</button>'
      : '<div class="qrCard">' +
        renderQrSvg(pass.qrPayload || pass.cardUid || flat.id) +
        '<b>' +
        escapeHtml([flat.building, flat.flatUnit].filter(Boolean).join(' • ') || flat.name) +
        '</b>' +
        '<small style="color:#475569">Pass Ref: ' +
        escapeHtml(pass.cardUid || 'Not linked') +
        (pass.intercomPin ? ' • Intercom PIN: ' + escapeHtml(pass.intercomPin) : '') +
        '</small>' +
        '</div>') +
    '</div>' +
    '<div class="cardBlock">' +
    '<div class="cardTop"><span class="cardTitle">' +
    icon('Bluetooth', 17) +
    ' Find My Key & 3–5m Proximity Guard</span><span class="pill">' +
    (pass.proximityAlertMeters || 4) +
    'm Alert Range</span></div>' +
    '<small>Prevent £50–£80 lockout callout fees: pair a Bluetooth key tag (Apple Find My / BLE tracker) to trigger a separation alert if you step 3–5 metres away without your keys, or ring your key alert below.</small>' +
    '<div class="pair">' +
    '<button type="button" class="primary" data-do="pingKeyGuard">' +
    icon('Volume2', 16) +
    ' Play Key Alert Beep</button>' +
    '<button type="button" class="soft" data-do="emergency">' +
    icon('PhoneCall', 16) +
    ' 1-Click Lockout Desk</button>' +
    '</div>' +
    (pass.lastKeyPing ? '<small>Last key check ping: ' + escapeHtml(whenText(pass.lastKeyPing)) + '</small>' : '') +
    (pass.spareKeyHolder ? '<small><b>Spare key / reception backup:</b> ' + escapeHtml(pass.spareKeyHolder) + '</small>' : '') +
    '</div>' +
    '<div class="note"><b>Hardware security note:</b> Standard iOS and Android security blocks third-party apps from directly cloning encrypted physical MIFARE/HID RFID hotel keycards. Flatloop stores operator-issued QR/digital passes behind biometric lock and runs 3–5m Bluetooth Find-My-Key alerts. Buildings using Apple Wallet / SALTO KS / Paxton mobile credentials can connect directly via operator provisioning.</div>' +
    '<form id="accessPassForm">' +
    '<label>Access pass label<input name="cardLabel" value="' +
    escapeHtml(pass.cardLabel || '') +
    '" maxlength="60" required /></label>' +
    '<div class="pair">' +
    '<label>Card / Fob ID reference<input name="cardUid" value="' +
    escapeHtml(pass.cardUid || '') +
    '" placeholder="e.g. BH124-F1C1" maxlength="48" /></label>' +
    '<label>Building intercom PIN<input name="intercomPin" value="' +
    escapeHtml(pass.intercomPin || '') +
    '" placeholder="Optional" maxlength="24" /></label>' +
    '</div>' +
    '<label>QR / mobile pass payload<input name="qrPayload" value="' +
    escapeHtml(pass.qrPayload || '') +
    '" maxlength="180" /></label>' +
    '<div class="pair">' +
    '<label>Bluetooth key tag name<input name="bleTagName" value="' +
    escapeHtml(pass.bleTagName || '') +
    '" placeholder="e.g. Studio Key Tag" maxlength="48" /></label>' +
    '<label>Separation alert (metres)<input type="number" name="proximityAlertMeters" min="1" max="10" value="' +
    (pass.proximityAlertMeters || 4) +
    '" /></label>' +
    '</div>' +
    '<label>Spare key / reception backup<input name="spareKeyHolder" value="' +
    escapeHtml(pass.spareKeyHolder || '') +
    '" maxlength="80" /></label>' +
    '<label class="toggle"><input type="checkbox" name="biometricRequired" ' +
    (pass.biometricRequired !== false ? 'checked' : '') +
    ' /><span>Require Face ID / Biometrics before displaying QR pass & PIN</span></label>' +
    '<button type="submit" class="primary wide">Save access pass & key guard</button>' +
    '</form>'
  )
}

export function renderCouncilTax(flat) {
  const ct = flat.councilTax || {
    councilId: 'newcastle',
    councilName: 'Newcastle City Council',
    university: '',
    courseEnd: '',
    renewalDate: '',
    courseStatus: 'active_student',
    studentRef: '',
    moveInDate: flat.tenancyStart || '',
    previousCouncil: '',
    previousCloseoutDone: false,
    submissionRef: '',
    status: 'not_started',
    docs: {},
  }
  const council = councilById(ct.councilId)
  const doneCount = moveInDocs.filter((d) => ct.docs?.[d.id]).length
  const criticalMissing = moveInDocs.filter((d) => d.critical && !ct.docs?.[d.id])
  const pct = Math.round((doneCount / moveInDocs.length) * 100)
  const packet = buildCouncilFilingPacket(flat, ct)
  const lifecycleWarn = ct.courseStatus && ct.courseStatus !== 'active_student'

  return (
    '<div class="cardBlock ' +
    (lifecycleWarn ? 'flagCard' : '') +
    '">' +
    '<div class="cardTop"><span class="cardTitle">' +
    escapeHtml(council.name) +
    '</span><span class="stageTag council">' +
    escapeHtml(ct.status.replace(/_/g, ' ')) +
    '</span></div>' +
    '<small>' +
    escapeHtml(council.exemptionClass) +
    ' • ' +
    doneCount +
    '/' +
    moveInDocs.length +
    ' move-in records ready' +
    (ct.renewalDate ? ' • Renewal ' + escapeHtml(ct.renewalDate) : '') +
    '</small>' +
    '<div class="progressBar"><span style="width:' +
    pct +
    '%"></span></div>' +
    (lifecycleWarn
      ? '<div class="warning" style="margin:4px 0 0">' +
        icon('TriangleAlert', 17) +
        '<span>Status change detected (' +
        escapeHtml(ct.courseStatus.replace(/_/g, ' ')) +
        '). Notify ' +
        escapeHtml(council.name) +
        ' and close out or transfer your exemption to avoid unexpected Council Tax bills.</span></div>'
      : criticalMissing.length
        ? '<div class="warning" style="margin:4px 0 0">' +
          icon('ShieldAlert', 17) +
          '<span>Missing ' +
          criticalMissing.length +
          ' required document' +
          (criticalMissing.length === 1 ? '' : 's') +
          ': ' +
          escapeHtml(criticalMissing.map((d) => d.label).join(', ')) +
          '.</span></div>'
        : '<div class="note" style="margin:4px 0 0">All mandatory move-in & council exemption documents are ready for filing.</div>') +
    '</div>' +
    '<h3>Move-in & tenancy document checklist</h3>' +
    '<div style="display:flex;flex-direction:column;gap:7px;margin-bottom:14px">' +
    moveInDocs
      .map((d) => {
        const checked = !!ct.docs?.[d.id]
        return (
          '<button type="button" class="checkItem ' +
          (checked ? 'done' : '') +
          '" data-do="councilToggleDoc" data-val="' +
          d.id +
          '">' +
          icon(checked ? 'CheckSquare' : 'Square', 18) +
          '<span class="flex"><b>' +
          escapeHtml(d.label) +
          (d.critical ? ' *' : '') +
          '</b><small>' +
          escapeHtml(d.why) +
          '</small></span></button>'
        )
      })
      .join('') +
    '</div>' +
    '<form id="councilForm">' +
    '<label>Registered UK Local Council<select name="councilId">' +
    ukCouncils
      .map(
        (c) =>
          '<option value="' +
          c.id +
          '" ' +
          (c.id === ct.councilId ? 'selected' : '') +
          '>' +
          escapeHtml(c.name + ' (' + c.region + ')') +
          '</option>',
      )
      .join('') +
    '</select></label>' +
    '<div class="pair">' +
    '<label>Filing stage<select name="status">' +
    [
      ['not_started', 'Not started'],
      ['gathering_docs', 'Gathering documents'],
      ['ready_to_file', 'Ready to submit'],
      ['submitted', 'Submitted to council'],
      ['exempt_confirmed', '100% Exemption Confirmed'],
    ]
      .map(
        ([k, lbl]) =>
          '<option value="' + k + '" ' + (k === ct.status ? 'selected' : '') + '>' + lbl + '</option>',
      )
      .join('') +
    '</select></label>' +
    '<label>Student lifecycle status<select name="courseStatus">' +
    [
      ['active_student', 'Active Full-Time Student'],
      ['graduating_soon', 'Finishing Study / Graduating'],
      ['moving_property', 'Moving to New Property'],
      ['changing_uni', 'Transferring University'],
    ]
      .map(
        ([k, lbl]) =>
          '<option value="' + k + '" ' + (k === (ct.courseStatus || 'active_student') ? 'selected' : '') + '>' + lbl + '</option>',
      )
      .join('') +
    '</select></label>' +
    '</div>' +
    '<label>University / Institution<input name="university" value="' +
    escapeHtml(ct.university || '') +
    '" placeholder="e.g. Newcastle University" maxlength="80" /></label>' +
    '<div class="pair">' +
    '<label>Student exemption ref number<input name="studentRef" value="' +
    escapeHtml(ct.studentRef || '') +
    '" placeholder="e.g. NCL-EXEMPT-2026-8841" maxlength="60" /></label>' +
    '<label>Council submission ref<input name="submissionRef" value="' +
    escapeHtml(ct.submissionRef || '') +
    '" placeholder="After submission" maxlength="60" /></label>' +
    '</div>' +
    '<div class="pair">' +
    '<label>Move-in date<input type="date" name="moveInDate" value="' +
    escapeHtml(ct.moveInDate || '') +
    '" /></label>' +
    '<label>Annual renewal reminder<input type="date" name="renewalDate" value="' +
    escapeHtml(ct.renewalDate || '') +
    '" /></label>' +
    '</div>' +
    '<label>Course end / graduation date<input type="date" name="courseEnd" value="' +
    escapeHtml(ct.courseEnd || '') +
    '" /></label>' +
    '<label>Previous address council (move-out close-out)<input name="previousCouncil" value="' +
    escapeHtml(ct.previousCouncil || '') +
    '" placeholder="Previous local authority" maxlength="80" /></label>' +
    '<label class="toggle"><input type="checkbox" name="previousCloseoutDone" ' +
    (ct.previousCloseoutDone ? 'checked' : '') +
    ' /><span>Previous council notified of move-out date</span></label>' +
    '<label class="toggle"><input type="checkbox" name="postToChat" /><span>Post council tax status update to flat group chat</span></label>' +
    '<button type="submit" class="primary wide">Save council tax & renewal alerts</button>' +
    '</form>' +
    '<div class="divider"></div>' +
    '<h3>Automated exemption filing packet</h3>' +
    '<label>Ready for council portal or landlord submission<textarea readonly rows="10" name="councilPacket">' +
    escapeHtml(packet) +
    '</textarea></label>' +
    '<div class="pair">' +
    '<button type="button" class="primary" data-do="copy" data-val="councilPacket">' +
    icon('Copy', 16) +
    ' Copy filing packet</button>' +
    '<button type="button" class="soft" data-do="web" data-val="' +
    escapeHtml(council.portal) +
    '">' +
    icon('ExternalLink', 16) +
    ' Open council portal</button>' +
    '</div>'
  )
}

export function renderDeposit(flat) {
  const dep = flat.deposit || {
    amount: 0,
    scheme: 'MyDeposits',
    certificateId: '',
    paidDate: '',
    protectedDate: '',
    prescribedInfoReceived: false,
    tenancyEnd: flat.tenancyEnd || '',
    checkinInventoryDone: false,
    checkoutInventoryDone: false,
    proposedDeduction: 0,
    deductionReason: '',
    status: 'pending_protection',
  }
  const protectDays = daysBetweenIso(dep.paidDate, dep.protectedDate)
  const breach30 =
    dep.scheme === 'Unprotected' ||
    (protectDays !== null && protectDays > 30) ||
    (dep.paidDate && !dep.protectedDate && daysBetweenIso(dep.paidDate, new Date().toISOString().slice(0, 10)) > 30)
  const endDays = dep.tenancyEnd ? daysBetweenIso(new Date().toISOString().slice(0, 10), dep.tenancyEnd) : null
  const schemeObj = depositSchemes.find((s) => s.id === dep.scheme) || depositSchemes[0]
  const letter = buildDepositRefundLetter(flat, dep)

  return (
    '<div class="cardBlock ' +
    (breach30 || dep.proposedDeduction ? 'flagCard' : '') +
    '">' +
    '<div class="cardTop"><span class="billTotal">' +
    fmt(dep.amount || 0) +
    '</span><span class="stageTag deposit">' +
    escapeHtml(dep.status.replace(/_/g, ' ')) +
    '</span></div>' +
    '<small>' +
    escapeHtml(schemeObj.name) +
    (dep.certificateId ? ' • Ref ' + escapeHtml(dep.certificateId) : ' • Certificate ID pending') +
    (endDays !== null ? ' • Tenancy ends in ' + Math.max(0, endDays) + ' days' : '') +
    '</small>' +
    (breach30
      ? '<div class="warning" style="margin:2px 0 0">' +
        icon('TriangleAlert', 17) +
        '<span>UK 30-Day Statutory Warning: Under the Housing Act 2004, deposits must be protected and Prescribed Information served within 30 days of payment.</span></div>'
      : '<div class="note" style="margin:2px 0 0">' +
        (protectDays !== null ? 'Protected in ' + protectDays + ' days (within UK 30-day statutory limit). ' : '') +
        (dep.prescribedInfoReceived
          ? 'Prescribed Information confirmed.'
          : 'Confirm receipt of the statutory Prescribed Information leaflet.') +
        '</div>') +
    '</div>' +
    '<form id="depositForm">' +
    '<div class="pair">' +
    '<label>Deposit amount (£)<input name="amount" inputmode="decimal" value="' +
    (dep.amount ? (dep.amount / 100).toFixed(2) : '') +
    '" placeholder="e.g. 500.00" required /></label>' +
    '<label>Protection scheme<select name="scheme">' +
    depositSchemes
      .map(
        (s) =>
          '<option value="' + s.id + '" ' + (s.id === dep.scheme ? 'selected' : '') + '>' + escapeHtml(s.name) + '</option>',
      )
      .join('') +
    '</select></label>' +
    '</div>' +
    '<div class="pair">' +
    '<label>Certificate / Deposit ID<input name="certificateId" value="' +
    escapeHtml(dep.certificateId || '') +
    '" placeholder="e.g. MYDEP-2026-BH124" maxlength="64" /></label>' +
    '<label>Refund stage<select name="status">' +
    [
      ['pending_protection', 'Pending 30-day protection'],
      ['protected', 'Protected & monitored'],
      ['checkout_prep', 'Check-out inventory prep'],
      ['refund_requested', 'Refund requested (10-day clock)'],
      ['deduction_proposed', 'Deduction proposed'],
      ['dispute_escalated', 'Escalated to Scheme ADR'],
      ['refunded', 'Full refund received'],
    ]
      .map(
        ([k, lbl]) =>
          '<option value="' + k + '" ' + (k === dep.status ? 'selected' : '') + '>' + lbl + '</option>',
      )
      .join('') +
    '</select></label>' +
    '</div>' +
    '<div class="pair">' +
    '<label>Date paid<input type="date" name="paidDate" value="' +
    escapeHtml(dep.paidDate || '') +
    '" /></label>' +
    '<label>Date protected<input type="date" name="protectedDate" value="' +
    escapeHtml(dep.protectedDate || '') +
    '" /></label>' +
    '</div>' +
    '<label>Tenancy end date<input type="date" name="tenancyEnd" value="' +
    escapeHtml(dep.tenancyEnd || '') +
    '" /></label>' +
    '<label class="toggle"><input type="checkbox" name="prescribedInfoReceived" ' +
    (dep.prescribedInfoReceived ? 'checked' : '') +
    ' /><span>Statutory Prescribed Information received</span></label>' +
    '<label class="toggle"><input type="checkbox" name="checkinInventoryDone" ' +
    (dep.checkinInventoryDone ? 'checked' : '') +
    ' /><span>Check-in inventory & timestamped photos saved</span></label>' +
    '<label class="toggle"><input type="checkbox" name="checkoutInventoryDone" ' +
    (dep.checkoutInventoryDone ? 'checked' : '') +
    ' /><span>Check-out inventory & final readings completed</span></label>' +
    '<div class="pair">' +
    '<label>Proposed deduction (£, if any)<input name="proposedDeduction" inputmode="decimal" value="' +
    (dep.proposedDeduction ? (dep.proposedDeduction / 100).toFixed(2) : '') +
    '" placeholder="0.00" /></label>' +
    '<label>Deduction reason<input name="deductionReason" value="' +
    escapeHtml(dep.deductionReason || '') +
    '" placeholder="e.g. Cleaning mark" maxlength="200" /></label>' +
    '</div>' +
    '<button type="submit" class="primary wide">Save deposit shield</button>' +
    '</form>' +
    '<div class="divider"></div>' +
    '<h3>Automated refund request / deduction challenge</h3>' +
    '<label>Formal UK deposit return letter<textarea readonly rows="8" name="depositLetter">' +
    escapeHtml(letter) +
    '</textarea></label>' +
    '<div class="pair">' +
    '<button type="button" class="primary" data-do="copy" data-val="depositLetter">' +
    icon('Copy', 16) +
    ' Copy letter</button>' +
    '<button type="button" class="soft" data-do="web" data-val="' +
    escapeHtml(schemeObj.url) +
    '">' +
    icon('ExternalLink', 16) +
    ' Open ' +
    escapeHtml(dep.scheme) +
    '</button>' +
    '</div>' +
    '<button type="button" class="outline wide" style="margin-top:8px" data-do="exportDossier">' +
    icon('FileDown', 16) +
    ' Export Printable / ADR PDF Evidence Dossier</button>' +
    '<button type="button" class="outline wide" data-do="depositEscalate">' +
    icon('ShieldCheck', 17) +
    ' Open evidence-sealed deposit dispute</button>'
  )
}

export function renderContracts(flat, readingIdx = -1) {
  const latest = flat.contracts?.[0]
  return (
    '<p class="muted">Import any UK tenancy agreement (paste text, upload PDF/TXT, or load a provider template). Flatloop extracts billing structure (All-Inclusive vs Separate + Water), clear Do’s & Don’ts, Landlord vs Tenant accountability, and UK Tenant Fees Act red flags.</p>' +
    '<div class="cardBlock">' +
    '<div class="cardTop"><span class="cardTitle">' +
    icon('Upload', 16) +
    ' Import Tenancy Agreement</span><span class="pill">On-Device Analysis</span></div>' +
    '<form id="contractForm">' +
    '<label>Provider contract template<select name="providerPreset" id="providerPreset">' +
    '<option value="">Select a UK provider template…</option>' +
    propertyProviders
      .map((p) => '<option value="' + p.id + '">' + escapeHtml(p.name) + '</option>')
      .join('') +
    '</select></label>' +
    '<div class="pair">' +
    '<button type="button" class="soft" data-do="loadProviderContract">' +
    icon('Building2', 16) +
    ' Load template</button>' +
    '<button type="button" class="outline" data-do="pickContractFile">' +
    icon('FileSearch', 16) +
    ' Import PDF / TXT</button>' +
    '</div>' +
    '<label>Contract title<input name="title" placeholder="e.g. Burgess House Studio AST 2026–27" maxlength="80" /></label>' +
    '<label>Paste full tenancy agreement text<textarea name="rawText" rows="5" placeholder="Paste contract text from Concurrent, StudentFM, Unite, or your letting agent…" required></textarea></label>' +
    '<button type="submit" class="primary wide">' +
    icon('FileCheck2', 17) +
    ' Analyse Contract & Highlight Red Flags</button>' +
    '</form>' +
    '</div>' +
    (latest
      ? '<div class="cardBlock ' +
        (latest.flagCount > 0 ? 'flagCard' : '') +
        (readingIdx === 0 ? ' readingHighlight' : '') +
        '" id="clause-read-0">' +
        '<div class="cardTop"><span class="cardTitle">' +
        escapeHtml(latest.title) +
        '</span><span class="stageTag ' +
        (latest.flagCount > 0 ? 'flag' : 'safe') +
        '">Score ' +
        latest.score +
        '/100</span></div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:6px">' +
        '<span class="pill ' +
        (latest.extracted?.billsIncluded ? 'safe' : 'watch') +
        '">' +
        (latest.extracted?.billsIncluded ? 'All-Inclusive Utilities' : 'Separate Utility & Water Bills') +
        '</span>' +
        (latest.extracted?.depositScheme ? '<span class="pill">' + escapeHtml(latest.extracted.depositScheme) + '</span>' : '') +
        (latest.extracted?.postcode ? '<span class="pill">' + escapeHtml(latest.extracted.postcode) + '</span>' : '') +
        '</div>' +
        '<small>' +
        escapeHtml(latest.provider + ' • ' + latest.source) +
        '</small>' +
        '<p style="font-weight:650">' +
        escapeHtml(latest.summaryPlain || latest.summary8yo) +
        '</p>' +
        '<div class="pair">' +
        '<button type="button" class="primary" data-do="contractAutoApply">' +
        icon('SlidersHorizontal', 16) +
        ' Auto-Configure Residence</button>' +
        (readingIdx >= 0
          ? '<button type="button" class="dangerBtn" data-do="contractStopRead">' +
            icon('SquareStop', 16) +
            ' Stop Reading</button>'
          : '<button type="button" class="soft" data-do="contractSpeak">' +
            icon('Volume2', 16) +
            ' Read Aloud + Highlight</button>') +
        '</div>' +
        '</div>' +
        (latest.dos?.length
          ? '<h3>Key Do’s & Don’ts</h3>' +
            '<ul class="doList">' +
            latest.dos
              .map(
                (d) =>
                  '<li><span style="color:var(--safe-ink)">' +
                  icon('CheckCircle2', 16) +
                  '</span><span><b>Do:</b> ' +
                  escapeHtml(d) +
                  '</span></li>',
              )
              .join('') +
            (latest.donts || [])
              .map(
                (d) =>
                  '<li><span style="color:var(--dispute-ink)">' +
                  icon('XCircle', 16) +
                  '</span><span><b>Don’t:</b> ' +
                  escapeHtml(d) +
                  '</span></li>',
              )
              .join('') +
            '</ul>'
          : '') +
        (latest.accountability?.length
          ? '<h3>Accountability & Responsibility</h3>' +
            '<div class="cardBlock" style="gap:6px">' +
            latest.accountability
              .map(
                (a) =>
                  '<div class="splitline" style="margin:0;padding:7px 0"><span class="flex"><small style="color:var(--ink)">' +
                  escapeHtml(a.area) +
                  '</small></span><span class="pill">' +
                  escapeHtml(a.owner) +
                  '</span></div>',
              )
              .join('') +
            '</div>'
          : '') +
        '<h3>Plain-English Clause Breakdown</h3>' +
        latest.clauses
          .map(
            (c, idx) =>
              '<div class="cardBlock ' +
              (c.risk === 'flag' ? 'flagCard' : c.risk === 'watch' ? 'watchCard' : '') +
              (readingIdx === idx + 1 ? ' readingHighlight' : '') +
              '" id="clause-read-' +
              (idx + 1) +
              '">' +
              '<div class="cardTop"><span class="cardTitle">' +
              escapeHtml(c.title) +
              '</span><span class="pill ' +
              c.risk +
              '">' +
              (c.risk === 'flag' ? 'Red Flag' : c.risk === 'watch' ? 'Watch Out' : 'Standard') +
              '</span></div>' +
              (c.accountability ? '<small><b>Responsible:</b> ' + escapeHtml(c.accountability) + '</small>' : '') +
              '<p>' +
              escapeHtml(c.plainEnglish || c.simple8yo) +
              '</p>' +
              '<small><b>Recommended action:</b> ' +
              escapeHtml(c.takeaway) +
              '</small>' +
              '<details><summary style="font-size:12px;color:var(--muted);cursor:pointer">Source contract excerpt</summary><small style="margin-top:6px">' +
              escapeHtml(c.excerpt) +
              '</small></details>' +
              '</div>',
          )
          .join('')
      : '')
  )
}

export function renderRent(flat, whenText) {
  const r = flat.rent
  const days = r?.nextDue ? daysUntil(r.nextDue) : null
  return (
    (r
      ? '<div class="cardBlock">' +
        '<div class="cardTop"><span class="billTotal">' +
        fmt(r.amount) +
        '</span><span class="stageTag rent">' +
        (days !== null ? (days <= 0 ? 'Due now' : 'Due in ' + days + 'd') : r.frequency) +
        '</span></div>' +
        '<small>' +
        escapeHtml(
          r.frequency.toUpperCase() +
            ' • Day ' +
            r.dueDay +
            ' • ' +
            (flat.billsIncluded ? 'All-inclusive fixed rent' : 'Rent only (separate utility & water bills)') +
            (r.providerRef ? ' • Ref ' + r.providerRef : ''),
        ) +
        '</small>' +
        '<button type="button" class="primary wide" data-do="rentMarkPaid">' +
        icon('CheckCircle2', 17) +
        ' Mark rent paid & schedule next cycle</button>' +
        '</div>'
      : '<div class="note">Configure your rent instalment schedule once to track due dates, late-fee grace windows, and payment history.</div>') +
    '<form id="rentForm">' +
    '<div class="pair">' +
    '<label>Rent amount (£)<input name="amount" inputmode="decimal" value="' +
    (r?.amount ? (r.amount / 100).toFixed(2) : '') +
    '" placeholder="e.g. 608.36" required /></label>' +
    '<label>Schedule<select name="frequency">' +
    [
      ['monthly', 'Monthly (Rolling / Fixed)'],
      ['termly', 'Termly (Student Finance England)'],
      ['weekly', 'Weekly'],
    ]
      .map(
        ([k, lbl]) =>
          '<option value="' + k + '" ' + (k === (r?.frequency || 'monthly') ? 'selected' : '') + '>' + lbl + '</option>',
      )
      .join('') +
    '</select></label>' +
    '</div>' +
    '<div class="pair">' +
    '<label>Due day of month (1–28)<input type="number" name="dueDay" min="1" max="28" value="' +
    (r?.dueDay || 2) +
    '" required /></label>' +
    '<label>Remind days before<input type="number" name="reminderDays" min="1" max="14" value="' +
    (r?.reminderDays || 3) +
    '" required /></label>' +
    '</div>' +
    '<label>Payment reference<input name="providerRef" value="' +
    escapeHtml(r?.providerRef || '') +
    '" placeholder="e.g. BH124-STUDENTFM" maxlength="80" /></label>' +
    '<button type="submit" class="primary wide">Save rent reminder schedule</button>' +
    '</form>' +
    (() => {
      const list = r?.instalments || []
      const totalScheduled = list.reduce((a, x) => a + (x.amountPence || 0), 0)
      const totalPaid = list.filter((x) => x.status === 'paid').reduce((a, x) => a + (x.amountPence || 0), 0)
      return (
        '<div class="divider"></div>' +
        '<div class="hubCard">' +
        '<div class="hubCardHead"><div><span class="hubBadge">Contract Instalment Schedule</span><h4>All Payment Dates (' +
        list.length +
        ')</h4><p class="hubSub">Scheduled total: <b>' +
        fmt(totalScheduled) +
        '</b> • Paid: <b>' +
        fmt(totalPaid) +
        '</b> • Remaining: <b>' +
        fmt(Math.max(0, totalScheduled - totalPaid)) +
        '</b></p></div></div>' +
        (list.length
          ? '<div class="hubRows">' +
            list
              .map(
                (inst) =>
                  '<div class="hubRowCard">' +
                  '<div class="hubRowMeta"><strong>' +
                  escapeHtml(inst.chargeDate) +
                  ' • ' +
                  fmt(inst.amountPence) +
                  '</strong><small>' +
                  (inst.status === 'paid' ? 'Paid' : 'Scheduled due') +
                  (inst.note ? ' • ' + escapeHtml(inst.note) : '') +
                  '</small></div>' +
                  '<div class="hubRowBtns">' +
                  '<button type="button" class="' +
                  (inst.status === 'paid' ? 'primary' : 'soft') +
                  '" data-do="rentToggleInstalment" data-val="' +
                  escapeHtml(inst.id) +
                  '">' +
                  icon(inst.status === 'paid' ? 'CheckSquare' : 'Square', 15) +
                  (inst.status === 'paid' ? ' Paid' : ' Mark Paid') +
                  '</button>' +
                  '<button type="button" class="iconBtn" data-do="rentDeleteInstalment" data-val="' +
                  escapeHtml(inst.id) +
                  '" aria-label="Delete instalment">' +
                  icon('Trash2', 15) +
                  '</button>' +
                  '</div></div>',
              )
              .join('') +
            '</div>'
          : '<p class="muted">No instalment rows added yet.</p>') +
        '<form id="addInstalmentForm" style="margin-top:12px">' +
        '<div class="pair">' +
        '<label>Charge date<input name="chargeDate" placeholder="e.g. 02/05/2027" required maxlength="24" /></label>' +
        '<label>Amount (£)<input name="amount" inputmode="decimal" placeholder="e.g. 608.36" required /></label>' +
        '</div>' +
        '<label>Note (optional)<input name="note" placeholder="e.g. Monthly instalment / Deposit" maxlength="120" /></label>' +
        '<button type="submit" class="soft wide">' +
        icon('Plus', 15) +
        ' Add Payment Instalment</button>' +
        '</form></div>'
      )
    })() +
    (r?.payments?.length
      ? '<div class="divider"></div><h3>Logged rent payments</h3>' +
        r.payments
          .slice(0, 6)
          .map(
            (p) =>
              '<div class="splitline"><span class="flex"><b>' +
              escapeHtml(p.name) +
              '</b><small>' +
              escapeHtml(whenText(p.at) + (p.note ? ' • ' + p.note : '')) +
              '</small></span><b>' +
              fmt(p.amount) +
              '</b></div>',
          )
          .join('')
      : '')
  )
}

export function renderChores(flat, me, person, avatar, whenText, filter = 'all') {
  const all = flat.chores || []
  const list = filter === 'all' ? all : all.filter((c) => c.frequency === filter)
  const buildingTag = [flat.building || flat.name, flat.cluster || flat.flatUnit].filter(Boolean).join(' • ')

  return (
    '<div class="cardBlock">' +
    '<div class="cardTop"><span class="cardTitle">' +
    icon('Building2', 16) +
    ' ' +
    escapeHtml(buildingTag) +
    '</span><span class="pill">' +
    flat.people.length +
    ' residents</span></div>' +
    '<small>Organise daily, weekly, and monthly shared-space tasks fairly across your building or flat. Completing a task rotates to the next housemate automatically.</small>' +
    '<div class="pair">' +
    '<button type="button" class="soft" data-do="choreRebalance">' +
    icon('ArrowLeftRight', 15) +
    ' Fair auto-balance</button>' +
    '<button type="button" class="outline" data-do="flat">' +
    icon('UserRoundPlus', 15) +
    ' Invite resident</button>' +
    '</div>' +
    '</div>' +
    '<div class="seg" role="group" aria-label="Filter chore frequency">' +
    [
      ['all', 'All (' + all.length + ')'],
      ['daily', 'Daily'],
      ['weekly', 'Weekly'],
      ['monthly', 'Monthly'],
    ]
      .map(
        ([k, lbl]) =>
          '<button type="button" class="' +
          (filter === k ? 'on' : '') +
          '" data-do="choreFilter" data-val="' +
          k +
          '">' +
          lbl +
          '</button>',
      )
      .join('') +
    '</div>' +
    (list.length
      ? list
          .map((c) => {
            const who = person(c.assignee)
            return (
              '<div class="choreRow">' +
              avatar(c.assignee, 'mini') +
              '<span class="flex"><b>' +
              escapeHtml(c.title) +
              '</b><small>' +
              escapeHtml(
                c.frequency.toUpperCase() +
                  ' • ' +
                  c.zone +
                  ' • ' +
                  who.name.split(' ')[0] +
                  (c.assignee === me ? ' (you)' : '') +
                  ' • ' +
                  whenText(c.due),
              ) +
              (c.streak ? ' • Streak ' + c.streak : '') +
              '</small></span>' +
              '<div class="choreActions">' +
              '<button type="button" class="chipBtn" data-do="choreComplete" data-val="' +
              c.id +
              '" aria-label="Complete ' +
              escapeHtml(c.title) +
              '">' +
              icon('Check', 14) +
              ' Done</button>' +
              '<button type="button" class="ib" data-do="choreSwapPrompt" data-val="' +
              c.id +
              '" aria-label="Swap assignee" title="Swap resident">' +
              icon('ArrowLeftRight', 16) +
              '</button>' +
              '</div></div>'
            )
          })
          .join('')
      : '<p class="muted">No tasks scheduled in this frequency yet.</p>') +
    '<div class="divider"></div>' +
    '<h3>Add a shared task to rotation</h3>' +
    '<form id="choreForm">' +
    '<label>Task name<input name="title" placeholder="e.g. Empty kitchen recycling & general bins" maxlength="72" required /></label>' +
    '<div class="pair">' +
    '<label>Frequency<select name="frequency"><option value="daily">Daily</option><option value="weekly" selected>Weekly</option><option value="monthly">Monthly</option></select></label>' +
    '<label>Shared zone<input name="zone" value="Kitchen / Bathroom" maxlength="40" /></label>' +
    '</div>' +
    '<label>First assignee<select name="assignee">' +
    flat.people
      .map(
        (p) =>
          '<option value="' +
          p.id +
          '" ' +
          (p.id === me ? 'selected' : '') +
          '>' +
          escapeHtml(p.name + (flat.rooms?.[p.id] ? ' (' + flat.rooms[p.id] + ')' : '')) +
          '</option>',
      )
      .join('') +
    '</select></label>' +
    '<label class="toggle"><input type="checkbox" name="postToChat" checked /><span>Announce task in building/flat group chat</span></label>' +
    '<button type="submit" class="primary wide">Add task to rota</button>' +
    '</form>'
  )
}

export function renderVaultAndCompliance(flat, whenText) {
  const comp = flat.compliance || {}
  const meters = flat.meters || []
  const checks = [
    ['gasSafety', 'Annual Gas Safety Certificate (CP12)', 'Required annually where gas appliances are fitted.'],
    ['eicr', 'Electrical Installation Condition Report (EICR)', 'Required every 5 years in England.'],
    ['epc', 'Energy Performance Certificate (EPC E or above)', 'Confirms minimum energy efficiency rating.'],
    ['alarms', 'Working Smoke & Carbon Monoxide Alarms', 'Tested at start of tenancy; never obstruct or tamper.'],
    ['howToRent', 'UK Government “How to Rent” Guide Received', 'Statutory landlord document required at check-in.'],
  ]
  return (
    '<h3>UK Housing Safety & Compliance Checklist</h3>' +
    '<form id="complianceForm">' +
    checks
      .map(
        ([k, title, sub]) =>
          '<label class="toggle"><input type="checkbox" name="' +
          k +
          '" ' +
          (comp[k] ? 'checked' : '') +
          ' /><span><b>' +
          title +
          '</b><small>' +
          sub +
          '</small></span></label>',
      )
      .join('') +
    '<button type="submit" class="primary wide">Save safety compliance</button>' +
    '</form>' +
    '<div class="divider"></div>' +
    '<h3>Electricity, Gas & Water Meter Vault</h3>' +
    '<p class="muted">' +
    (flat.billsIncluded
      ? 'Your contract is marked All-Inclusive Utilities. You can still log optional Fair-Use check readings below.'
      : 'Private tenancy detected: log timestamped Electricity, Gas, and Water meter readings on move-in and move-out to prevent billing disputes.') +
    '</p>' +
    '<form id="meterForm">' +
    '<div class="pair">' +
    '<label>Utility<select name="utility"><option value="electricity">Electricity</option><option value="gas">Gas</option><option value="water">Water Bill Meter</option></select></label>' +
    '<label>Stage<select name="stage"><option value="move_in">Move-in</option><option value="monthly">Monthly check</option><option value="move_out">Move-out</option></select></label>' +
    '</div>' +
    '<label>Meter reading<input name="reading" placeholder="e.g. 48219 kWh or 142 m³" maxlength="32" required /></label>' +
    '<label>Note (optional)<input name="note" placeholder="e.g. Hallway meter cupboard" maxlength="200" /></label>' +
    '<button type="submit" class="soft wide">' +
    icon('Gauge', 16) +
    ' Log SHA-256 timestamped reading</button>' +
    '</form>' +
    (meters.length
      ? '<div style="margin-top:14px">' +
        meters
          .slice(0, 8)
          .map(
            (m) =>
              '<div class="splitline"><span class="flex"><b>' +
              escapeHtml(m.utility.toUpperCase() + ' • ' + m.reading) +
              '</b><small>' +
              escapeHtml(m.stage.replace('_', '-') + ' • ' + m.name + ' • ' + whenText(m.at)) +
              '</small></span><span class="pill">' +
              escapeHtml((m.hash || '').slice(0, 8)) +
              '</span></div>',
          )
          .join('') +
        '</div>'
      : '')
  )
}

export function renderBuildingSettings(flat, me) {
  const tp = flat.tenantProfile || {}
  const rooms = flat.buildingRooms || []
  const meObj = (flat.people || []).find((p) => p.id === me)
  return (
    '<p class="muted">Manage your real tenant profile, landlord &amp; property management details, portal access, billing mode, and building room directory. Every field is editable and saved on-device.</p>' +
    (tp.portalUrl
      ? '<div class="hubCard"><div class="hubCardHead"><div><span class="hubBadge">Active Tenancy Portal</span><h4>' +
        escapeHtml(flat.providerName || 'Property Management') +
        '</h4><p class="hubSub">' +
        escapeHtml(tp.agentAddress || flat.building || '') +
        '</p></div>' +
        '<button type="button" class="primary" data-do="web" data-val="' +
        escapeHtml(tp.portalUrl) +
        '">' +
        icon('ExternalLink', 15) +
        ' Open Portal</button></div></div>'
      : '') +
    '<form id="buildingForm">' +
    '<h3>Tenant &amp; Contract Holder</h3>' +
    '<label>Your full name<input name="tenantName" value="' +
    escapeHtml(tp.tenantName || meObj?.name || '') +
    '" maxlength="64" required /></label>' +
    '<div class="pair">' +
    '<label>Email address<input name="tenantEmail" type="email" value="' +
    escapeHtml(tp.tenantEmail || '') +
    '" placeholder="you@university.ac.uk" maxlength="96" /></label>' +
    '<label>Mobile phone (optional)<input name="tenantPhone" type="tel" value="' +
    escapeHtml(tp.tenantPhone || '') +
    '" placeholder="+44..." maxlength="32" /></label>' +
    '</div>' +
    '<div class="divider"></div><h3>Residence &amp; Billing Mode</h3>' +
    '<label>Residence group name<input name="name" value="' +
    escapeHtml(flat.name || '') +
    '" maxlength="50" required /></label>' +
    '<div class="pair">' +
    '<label>Building address<input name="building" value="' +
    escapeHtml(flat.building || '') +
    '" placeholder="e.g. Burgess House, 93-105 St James’ Blvd, Newcastle" maxlength="80" /></label>' +
    '<label>Room / Flat unit<input name="flatUnit" value="' +
    escapeHtml(flat.flatUnit || '') +
    '" placeholder="e.g. Room BH_124" maxlength="32" /></label>' +
    '</div>' +
    '<div class="pair">' +
    '<label>Floor &amp; Cluster<input name="cluster" value="' +
    escapeHtml(flat.cluster || '') +
    '" placeholder="e.g. Floor 1, Cluster 1 • Premium Studio" maxlength="48" /></label>' +
    '<label>UK Postcode<input name="postcode" value="' +
    escapeHtml(flat.postcode || '') +
    '" placeholder="e.g. NE1 4BW" maxlength="16" /></label>' +
    '</div>' +
    '<label>Your room label<input name="room" value="' +
    escapeHtml(flat.rooms?.[me] || '') +
    '" placeholder="e.g. Room BH_124 • Premium Studio" maxlength="40" /></label>' +
    '<div class="divider"></div><h3>Landlord &amp; Property Management</h3>' +
    '<label>Landlord name<input name="landlordName" value="' +
    escapeHtml(tp.landlordName || '') +
    '" placeholder="Landlord named on AST" maxlength="96" /></label>' +
    '<label>Letting Agent / Management Team<input name="providerName" value="' +
    escapeHtml(flat.providerName || '') +
    '" placeholder="e.g. Student Facility Management Ltd (StudentFM)" maxlength="80" /></label>' +
    '<label>Agent registered address<input name="agentAddress" value="' +
    escapeHtml(tp.agentAddress || '') +
    '" placeholder="e.g. 5-7 Mill Fold, Mill Fold Way, Ripponden, West Yorks HX6 4DJ" maxlength="160" /></label>' +
    '<div class="pair">' +
    '<label>Tenancy Portal URL<input name="portalUrl" type="url" value="' +
    escapeHtml(tp.portalUrl || '') +
    '" placeholder="https://..." maxlength="180" /></label>' +
    '<label>Guarantor / payment basis<input name="guarantorStatus" value="' +
    escapeHtml(tp.guarantorStatus || 'UK-resident guarantor (monthly instalments)') +
    '" maxlength="64" /></label>' +
    '</div>' +
    '<label class="toggle"><input type="checkbox" name="billsIncluded" ' +
    (flat.billsIncluded ? 'checked' : '') +
    ' /><span>All-inclusive rent (electricity, gas, water &amp; internet included — focus on council tax, deposit &amp; maintenance)</span></label>' +
    '<div class="pair">' +
    '<label>Tenancy start<input type="date" name="tenancyStart" value="' +
    escapeHtml(flat.tenancyStart || '') +
    '" /></label>' +
    '<label>Tenancy end<input type="date" name="tenancyEnd" value="' +
    escapeHtml(flat.tenancyEnd || '') +
    '" /></label>' +
    '</div>' +
    '<button type="submit" class="primary wide">Save tenancy &amp; profile details</button>' +
    '</form>' +
    '<div class="divider"></div>' +
    '<div class="hubCard"><h4>Building Room &amp; Cluster Directory (' +
    rooms.length +
    ' units)</h4><p class="hubSub">Track studios and flats in your building (e.g. Burgess House Floors 1–3) for neighbour chats and shared-space coordination, or add units as needed.</p>' +
    (rooms.length
      ? '<div class="hubRows" style="max-height:220px;overflow:auto">' +
        rooms
          .map(
            (rm) =>
              '<div class="hubRowCard">' +
              '<div class="hubRowMeta"><strong>' +
              escapeHtml(rm.code) +
              (flat.flatUnit && flat.flatUnit.includes(rm.code) ? ' (Your Studio)' : '') +
              '</strong><small>' +
              escapeHtml([rm.floor, rm.cluster, rm.type].filter(Boolean).join(' • ')) +
              '</small></div>' +
              '<button type="button" class="iconBtn" data-do="deleteRoom" data-val="' +
              escapeHtml(rm.id || rm.code) +
              '" aria-label="Remove room">' +
              icon('Trash2', 14) +
              '</button></div>',
          )
          .join('') +
        '</div>'
      : '<p class="muted">No rooms listed yet.</p>') +
    '<form id="addRoomForm" style="margin-top:12px">' +
    '<div class="pair">' +
    '<label>Room code<input name="code" placeholder="e.g. BH_128" required maxlength="24" /></label>' +
    '<label>Floor<input name="floor" placeholder="e.g. Floor 1" maxlength="24" /></label>' +
    '</div>' +
    '<div class="pair">' +
    '<label>Cluster<input name="cluster" placeholder="e.g. Cluster 1" maxlength="24" /></label>' +
    '<label>Room type<input name="type" placeholder="e.g. Premium Studio" maxlength="36" /></label>' +
    '</div>' +
    '<button type="submit" class="soft wide">' +
    icon('Plus', 15) +
    ' Add Room / Unit</button>' +
    '</form></div>'
  )
}

export function renderBillScannerAndDocs(flat, me, whenText, scanned = {}, mode = 'bills') {
  const bills = (flat.threads || []).filter((t) => t.kind === 'bill')
  const grandTotal = bills.reduce((acc, b) => acc + (b.total || 0), 0)
  const myOwed = bills
    .flatMap((b) => b.shares || [])
    .filter((s) => s.id === me && s.state === 'owed')
    .reduce((acc, s) => acc + s.amount, 0)
  const docs = flat.documents || []

  return (
    '<div class="seg" role="group" aria-label="Bills and Documents view">' +
    '<button type="button" class="' +
    (mode === 'bills' ? 'on' : '') +
    '" data-do="billScanner" data-val="bills">' +
    icon('ScanLine', 15) +
    ' Scan & Split Bills (' +
    bills.length +
    ')</button>' +
    '<button type="button" class="' +
    (mode === 'docs' ? 'on' : '') +
    '" data-do="billScanner" data-val="docs">' +
    icon('FileText', 15) +
    ' /documents (' +
    docs.length +
    ')</button>' +
    '</div>' +
    (mode === 'bills'
      ? '<div class="cardBlock">' +
        '<div class="cardTop"><span class="billTotal">' +
        fmt(grandTotal) +
        '</span><span class="stageTag bill">' +
        fmt(myOwed) +
        ' your share owed</span></div>' +
        '<small>Combined total across ' +
        bills.length +
        ' active flat bill' +
        (bills.length === 1 ? '' : 's') +
        '. Scan or upload any invoice to attach the original bill copy, calculate exact penny shares, and send automated reminders to flatmates.</small>' +
        '</div>' +
        '<div class="cardBlock">' +
        '<div class="cardTop"><span class="cardTitle">' +
        icon('ScanLine', 16) +
        ' Scan Original Invoice & Auto-Split</span><span class="pill">Original Proof Attached</span></div>' +
        '<div class="pair">' +
        '<button type="button" class="primary" data-do="openDocScanner" data-val="bill">' +
        icon('Camera', 16) +
        ' Live Camera Scan (OCR)</button>' +
        '<button type="button" class="soft" data-do="pickBillScan">' +
        icon('Upload', 16) +
        ' Upload Photo / PDF</button>' +
        '</div>' +
        (scanned.photo
          ? '<img class="preview" alt="Scanned original invoice copy" src="' + scanned.photo + '" />'
          : scanned.fileName
            ? '<div class="note">Invoice loaded: <b>' +
              escapeHtml(scanned.fileName) +
              '</b>' +
              (scanned.sha256 ? ' • SHA-256 ' + escapeHtml(scanned.sha256.slice(0, 10)) : '') +
              '</div>'
            : '') +
        '<form id="billScanForm">' +
        '<div class="pair">' +
        '<label>Bill title / supplier<input name="title" value="' +
        escapeHtml(scanned.title || '') +
        '" placeholder="e.g. Northumbrian Water / Oct Electricity" maxlength="72" required /></label>' +
        '<label>Invoice total (£)<input name="amount" inputmode="decimal" value="' +
        escapeHtml(scanned.amount || '') +
        '" placeholder="e.g. 94.60" required /></label>' +
        '</div>' +
        '<div class="pair">' +
        '<label>Due date<input type="datetime-local" name="due" value="' +
        escapeHtml(scanned.dueLocal || '') +
        '" required /></label>' +
        '<label>Category<select name="category"><option value="Electricity">Electricity</option><option value="Gas">Gas</option><option value="Water">Water Bill</option><option value="Broadband">Broadband / Wi-Fi</option><option value="TV Licence">TV Licence</option><option value="Other">Other Shared Bill</option></select></label>' +
        '</div>' +
        '<label>Invoice reference / billing period<input name="text" value="' +
        escapeHtml(scanned.notes || '') +
        '" placeholder="Original invoice amount and billing period" maxlength="400" /></label>' +
        '<label class="toggle"><input type="checkbox" name="postToChat" checked /><span>Send split card & reminder with original invoice to flat group chat</span></label>' +
        '<button type="submit" class="primary wide">' +
        icon('ReceiptText', 16) +
        ' Calculate Equal Split & Notify Flatmates</button>' +
        '</form>' +
        '</div>' +
        '<h3>All Flat Bills & Totals</h3>' +
        (bills.length
          ? bills
              .map((b) => {
                const mine = b.shares?.find((s) => s.id === me)
                const hasOrig = b.events?.some((ev) => ev.photo)
                return (
                  '<button type="button" class="choreRow" style="width:100%;text-align:left" data-do="open" data-val="' +
                  b.id +
                  '">' +
                  '<span class="miniicon bill">' +
                  icon('ReceiptText', 17) +
                  '</span>' +
                  '<span class="flex"><b>' +
                  escapeHtml(b.title) +
                  ' • ' +
                  fmt(b.total) +
                  '</b><small>' +
                  escapeHtml(
                    (mine ? 'Your share ' + fmt(mine.amount) + ' (' + mine.state + ')' : b.state) +
                      (b.due ? ' • Due ' + whenText(b.due) : '') +
                      (hasOrig ? ' • Original invoice attached' : ''),
                  ) +
                  '</small></span>' +
                  icon('ChevronRight', 16, 'muted') +
                  '</button>'
                )
              })
              .join('')
          : '<p class="muted">No shared bills scanned yet.</p>')
      : '<div class="cardBlock">' +
        '<div class="cardTop"><span class="cardTitle">' +
        icon('FileText', 16) +
        ' /documents Submission Vault</span><span class="pill">SHA-256 Verified</span></div>' +
        '<small>Store and hash submission documents for Newcastle City Council, StudentFM / landlord, deposit scheme ADR, or flatmate invoice records.</small>' +
        '<div class="pair">' +
        '<button type="button" class="primary" data-do="openDocScanner" data-val="doc">' +
        icon('Camera', 16) +
        ' Live Camera Scan (OCR)</button>' +
        '<button type="button" class="soft" data-do="pickDocUpload">' +
        icon('Upload', 16) +
        ' Upload File (Photo, PDF, TXT)</button>' +
        '</div>' +
        '<button type="button" class="outline wide" style="margin:8px 0" data-do="exportDossier">' +
        icon('FileDown', 16) +
        ' Export Complete ADR / Tenancy PDF Dossier</button>' +
        (scanned.docPhoto
          ? '<img class="preview" alt="Uploaded submission document" src="' + scanned.docPhoto + '" />'
          : scanned.docFileName
            ? '<div class="note">Ready to save: <b>' + escapeHtml(scanned.docFileName) + '</b></div>'
            : '') +
        '<form id="docUploadForm">' +
        '<label>Document title<input name="title" value="' +
        escapeHtml(scanned.docTitle || '') +
        '" placeholder="e.g. Council Tax Student Exemption Certificate" maxlength="90" required /></label>' +
        '<div class="pair">' +
        '<label>Category<select name="category"><option value="council_tax">Council Tax Exemption</option><option value="invoice">Original Bill / Invoice</option><option value="contract">Tenancy Contract</option><option value="deposit">Deposit / Inventory</option><option value="id_student">Student Enrolment / ID</option><option value="submission">Other Submission</option></select></label>' +
        '<label>Submission target<input name="target" placeholder="e.g. Newcastle City Council" value="Newcastle City Council" maxlength="64" /></label>' +
        '</div>' +
        '<label>Notes / reference number<input name="notes" placeholder="e.g. Exemption Ref NCL-2026-8841" maxlength="250" /></label>' +
        '<button type="submit" class="primary wide">Save to /documents Vault</button>' +
        '</form>' +
        '</div>' +
        '<h3>Stored Submission Documents (' +
        docs.length +
        ')</h3>' +
        (docs.length
          ? docs
              .map(
                (d) =>
                  '<div class="choreRow">' +
                  '<span class="miniicon council">' +
                  icon('FileCheck2', 17) +
                  '</span>' +
                  '<span class="flex"><b>' +
                  escapeHtml(d.title) +
                  '</b><small>' +
                  escapeHtml(
                    (d.verified === false ? 'ACTION NEEDED • ' : 'VERIFIED • ') +
                      d.category.replace('_', ' ').toUpperCase() +
                      ' • ' +
                      (d.target || 'Vault') +
                      (d.amountPence ? ' • ' + fmt(d.amountPence) : ''),
                  ) +
                  '</small>' +
                  (d.notes ? '<small>' + escapeHtml(d.notes) + '</small>' : '') +
                  (d.photo ? '<img class="preview" style="max-height:110px;margin-top:6px" alt="' + escapeHtml(d.title) + '" src="' + d.photo + '" />' : '') +
                  '</span>' +
                  '<div class="choreActions">' +
                  '<button type="button" class="ib" data-do="docToggleVerified" data-val="' +
                  d.id +
                  '" aria-label="Toggle verified status" title="' +
                  (d.verified === false ? 'Mark verified / received' : 'Mark pending') +
                  '">' +
                  icon(d.verified === false ? 'Square' : 'CheckSquare', 16) +
                  '</button>' +
                  '<button type="button" class="ib" data-do="docEdit" data-val="' +
                  d.id +
                  '" aria-label="Edit or attach file" title="Edit details or attach scan">' +
                  icon('SlidersHorizontal', 15) +
                  '</button>' +
                  '<button type="button" class="ib" data-do="docDelete" data-val="' +
                  d.id +
                  '" aria-label="Delete document">' +
                  icon('Trash2', 16) +
                  '</button>' +
                  '</div></div>',
              )
              .join('')
          : '<p class="muted">No submission documents stored yet.</p>'))
  )
}

export function renderDocumentEditor(doc, pendingPhoto = '') {
  return (
    '<form id="docEditForm">' +
    '<input type="hidden" name="docId" value="' +
    escapeHtml(doc.id) +
    '" />' +
    '<label>Document title<input name="title" value="' +
    escapeHtml(doc.title || '') +
    '" maxlength="90" required /></label>' +
    '<div class="pair">' +
    '<label>Category<select name="category">' +
    [
      ['contract', 'Tenancy Contract'],
      ['council_tax', 'Council Tax Exemption'],
      ['deposit', 'Deposit / Inventory'],
      ['invoice', 'Original Bill / Invoice'],
      ['id_student', 'Student Enrolment / ID'],
      ['evidence', 'Inspection / Evidence'],
      ['submission', 'Statutory / Other Document'],
    ]
      .map(([k, l]) => '<option value="' + k + '" ' + (doc.category === k ? 'selected' : '') + '>' + l + '</option>')
      .join('') +
    '</select></label>' +
    '<label>Recipient / Authority<input name="target" value="' +
    escapeHtml(doc.target || '') +
    '" maxlength="64" /></label>' +
    '</div>' +
    '<label>Notes / Reference / Clause details<textarea name="notes" rows="3" maxlength="300">' +
    escapeHtml(doc.notes || '') +
    '</textarea></label>' +
    '<label class="toggle"><input type="checkbox" name="verified" ' +
    (doc.verified !== false ? 'checked' : '') +
    ' /><span>Received / verified &amp; vaulted</span></label>' +
    (pendingPhoto || doc.photo
      ? '<img class="preview" alt="' + escapeHtml(doc.title) + '" src="' + (pendingPhoto || doc.photo) + '" />'
      : '') +
    '<div class="pair">' +
    '<button type="button" class="soft" data-do="openDocScanner" data-val="doc">' +
    icon('Camera', 15) +
    ' Attach via Live Camera</button>' +
    '<button type="button" class="soft" data-do="pickDocUpload">' +
    icon('Upload', 15) +
    ' Upload File / PDF</button>' +
    '</div>' +
    '<button type="submit" class="primary wide">Save Document Changes</button>' +
    '</form>'
  )
}

export function renderTodoEditor(item) {
  const localDue = item.due
    ? new Date(item.due - new Date(item.due).getTimezoneOffset() * 60000).toISOString().slice(0, 16)
    : ''
  return (
    '<form id="todoEditForm">' +
    '<input type="hidden" name="todoId" value="' +
    escapeHtml(item.id) +
    '" />' +
    '<label>Task title<input name="title" value="' +
    escapeHtml(item.title) +
    '" maxlength="120" required /></label>' +
    '<div class="pair">' +
    '<label>Priority<select name="priority"><option value="normal" ' +
    (item.priority !== 'urgent' ? 'selected' : '') +
    '>Normal</option><option value="urgent" ' +
    (item.priority === 'urgent' ? 'selected' : '') +
    '>Urgent</option></select></label>' +
    '<label>Due date (optional)<input type="datetime-local" name="due" value="' +
    escapeHtml(localDue) +
    '" /></label>' +
    '</div>' +
    '<label>Notes<textarea name="notes" rows="3" maxlength="300">' +
    escapeHtml(item.notes || '') +
    '</textarea></label>' +
    '<label class="toggle"><input type="checkbox" name="done" ' +
    (item.done ? 'checked' : '') +
    ' /><span>Mark task completed</span></label>' +
    '<button type="submit" class="primary wide">Save changes</button>' +
    '<button type="button" class="outline wide" data-do="todoDelete" data-val="' +
    escapeHtml(item.id) +
    '">' +
    icon('Trash2', 16) +
    ' Delete task</button>' +
    '</form>'
  )
}
