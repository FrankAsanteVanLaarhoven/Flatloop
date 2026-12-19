import {
  dueList,
  hubDueList,
  check,
  status,
  fmt,
  verify,
  view,
  act,
  uid,
  hash,
  routes,
  allocate,
  pence,
  flows,
  replyOptions,
  advice,
  draft,
  brief,
  clean,
  emergency,
  classify,
} from '../shared/core.mjs'
import {
  propertyProviders,
  providerEmergencyProfiles,
  triageCatalogue,
  councilById,
  moveInDocs,
} from '../shared/uk_housing.mjs'
import { analyzeContract } from '../shared/contracts.mjs'
import { parseICS, exportICS } from '../shared/calendar.mjs'
import { icon, mark, hudGrid } from './art.js'
import { sample } from './sample.js'
import {
  native,
  escapeHtml,
  openURL,
  shareText,
  hardwareBack,
  onNotice,
  onDeepLink,
  fireInstantAlert,
  schedule,
  photoData,
  describe,
  exportCase,
  nativeAuthenticateFaceID,
  nativeOpenDualCamWalkthrough,
} from './platform.js'
import { exportTenancyDossier } from './dossier.js'
import { initThemeListeners, applyTheme, getThemeState } from './theme.js'
import {
  voiceState,
  setVoiceListener,
  loadKokoroEngine,
  speakText,
  startListening,
  stopListening,
  stopSpeaking,
  stopVoiceAll,
  startWakeWordListener,
  stopWakeWordListener,
  playWakeChime,
  processVoiceTurn,
} from './voice.js'
import {
  mapState,
  mountSpatialMap,
  destroySpatialMap,
  setMapStyleMode,
  flyToSpaceOrbit,
  flyToHomeResidence,
  searchPlaces,
  loadNearbyCategory,
  calculateRoute,
  openStreetViewAt,
  launchNativeStreetView,
  startLiveLocationShare,
  stopLiveLocationShare,
  renderSpatialMapSheet,
  shareMeetupUrl,
  formatDistance,
  formatDuration,
} from './maps3d.js'
import {
  SPECIALIST_BOTS,
  copilotState,
  setCopilotListener,
  stopCopilotRun,
  clearCopilotBanner,
  executeCopilotConversation,
  runMasterAuditSweep,
} from './bots.js'
import {
  renderThemeStudio,
  renderVoiceHud,
  renderEmergencyAndTriage,
  renderEvidenceRecorder,
  renderCalendar,
  renderAccessKeyGuard,
  renderCouncilTax,
  renderDeposit,
  renderContracts,
  renderRent,
  renderChores,
  renderVaultAndCompliance,
  renderBuildingSettings,
  renderBillScannerAndDocs,
  renderDocumentEditor,
  renderTodoEditor,
} from './hub.js'
import {
  loadContacts,
  saveContacts,
  parseVCard,
  pickDeviceContacts,
  createCallManager,
  renderCallsAndContactsModal,
} from './call.js'
import {
  runOnDeviceOcr,
  stopCameraScanner,
  startCameraScanner,
  captureScannerFrame,
  renderLiveDocScanner,
} from './scanner.js'
import {
  initSpatialScene,
  syncSpatialTheme,
  pulseSpatialTransition,
  mountVoiceOrb3D,
  unmountVoiceOrb3D,
  initSpatialTilt,
} from './spatial3d.js'
var select = (t) => document.querySelector(t),
  root = select('#root'),
  dialog = select('dialog'),
  panel = select('#panel'),
  getLocal = (t, e = null) => {
    try {
      return JSON.parse(localStorage.getItem('fl.' + t)) ?? e
    } catch {
      return e
    }
  }
function setLocal(t, e) {
  try {
    localStorage.setItem('fl.' + t, JSON.stringify(e))
    return true
  } catch {
    return false
  }
}
var isFile = location.protocol === 'file:',
  isMobile = () => matchMedia('(max-width:760px)').matches,
  server = BUILD_SERVER || (native ? getLocal('server', '') : isFile ? '' : location.origin),
  token = '',
  flat = null,
  me = '',
  demo = false,
  account = null,
  config = {},
  homes = [],
  deliveries = [],
  contact = {},
  tab = 'Chats',
  filterName = 'All',
  query = '',
  current = '',
  mobileOpen = false,
  quote = null,
  proposal = {},
  caption = '',
  busy = false,
  online = true,
  chatQuery = '',
  staged = '',
  previousFocus = null,
  localAlerts = false,
  refreshId = 0,
  toastTimer,
  alertSignature = '',
  pending = false,
  drafts = {},
  activeSheet = '',
  choreFilter = 'all',
  contractReadIdx = -1,
  contractReading = false,
  accessUnlocked = false,
  callsModalTab = 'call'

function openCallsModal() {
  const st = callMgr.getState()
  const title = st.active && !st.minimized
    ? (st.mode === 'walkthrough' ? 'Live Property Walkthrough (PiP)' : st.mode === 'audio' ? 'Wi-Fi Voice Call' : 'Wi-Fi Video Call')
    : callsModalTab === 'contacts'
      ? 'Linked Phone Contacts'
      : 'Wi-Fi Calls & Live Walkthrough'
  modal(title, renderCallsAndContactsModal(flat, me, loadContacts(flat), st, callsModalTab), 'calls')
  callMgr.bindVideos()
}

const callMgr = createCallManager({
  getServer: () => server,
  getToken: () => token,
  getActor: () => me,
  getFlat: () => flat,
  getIceServers: () => config?.iceServers || [{ urls: 'stun:stun.l.google.com:19302' }],
  onToast: (msg) => toast(msg),
  onUpdate: () => {
    if (activeSheet === 'calls' && dialog.open) openCallsModal()
  },
  onIncoming: (data) => {
    toast('Incoming Wi-Fi ' + (data?.mode || 'call') + ' from ' + (data?.callerName || 'Resident'))
  },
  onEvidenceSnapshot: async ({ sha256, dataUrl, peerName, mode }) => {
    if (!flat) return
    await command({
      op: 'document',
      action: 'add',
      title: `Live ${mode === 'walkthrough' ? 'Property Walkthrough' : 'Call'} Snapshot (${peerName})`,
      category: 'evidence',
      target: flat.emergencyDesk?.name || 'Property Management',
      fileName: `Flatloop-LiveSnap-${new Date().toISOString().slice(0, 10)}.jpg`,
      sha256,
      notes: 'Captured live during encrypted Wi-Fi walkthrough call.',
      photo: dataUrl || '',
    })
    toast('Live snapshot vaulted to /documents • SHA-256 ' + sha256.slice(0, 10))
  },
})
  recStream = null,
  mediaRecorder = null,
  recTimer = null,
  recState = { active: false, sec: 0, lastHash: '', lastType: 'video', lastSec: 0 },
  billScanState = {},
  billModalMode = 'bills',
  hour = 3600000,
  kinds = ['repair', 'bill', 'dispute'],
  labels = {
    group: 'Flat chat',
    dm: 'Direct message',
    repair: 'Repair',
    bill: 'Bill',
    dispute: 'Dispute',
  },
  icons = {
    group: 'House',
    dm: 'UserRound',
    repair: 'Wrench',
    bill: 'ReceiptText',
    dispute: 'ShieldCheck',
  },
  titles = {
    repair: 'Report a repair',
    bill: 'Split a bill',
    dispute: 'Start a dispute',
  },
  people = () => flat?.people || [],
  person = (t) =>
    people().find((e) => e.id === t) || {
      name: 'Former member',
      id: t,
    },
  tBy = (t) => flat?.threads.find((e) => e.id === t),
  active = () => tBy(current),
  group = () => flat?.threads.find((t) => t.kind === 'group' && !t.archived),
  last = (t) => t.events.at(-1),
  unread = (t) => Math.max(0, t.events.length - (t.seen[me] || 0)),
  tasks = () => (flat ? dueList(flat, me) : []),
  initials = (t) =>
    t
      .split(/\s+/)
      .map((e) => e[0])
      .slice(0, 2)
      .join('')
      .toUpperCase(),
  timeText = (t) =>
    new Date(t).toLocaleTimeString('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
    }),
  dateText = (t) => {
    let e = new Date(t),
      a = new Date()
    return e.toDateString() === a.toDateString()
      ? 'Today'
      : (a.setDate(a.getDate() - 1),
        e.toDateString() === a.toDateString()
          ? 'Yesterday'
          : (a.setDate(a.getDate() + 2),
            e.toDateString() === a.toDateString()
              ? 'Tomorrow'
              : e.toLocaleDateString('en-GB', {
                  day: 'numeric',
                  month: 'short',
                  ...(e.getFullYear() !== a.getFullYear()
                    ? {
                        year: 'numeric',
                      }
                    : {}),
                })))
  },
  whenText = (t) => (t ? dateText(t) + ', ' + timeText(t) : 'Complete'),
  localTime = (t) => new Date(t - new Date(t).getTimezoneOffset() * 60000).toISOString().slice(0, 16),
  titleFor = (t) => (t.kind === 'dm' ? person(t.members.find((e) => e !== me)).name : t.title),
  ticks = (t, e) =>
    e.actor === me
      ? icon(t.members.some((a) => a !== me && t.seen[a] >= e.seq) ? 'CheckCheck' : 'Check', 15, 'checks')
      : '',
  avatar = (t, e = '') =>
    '<span class="avatar person p' +
    (Math.max(
      0,
      people().findIndex((a) => a.id === t),
    ) %
      5) +
    ' ' +
    e +
    '">' +
    escapeHtml(initials(person(t).name)) +
    '</span>',
  iconBadge = (t, e = '') =>
    '<span class="avatar ' + t + ' ' + e + '">' + icon(icons[t], e === 'mini' ? 18 : 23) + '</span>',
  threadAvatar = (t, e = '') =>
    t.kind === 'dm'
      ? avatar(
          t.members.find((a) => a !== me),
          e,
        )
      : iconBadge(t.kind, e),
  button = (t, e, a = '', r = '', o = '') =>
    '<button type="button" class="' +
    a +
    '" data-do="' +
    t +
    '" data-val="' +
    escapeHtml(o) +
    '">' +
    (r ? icon(r) : '') +
    e +
    '</button>',
  iconButton = (t, e, a, r = '', o = '') =>
    '<button type="button" aria-label="' +
    escapeHtml(e) +
    '" title="' +
    escapeHtml(e) +
    '" class="ib ' +
    o +
    '" data-do="' +
    t +
    '" data-val="' +
    escapeHtml(r) +
    '">' +
    icon(a, 21) +
    '</button>',
  row = (t, e, a, r = '', o = '', s = '') =>
    button(
      t,
      '<span class="miniicon ' +
        s +
        '">' +
        icon(e, 19) +
        '</span><span class="flex"><b>' +
        escapeHtml(a) +
        '</b>' +
        (r ? '<small>' + escapeHtml(r) + '</small>' : '') +
        '</span>' +
        icon('ChevronRight', 17, 'muted'),
      'row',
      '',
      o,
    ),
  note = (t) => '<div class="note">' + t + '</div>',
  submitButton = (t) => '<button class="primary wide" type="submit">' + escapeHtml(t) + '</button>',
  input = (t, e, a = '', r = '', o = 'text') =>
    '<label>' +
    t +
    '<input type="' +
    o +
    '" name="' +
    e +
    '" value="' +
    escapeHtml(a) +
    '" ' +
    r +
    '></label>',
  textarea = (t, e, a = '', r = 1200, o = true) =>
    '<label>' +
    t +
    '<textarea name="' +
    e +
    '" ' +
    (o ? 'required' : '') +
    ' maxlength="' +
    r +
    '" rows="3">' +
    escapeHtml(a) +
    '</textarea></label>',
  dropdown = (t, e, a, r) =>
    '<label>' +
    t +
    '<select name="' +
    e +
    '">' +
    a
      .map(
        ([o, s]) =>
          '<option value="' +
          escapeHtml(o) +
          '" ' +
          (o === r ? 'selected' : '') +
          '>' +
          escapeHtml(s) +
          '</option>',
      )
      .join('') +
    '</select></label>',
  toggle = (t, e, a = false, r = false) =>
    '<label class="toggle"><input name="' +
    e +
    '" type="checkbox" ' +
    (a ? 'checked' : '') +
    (r ? ' disabled' : '') +
    '><span>' +
    t +
    '</span></label>',
  dueAt = (t = 24) =>
    input(
      'Next check • your local time',
      'due',
      localTime(Date.now() + t * hour),
      'required',
      'datetime-local',
    ),
  form = (t, e) => '<form id="' + t + '">' + e + '</form>',
  muted = (t) => '<p class="muted">' + t + '</p>',
  caution =
    '<div class="warning">' +
    icon('TriangleAlert', 18) +
    '<span>Immediate danger in the UK? Call <a href="tel:999">999</a>. For a suspected gas leak in Great Britain call <a href="tel:0800111999">0800 111 999</a> from a safe place. Don’t wait for a chat reply.</span></div>',
  demoTag = () => (demo && !PERSONAL_BUILD ? button('demo', 'Switch', 'demo') : ''),
  brand = () => '<div class="brand">' + mark + 'Flatloop</div>'
function toast(t) {
  ;(dialog.open ? dialog : document.body).appendChild(select('#toast'))
  clearTimeout(toastTimer)
  select('#toast').textContent = t
  select('#toast').hidden = false
  toastTimer = setTimeout(() => (select('#toast').hidden = true), 3400)
}
function fail(t) {
  if (t.name === 'AbortError') return
  let e = t.message || 'Unable to finish this request.'
  dialog.open
    ? ((select('#error').textContent = e),
      (select('#error').hidden = false),
      select('#error').scrollIntoView({
        block: 'nearest',
      }))
    : toast(e)
}
function modal(t, e, sheetKey = '') {
  const wasOpen = dialog.open
  activeSheet = sheetKey
  wasOpen || (previousFocus = document.activeElement)
  panel.innerHTML =
    '<header><h2 id="dialogTitle">' +
    escapeHtml(t) +
    '</h2>' +
    iconButton('close', 'Close', 'X') +
    '</header><div class="inside">' +
    e +
    '<div id="error" class="warning" role="alert" hidden></div></div>'
  wasOpen || dialog.showModal()
  dialog.scrollTop = 0
  if (select('#copilotHudBar') && !select('#copilotHudBar').hidden) {
    dialog.prepend(select('#copilotHudBar'))
  }
  pulseSpatialTransition(wasOpen ? 0.5 : 0.95)
  if (sheetKey !== 'maps') destroySpatialMap()
  if (sheetKey === 'voice') {
    mountVoiceOrb3D(select('.arcReactor'), () => voiceState.status, () => getThemeState().accent)
  } else {
    unmountVoiceOrb3D()
  }
}
function stopMediaRec() {
  clearInterval(recTimer)
  recTimer = null
  if (mediaRecorder && mediaRecorder.state !== 'inactive') {
    try {
      mediaRecorder.stop()
    } catch {}
  }
  if (recStream) {
    recStream.getTracks().forEach((tr) => tr.stop())
    recStream = null
  }
  recState.active = false
}
function stopContractRead() {
  contractReading = false
  contractReadIdx = -1
  stopSpeaking()
}
function closeModal() {
  if (activeSheet === 'voice') {
    stopVoiceAll()
    unmountVoiceOrb3D()
  }
  if (activeSheet === 'contracts') stopContractRead()
  if (activeSheet === 'evidence') stopMediaRec()
  if (activeSheet === 'docScanner') stopCameraScanner()
  if (activeSheet === 'maps') destroySpatialMap()
  if (activeSheet === 'calls' && callMgr.getState().active) {
    callMgr.setMinimized(true)
  }
  activeSheet = ''
  dialog.open && dialog.close()
  select('#toast') && document.body.appendChild(select('#toast'))
  select('#copilotHudBar') && document.body.appendChild(select('#copilotHudBar'))
  panel.innerHTML = ''
  previousFocus?.focus?.({
    preventScroll: true,
  })
}
function checkServer(t) {
  let e = new URL(t.trim())
  check(
    e.protocol === 'https:' && !e.username && !e.password && e.pathname === '/' && !e.search && !e.hash,
    'Enter an HTTPS origin with no path.',
  )
  return e.origin
}
async function api(path, body, authenticated = true) {
  check(server, 'Connect a service first.')
  let response = await fetch(server + '/api/' + path, {
      method: body ? 'POST' : 'GET',
      headers: {
        ...(body
          ? {
              'Content-Type': 'application/json',
            }
          : {}),
        ...(token && authenticated
          ? {
              Authorization: 'Bearer ' + token,
            }
          : {}),
      },
      body: body ? JSON.stringify(body) : void 0,
      signal: AbortSignal.timeout(22000),
      credentials: 'omit',
      redirect: 'error',
      cache: 'no-store',
    }),
    result = await response.json().catch(() => ({
      error: 'The service did not return data.',
    }))
  if (response.status === 401 && authenticated && token)
    throw (logout(false), Error('Session expired. Please sign in.'))
  if (!response.ok || result.error) throw Error(result.error || 'Could not complete request.')
  return result
}
function saveDemo(t) {
  if (!setLocal('sample', t))
    throw Error('Local storage is full or unavailable. Remove large sample photos or reset the demo.')
}
function loadDemo(t = false) {
  if (
    (Object.keys(drafts).forEach((a) => delete drafts[a]),
    (caption = ''),
    (staged = ''),
    (proposal = {}),
    t && window.fullSample)
  )
    for (let a of window.fullSample.people) setLocal('contact.' + window.fullSample.id + '.' + a.id, {})
  let e = t ? sample() : getLocal('sample') || sample()
  demo = true
  token = ''
  account = null
  localAlerts = getLocal('alerts.demo', false)
  t && setLocal('sample', e)
  me = e.me
  flat = view(e.h, me)
  window.fullSample = e.h
  initFlat()
}
function initFlat() {
  refreshId++
  tab = 'Chats'
  filterName = 'All'
  query = chatQuery = ''
  quote = null
  mobileOpen = false
  current = group()?.id || ''
  contact = getLocal('contact.' + flat?.id + '.' + me, {})
  online = true
  closeModal()
  render()
  syncAlerts()
  markOpen()
}
async function connect(t) {
  let e = await api('me')
  account = e.user
  me = account.id
  homes = e.homes
  deliveries = e.deliveries
  localAlerts = getLocal('alerts.' + me, false)
  let a = homes.find((r) => r.id === t)?.id || homes[0]?.id
  flat = a ? await api('homes/' + a) : null
  if (!demo && token) callMgr.connectSignaling()
  flat ? initFlat() : (closeModal(), (current = ''), onboard())
}
async function sync() {
  if (demo || !token || !flat || busy || document.hidden) return
  let t = refreshId,
    e = flat.id
  try {
    let a = await api('homes/' + e + '?rev=' + flat.rev)
    if (t !== refreshId || busy || demo) return
    let r = !a.same
    r &&
      ((flat = a), refreshId++, active() || ((current = group().id), (mobileOpen = false), (quote = null)))
    ;(r || !online) && ((online = true), render(), syncAlerts(), markOpen())
  } catch (a) {
    if (t !== refreshId) return
    if (a.message.includes('No access')) {
      await connect()
      return
    }
    online && flat && ((online = false), render())
  }
}
async function command(request, openAfter = false) {
  let result
  if (demo) {
    let r = structuredClone(window.fullSample)
    result = act(r, me, request)
    saveDemo({
      h: r,
      me: me,
    })
    window.fullSample = r
    flat = view(r, me)
  } else {
    let r = 'homes/' + flat.id,
      o = flat.id,
      s = uid()
    try {
      result = (
        await api(r + '/action', {
          command: request,
          key: s,
        })
      ).id
    } catch (n) {
      if (!(n instanceof TypeError || n.name === 'TimeoutError')) throw n
      result = (
        await api(r + '/action', {
          command: request,
          key: s,
        })
      ).id
    }
    if (request.op === 'remove' && request.person === me) {
      await connect()
      return
    }
    try {
      flat = await api(r)
    } catch {
      throw Error('Saved on the server. Refresh this flat before doing anything else.')
    }
    if (o !== flat.id) return
  }
  refreshId++
  active() || ((current = group()?.id), (mobileOpen = false))
  openAfter &&
    ((current = result),
    (mobileOpen = true),
    (tab = 'Chats'),
    (quote = null),
    (chatQuery = ''),
    (filterName = 'All'),
    (query = ''))
  request.op !== 'seen'
    ? ((pending = openAfter || ['message', 'reference', 'advance', 'share'].includes(request.op)),
      render(),
      syncAlerts())
    : refreshList()
  return result
}
function markOpen() {
  let t = active()
  !t ||
    chatQuery ||
    (!mobileOpen && isMobile()) ||
    document.hidden ||
    !unread(t) ||
    dialog.open ||
    setTimeout(() => {
      !busy &&
        active() === t &&
        unread(t) &&
        (!isMobile() || mobileOpen) &&
        !document.hidden &&
        !dialog.open &&
        command({
          op: 'seen',
          id: t.id,
          seq: t.events.length,
        }).catch(() => {})
    }, 260)
}
async function logout(t = true) {
  callMgr.disconnectSignaling()
  if (callMgr.getState().active) callMgr.endCall(true)
  token && t && api('logout', {}).catch(() => {})
  refreshId++
  token = ''
  demo = false
  me = ''
  account = null
  flat = null
  current = ''
  delete window.fullSample
  contact = {}
  caption = ''
  staged = ''
  quote = null
  proposal = {}
  homes = []
  deliveries = []
  alertSignature = ''
  Object.keys(drafts).forEach((a) => delete drafts[a])
  closeModal()
  schedule(null, '', false).catch(() => {})
  landing()
}
function syncAlerts() {
  if (!flat) return
  const detailed = !!getLocal('alerts.detailed', false)
  let t = flat.id + me + localAlerts + detailed + JSON.stringify(tasks().map((e) => [e.id, e.due]))
  t !== alertSignature &&
    ((alertSignature = t), schedule(flat, me, localAlerts, false, detailed).catch((e) => toast(e.message)))
}
function landing() {
  select('#instantTalkFab') && (select('#instantTalkFab').hidden = true)
  document.title = 'Sign in • Flatloop Student Housing'
  let t = !!server && config.connected
  root.className = 'welcome'
  root.innerHTML =
    '<div class="welcomeBox">' +
    '<div class="heading">' +
    brand() +
    iconButton('theme', 'Theme and colour studio', 'Palette') +
    '</div>' +
    '<div class="hero welcomeHero">' +
    hudGrid +
    '<span class="hudBadge"><span class="hudDot"></span>STUDENT RESIDENCE PLATFORM</span>' +
    '<h1>One command hub.<br>Your whole flat.</h1></div><h2>Sign in</h2>' +
    (t
      ? (config.dev
          ? note('Local test service. Find the code in the server terminal. Use fictitious contacts only.')
          : '') +
        (config.dev || config.email || config.sms
          ? form(
              'login',
              input('Your name', 'name', '', 'required maxlength="40" autocomplete="name"') +
                input(
                  'Email or mobile number',
                  'addr',
                  '',
                  'required autocomplete="username" maxlength="200"',
                ) +
                submitButton('Send sign-in code'),
            )
          : '') +
        (config.oidc ? button('sso', 'University sign-in', 'outline wide', 'GraduationCap') : '') +
        (!config.dev && !config.oidc && !config.email && !config.sms
          ? note('This service needs an email, SMS or campus sign-in provider.')
          : '')
      : muted('Connect your university or pilot service to sign in.')) +
    (native || isFile
      ? button('server', server ? 'Change service' : 'Connect service', 'outline wide', 'Settings2')
      : '') +
    button('sample', 'Open Residence Workspace', 'soft wide', 'House') +
    muted('Local records stay private on this device.') +
    '</div>'
}
function onboard() {
  root.className = 'welcome'
  root.innerHTML =
    '<div class="welcomeBox">' +
    brand() +
    '<h1>Your flat</h1>' +
    homeForms() +
    row('archive', 'FileDown', 'My move-out records') +
    button('logout', 'Sign out', 'soft wide', 'LogOut') +
    '</div>'
}
var homeForms = () =>
  form(
    'home',
    input(
      'Create a flat',
      'name',
      '',
      'maxlength="50" required placeholder="A nickname, e.g. Willow House"',
    ) + submitButton('Create flat'),
  ) +
  form(
    'join',
    input('Or join with a one-use code', 'invite', '', 'maxlength="80" required') +
      submitButton('Join flat'),
  )
function banner() {
  let t = flat.threads.filter((a) => a.kind === 'repair' && a.state !== 'confirmed').length,
    e = flat.threads
      .flatMap((a) => a.shares || [])
      .filter((a) => a.id === me && a.state === 'owed')
      .reduce((a, r) => a + r.amount, 0),
    loc = [flat.flatUnit, flat.postcode].filter(Boolean).join(' • '),
    modeTag = flat.billsIncluded ? 'ALL-INCLUSIVE' : 'SEPARATE BILLS'
  return button(
    'flat',
    hudGrid +
      '<span class="hudBadge"><span class="hudDot"></span>' +
      modeTag +
      (loc ? ' · ' + escapeHtml(loc) : '') +
      '</span>' +
      '<span class="hname">' +
      escapeHtml(flat.name) +
      icon('ChevronDown', 15) +
      '</span><span class="sub">' +
      people().length +
      ' member' +
      (people().length === 1 ? '' : 's') +
      (flat.building ? ' • ' + escapeHtml(flat.building) : '') +
      '</span><span class="totals">' +
      t +
      ' open repair' +
      (t === 1 ? '' : 's') +
      (flat.billsIncluded ? ' <i></i> Bills included' : ' <i></i> ' + fmt(e) + ' to pay') +
      '</span>',
    'hero',
  )
}
function telemetryTiles() {
  const ct = flat.councilTax
  const missingDocs = ct ? moveInDocs.filter((d) => d.critical && !ct.docs?.[d.id]).length : moveInDocs.filter((d) => d.critical).length
  const rentDays = flat.rent?.nextDue ? Math.max(0, Math.ceil((flat.rent.nextDue - Date.now()) / 86400000)) : null
  const nextCal = (flat.calendar || []).find((c) => c.start >= Date.now())
  const flags = flat.contracts?.[0]?.flagCount || 0
  return (
    '<div class="metricGrid">' +
    button(
      'emergency',
      '<span class="metricTop"><span>Emergency</span>' +
        icon('Siren', 14) +
        '</span><span class="metricVal">1-Click</span><span class="metricSub">Lockout • 999 • Triage</span>',
      'metricCard',
    ) +
    button(
      'rent',
      '<span class="metricTop"><span>Next Rent</span>' +
        icon('Banknote', 14) +
        '</span><span class="metricVal">' +
        (flat.rent ? fmt(flat.rent.amount) : 'Set up') +
        '</span><span class="metricSub">' +
        (rentDays !== null ? 'Due in ' + rentDays + 'd' : 'Monthly / Termly') +
        '</span>',
      'metricCard',
    ) +
    button(
      'councilTax',
      '<span class="metricTop"><span>Council Tax</span>' +
        icon('Landmark', 14) +
        '</span><span class="metricVal">' +
        (ct?.status === 'exempt_confirmed' ? 'Exempt' : missingDocs ? missingDocs + ' Missing' : 'Ready') +
        '</span><span class="metricSub">' +
        escapeHtml(ct ? ct.councilName.replace(' City Council', '') : 'Class N Filing') +
        '</span>',
      'metricCard',
    ) +
    button(
      'contracts',
      '<span class="metricTop"><span>Contract Audit</span>' +
        icon('FileCheck2', 14) +
        '</span><span class="metricVal">' +
        (flat.contracts?.length ? (flags ? flags + ' Flag' + (flags === 1 ? '' : 's') : 'Clear') : 'Import') +
        '</span><span class="metricSub">' +
        (nextCal ? 'Score ' + (flat.contracts?.[0]?.score || 100) + '/100' : 'Plain-English Guide') +
        '</span>',
      'metricCard',
    ) +
    '</div>'
  )
}
var tabs = [
  ['Chats', 'MessagesSquare', 'Chats'],
  ['To do', 'ListChecks', 'To do'],
  ['Skills', 'LayoutGrid', 'Hub'],
  ['Profile', 'UserRound', 'Profile'],
]
function nav() {
  const anyDue =
    tasks().some((a) => a.due <= Date.now()) ||
    (flat ? hubDueList(flat, me).some((a) => a.due <= Date.now()) : false)
  return (
    '<nav aria-label="Main navigation">' +
    tabs
      .map(([t, e, lbl]) =>
        button(
          'tab',
          icon(e, 21) + '<span>' + lbl + '</span>' + (t === 'To do' && anyDue ? '<i></i>' : ''),
          t === tab ? 'on' : '',
          '',
          t,
        ),
      )
      .join('') +
    '</nav>'
  )
}
function refreshList() {
  tab === 'Chats' && select('#list') && (select('#list').innerHTML = chatList())
}
function topBar() {
  const voiceLive = ['listening', 'speaking', 'thinking'].includes(voiceState.status)
  return (
    '<header class="brandbar">' +
    brand() +
    demoTag() +
    '<span class="grow"></span>' +
    '<button type="button" aria-label="Active voice assistant" title="Loop Voice (Kokoro Neural)" class="voiceBtn ' +
    (voiceLive ? 'live' : '') +
    '" data-do="voice">' +
    icon('AudioLines', 19) +
    '</button>' +
    iconButton('theme', 'Theme and colour picker', 'Palette') +
    iconButton('alerts', 'Follow-ups and alerts', 'Bell') +
    button('profile', avatar(me, 'mini'), 'self') +
    '</header>' +
    '<div class="sidebody">' +
    (tab === 'Chats'
      ? '<div class="mobile">' +
        banner() +
        telemetryTiles() +
        '</div><div class="heading"><h1>Chats</h1>' +
        iconButton('new', 'New conversation', 'Plus', '', 'add') +
        '</div><div class="finder">' +
        icon('Search', 18) +
        '<input type="search" aria-label="Search chats" id="find" placeholder="Search chats and updates" value="' +
        escapeHtml(query) +
        '"></div><div class="chips">' +
        ['All', 'Unread', 'Repairs', 'Bills', 'Disputes']
          .map((e) => button('filter', e, e === filterName ? 'chosen' : '', '', e))
          .join('') +
        '</div><div id="list">' +
        chatList() +
        '</div>'
      : '<div class="section"><h1>' +
        (tab === 'Skills' ? 'Housing Hub' : tab) +
        '</h1>' +
        (tab === 'To do' ? toDo() : tab === 'Skills' ? skills() : profile()) +
        '</div>') +
    '</div>' +
    nav()
  )
}
function chatList() {
  let t = flat.threads
      .filter(
        (a) =>
          filterName === 'All' ||
          (filterName === 'Unread' ? unread(a) > 0 : filterName.toLowerCase() === a.kind + 's'),
      )
      .filter(
        (a) =>
          !query ||
          [titleFor(a), status[a.state], ...a.events.map((r) => describe(r))]
            .join(' ')
            .toLowerCase()
            .includes(query.toLowerCase()),
      ),
    e = group()
  t.sort((a, r) => (a === e ? -1 : r === e ? 1 : (last(r)?.at || 0) - (last(a)?.at || 0)))
  return (
    t
      .map((a) => {
        let r = last(a),
          o = r ? (dateText(r.at) === 'Today' ? timeText(r.at) : dateText(r.at)) : '',
          s = unread(a),
          n = r
            ? (a.kind === 'group' ? escapeHtml(r.actor === me ? 'You' : r.name.split(' ')[0]) + ': ' : '') +
              escapeHtml(describe(r))
            : 'Start a conversation'
        return button(
          'open',
          threadAvatar(a) +
            '<span class="flex"><span class="listline"><b>' +
            escapeHtml(titleFor(a)) +
            '</b><time>' +
            o +
            '</time></span><span class="listline bottom"><span class="snippet">' +
            (r ? ticks(a, r) : '') +
            n +
            '</span>' +
            (s ? '<em>' + s + '</em>' : a === e ? icon('Pin', 13) : '') +
            '</span>' +
            (a.state
              ? '<span class="miniStatus ' + a.kind + '">' + escapeHtml(status[a.state]) + '</span>'
              : a.archived
                ? '<small>Archived</small>'
                : '') +
            '</span>',
          'chatrow ' + (current === a.id ? 'selected ' : '') + (s ? 'new' : ''),
          '',
          a.id,
        )
      })
      .join('') ||
    '<div class="empty">' +
      icon('Search', 24) +
      '<b>No matching chats</b>' +
      muted('Try a different filter or start a new chat.') +
      button('new', 'New chat', 'soft', 'Plus') +
      '</div>'
  )
}
function toDo() {
  const todos = flat?.todos || []
  const openCount = todos.filter((x) => !x.done).length
  return (
    muted('Create, edit, complete, or delete tasks by hand or voice, alongside your automated residence check-ins.') +
    '<div class="cardBlock" style="margin-bottom:14px">' +
    '<div class="cardTop"><span class="cardTitle">' +
    icon('ListChecks', 16) +
    ' My Tasks (' +
    openCount +
    ' open)</span>' +
    '<button type="button" class="chipBtn subtle" data-do="todoDictate">' +
    icon('Mic', 14) +
    ' Add by Voice</button></div>' +
    '<form id="todoCreateForm">' +
    '<input name="title" placeholder="Add a new to-do task…" maxlength="120" required style="padding:10px 12px;border-radius:12px;border:1px solid var(--stroke-strong);background:var(--surface)" />' +
    '<div class="pair">' +
    '<select name="priority" aria-label="Task priority" style="padding:9px 11px;border-radius:12px;border:1px solid var(--stroke-strong);background:var(--surface)"><option value="normal">Normal</option><option value="urgent">Urgent</option></select>' +
    '<input type="datetime-local" name="due" aria-label="Optional due date" style="padding:9px 11px;border-radius:12px;border:1px solid var(--stroke-strong);background:var(--surface)" />' +
    '</div>' +
    '<button type="submit" class="primary wide">' +
    icon('Plus', 16) +
    ' Add to-do</button>' +
    '</form>' +
    '</div>' +
    (todos.length
      ? todos
          .map(
            (td) =>
              '<div class="choreRow">' +
              '<button type="button" class="ib" data-do="todoToggle" data-val="' +
              td.id +
              '" aria-label="' +
              (td.done ? 'Mark incomplete ' : 'Complete ') +
              escapeHtml(td.title) +
              '">' +
              icon(td.done ? 'CheckSquare' : 'Square', 20) +
              '</button>' +
              '<span class="flex" style="' +
              (td.done ? 'opacity:0.55;text-decoration:line-through' : '') +
              '"><b>' +
              escapeHtml(td.title) +
              '</b><small>' +
              escapeHtml(
                (td.priority === 'urgent' ? 'URGENT • ' : '') +
                  (td.due ? whenText(td.due) : 'No due date') +
                  (td.notes ? ' • ' + td.notes : ''),
              ) +
              '</small></span>' +
              '<div class="choreActions">' +
              '<button type="button" class="ib" data-do="todoEdit" data-val="' +
              td.id +
              '" aria-label="Edit ' +
              escapeHtml(td.title) +
              '" title="Edit task">' +
              icon('SlidersHorizontal', 16) +
              '</button>' +
              '<button type="button" class="ib" data-do="todoDelete" data-val="' +
              td.id +
              '" aria-label="Delete ' +
              escapeHtml(td.title) +
              '" title="Delete task">' +
              icon('Trash2', 16) +
              '</button>' +
              '</div></div>',
          )
          .join('')
      : '<p class="muted" style="margin-bottom:12px">No custom tasks yet. Add one above or dictate by voice.</p>') +
    '<div class="divider"></div>' +
    '<h3>Automated Residence Check-Ins</h3>' +
    upcoming(999) +
    row('notifications', 'BellRing', 'Manage reminders', 'Device and connected channels') +
    row('refresh', 'RefreshCw', 'Check for updates')
  )
}
function upcoming(t) {
  const caseRows = tasks()
    .slice(0, t)
    .map((e) =>
      row(
        'open',
        icons[e.kind],
        titleFor(e),
        (e.due < Date.now() ? 'Overdue • ' : '') + whenText(e.due),
        e.id,
        e.kind,
      ),
    )
  const hubItems = flat
    ? hubDueList(flat, me)
        .slice(0, Math.max(0, t - caseRows.length + 4))
        .map((h) => {
          const actionMap = { chore: 'chores', rent: 'rent', council: 'councilTax', deposit: 'deposit', calendar: 'calendar' }
          const iconMap = { chore: 'Repeat', rent: 'Banknote', council: 'Landmark', deposit: 'ShieldCheck', calendar: 'Calendar' }
          return row(
            actionMap[h.kind] || 'alerts',
            iconMap[h.kind] || 'CalendarClock',
            h.title,
            (h.due < Date.now() ? 'Overdue • ' : '') + whenText(h.due) + ' • ' + h.subtitle,
            '',
            h.kind,
          )
        })
    : []
  return [...caseRows, ...hubItems].slice(0, t).join('') || muted('You’re all caught up.')
}
var skillRows = () =>
  kinds
    .map((t, e) =>
      row(
        'create',
        icons[t],
        titles[t],
        [
          'Track visits and check the fix',
          'Assign shares and track receipts',
          'Keep a private case record',
        ][e],
        t,
        t,
      ),
    )
    .join('')
function hubRows() {
  const ct = flat.councilTax
  const missingDocs = ct ? moveInDocs.filter((d) => d.critical && !ct.docs?.[d.id]).length : 0
  return (
    row(
      'emergency',
      'Siren',
      'Emergency, lockout & 1-click triage',
      'Call 999, lockout desk & urgent faults (hot water, heating, leaks)',
      '',
      'dispute',
    ) +
    row(
      'voice',
      'ShieldCheck',
      'MasterBot & 6 autonomous bots',
      'Supervised voice copilot • verifies every bot before notifying you',
      'voice',
      'contract',
    ) +
    row(
      'openCallsHub',
      'Video',
      'Wi-Fi calls, live PiP & phone contacts',
      'Call flatmates or contacts over Wi-Fi (no phone number needed) with PiP walkthrough',
      'call',
      'contract',
    ) +
    row(
      'openMapsHub',
      'Globe',
      '3D Maps, Street View & live meetup',
      '3D Globe Satellite, navigation, nearby transport/shops & live location finder',
      'map',
      'chore',
    ) +
    row(
      'contracts',
      'FileCheck2',
      'Contract analysis & obligations',
      flat.contracts?.length
        ? flat.contracts[0].title + ' • Score ' + flat.contracts[0].score + '/100'
        : 'Import contract for Do’s/Don’ts, accountability & red flags',
      '',
      'contract',
    ) +
    row(
      'billScanner',
      'ScanLine',
      'Scan bills, totals & /documents',
      (flat.threads?.filter((t) => t.kind === 'bill').length || 0) +
        ' bills • ' +
        (flat.documents?.length || 0) +
        ' vaulted submission docs',
      'bills',
      'bill',
    ) +
    row(
      'councilTax',
      'Landmark',
      'Council tax auto-filing & renewals',
      ct
        ? ct.councilName + (missingDocs ? ' • ' + missingDocs + ' doc missing' : ' • ' + ct.status.replace(/_/g, ' '))
        : 'Student exemption ref, renewals & graduation alerts',
      '',
      'council',
    ) +
    row(
      'calendar',
      'Calendar',
      'Inspections, fixes & uni calendar',
      (flat.calendar?.length || 0) + ' scheduled • Outlook & Apple/Google .ics sync',
      '',
      'bill',
    ) +
    row(
      'evidence',
      'Video',
      'Photo & live video evidence',
      (flat.evidenceMedia?.length || 0) + ' SHA-256 scene records (flat & shared spaces)',
      '',
      'repair',
    ) +
    row(
      'accessPass',
      'QrCode',
      'Digital key pass & Find My Key',
      'Biometric QR pass, PIN & 3–5m separation alert guard',
      '',
      'chore',
    ) +
    row(
      'deposit',
      'ShieldCheck',
      'Deposit shield & refund',
      flat.deposit
        ? fmt(flat.deposit.amount) + ' • ' + flat.deposit.scheme + ' • ' + flat.deposit.status.replace(/_/g, ' ')
        : '30-day statutory check & automated refund letter',
      '',
      'deposit',
    ) +
    row(
      'rent',
      'Banknote',
      'Rent & payment reminders',
      flat.rent
        ? fmt(flat.rent.amount) + ' • ' + (flat.billsIncluded ? 'All-inclusive' : 'Rent + separate bills')
        : 'Monthly, termly (SFE) & weekly alerts',
      '',
      'rent',
    ) +
    row(
      'chores',
      'Repeat',
      'Chores rota (Daily / Weekly / Monthly)',
      (flat.chores?.length || 0) + ' active tasks • fair housemate rotation',
      '',
      'chore',
    ) +
    row(
      'vault',
      'Gauge',
      'Electricity, gas & water meter vault',
      (flat.meters?.length || 0) + ' hashed readings • CP12 / EICR / EPC radar',
      '',
      'meter',
    )
  )
}
function skills() {
  return (
    muted('Manage emergencies, tenancy contracts, council tax, inspections, shared chores, and evidence from one place.') +
    '<div class="pair">' +
    button('voice', 'Active Voice', 'primary', 'AudioLines') +
    button('route', 'Quick Action from Note', 'soft', 'SlidersHorizontal') +
    '</div>' +
    '<h3>Residence & Tenancy Tools</h3>' +
    hubRows() +
    '<div class="divider"></div><h3>Cases & Flat Actions</h3>' +
    skillRows() +
    row('newDM', 'MessageCircle', 'Message a flatmate') +
    row('contacts', 'ContactRound', 'Contact property management') +
    row('guidance', 'BookOpen', 'UK housing rights & support', 'England • Newcastle') +
    caution
  )
}
function profile() {
  const { mode, accent } = getThemeState()
  return (
    '<div class="profile">' +
    avatar(me) +
    '<div><b>' +
    escapeHtml(person(me).name) +
    '</b><small>' +
    (demo ? 'Verified resident' : account.campus ? 'University ID linked' : 'Verified contact') +
    (flat.rooms?.[me] ? ' • ' + escapeHtml(flat.rooms[me]) : '') +
    '</small></div></div>' +
    banner() +
    row('theme', 'Palette', 'Theme & colour studio', mode + ' mode • accent ' + accent.toUpperCase()) +
    row('voice', 'AudioLines', 'Active voice assistant', 'Kokoro-82M neural human voice') +
    row('emergency', 'Siren', 'Emergency & lockout desk', flat.emergencyDesk?.name || 'Configure provider call lines') +
    row('openCallsHub', 'Video', 'Wi-Fi calls & phone contacts', 'In-app audio/video calling & PiP walkthroughs') +
    row('openMapsHub', 'Globe', '3D Maps, Street View & live meetup', 'Satellite globe, navigation, transport & people finder') +
    row('exportDossier', 'FileDown', 'Export ADR / Tenancy PDF Dossier', 'Printable SHA-256 evidence pack for MyDeposits or landlord') +
    row('building', 'Building2', 'My tenancy, landlord & room directory', [flat.building, flat.flatUnit, flat.postcode].filter(Boolean).join(' • ') || 'Edit personal & tenancy details') +
    row('flat', 'UsersRound', 'Manage residence members', 'Residents and room-sharing invites') +
    row('contacts', 'ContactRound', 'Property management contacts', 'Stored on this device') +
    row('notifications', 'BellRing', 'Notifications & email alerts', 'Device reminders, task prompts & extra emails') +
    (demo
      ? row('demo', 'UsersRound', 'Switch resident view', 'Test flatmate permissions or reset workspace')
      : row('identity', 'GraduationCap', 'Sign-in methods', 'Email, phone and campus access') +
        row('homes', 'House', 'Switch or add a residence') +
        row('archive', 'FileDown', 'Move-out records')) +
    row('privacy', 'LockKeyhole', 'Privacy and evidence') +
    row('about', 'Info', 'About Flatloop', 'Platform overview, architecture & UK housing scope') +
    row('logout', 'LogOut', demo ? 'Sign out' : 'Sign out') +
    muted('Flatloop Residence Platform • v0.2.0')
  )
}
function overview() {
  return (
    '<div class="heading"><h2>Residence overview</h2>' +
    iconButton('building', 'Residence and billing setup', 'Building2') +
    '</div>' +
    banner() +
    telemetryTiles() +
    '<div class="memberstrip">' +
    people()
      .slice(0, 5)
      .map((t) => button('member', avatar(t.id, 'mini'), '', '', t.id))
      .join('') +
    '<span class="grow"></span>' +
    button('flat', 'Residents', 'textBtn') +
    '</div><div class="divider"></div><div class="heading"><h3>Up next</h3>' +
    button('alerts', 'View all', 'textBtn') +
    '</div>' +
    upcoming(4) +
    '<div class="divider"></div><h3>Quick command</h3>' +
    button('voice', 'Talk to Flatloop Voice', 'primary wide', 'AudioLines') +
    hubRows() +
    skillRows() +
    button('route', 'Quick Action from Note', 'soft wide', 'SlidersHorizontal')
  )
}
function syncTalkFab() {
  const fab = select('#instantTalkFab')
  if (!fab) return
  fab.hidden = !flat
  const active = voiceState.status === 'listening' || voiceState.status === 'speaking'
  fab.classList.toggle('live', active)
  fab.classList.toggle('armed', !active && !!voiceState.wakeWordEnabled)
}
function getExtraAlertEmails() {
  const list = getLocal('alertEmails', [])
  return Array.isArray(list) ? list : []
}
function saveExtraAlertEmails(list) {
  setLocal('alertEmails', list)
}
function getEmailAlertLog() {
  const list = getLocal('alertLog', [])
  return Array.isArray(list) ? list : []
}
function appendEmailAlertLog(entry) {
  const next = [entry, ...getEmailAlertLog()].slice(0, 12)
  setLocal('alertLog', next)
}
async function dispatchAlertToEmails(subject, body, emails = null) {
  const targets = (emails || getExtraAlertEmails().map((e) => e.email)).filter(Boolean)
  if (!targets.length) {
    toast('Add at least one email address first')
    return null
  }
  let res = null
  if (server && token && !demo) {
    try {
      res = await api('notifications/alert', { emails: targets, subject, text: body })
    } catch {}
  }
  const delivered = res?.results?.some((r) => r.delivered)
  appendEmailAlertLog({
    at: Date.now(),
    to: targets,
    subject,
    status: delivered ? 'Sent via server SMTP' : 'Logged • ready via device mail',
  })
  if (!delivered) {
    // Open native mail composer pre-filled if user wants instant dispatch without SMTP server
    toast('Alert logged for ' + targets.length + ' email(s) — tap Mail app if offline')
  } else {
    toast('Email alert sent to ' + targets.length + ' recipient(s)')
  }
  return { delivered: !!delivered, targets, subject, body }
}
async function fetchLiveLocations() {
  if (!server || !token || demo) return
  try {
    const r = await api('locations/live?homeId=' + encodeURIComponent(flat?.id || ''), null, true)
    if (r) {
      mapState.beacons = r.beacons || []
      mapState.meetups = r.meetups || []
      if (activeSheet === 'maps' && dialog.open) renderMapsInPlace()
    }
  } catch {}
}
function renderMapsInPlace() {
  if (!flat) return
  const meName = person(me)?.name || 'Resident'
  const inside = select('#panel .inside')
  const existingCanvas = select('#spatialMapCanvas')
  if (activeSheet === 'maps' && dialog.open && inside && existingCanvas) {
    // Preserve live MapLibre WebGL canvas while updating surrounding controls cleanly
    const wrapper = document.createElement('div')
    wrapper.innerHTML = renderSpatialMapSheet(flat, meName)
    const freshCanvas = wrapper.querySelector('#spatialMapCanvas')
    if (freshCanvas) freshCanvas.replaceWith(existingCanvas)
    inside.innerHTML = ''
    while (wrapper.firstChild) inside.appendChild(wrapper.firstChild)
    const errEl = document.createElement('div')
    errEl.id = 'error'
    errEl.className = 'warning'
    errEl.setAttribute('role', 'alert')
    errEl.hidden = true
    inside.appendChild(errEl)
    return
  }
  modal('3D Globe Maps, Street View & Meetup', renderSpatialMapSheet(flat, meName), 'maps')
  mountSpatialMap(select('#spatialMapCanvas'), {
    onUpdate: () => {
      if (activeSheet === 'maps' && dialog.open) renderMapsInPlace()
    },
    fetchLiveLocations,
  })
}
function openInstantTalk(inlineCmd = '') {
  if (!flat) return
  playWakeChime()
  modal('Flatloop Copilot & Bots', renderVoiceHud(config), 'voice')
  if (inlineCmd) {
    working(() => runVoiceCommand(inlineCmd, true))
    return
  }
  startListening(
    (heard) => working(() => runVoiceCommand(heard, true)),
    (err) => toast(err),
  )
}
function renderCopilotBar() {
  const bar = select('#copilotHudBar')
  if (!bar) return
  const show = !!flat && (copilotState.running || (!!copilotState.currentStepText && activeSheet !== 'voice'))
  bar.hidden = !show
  if (!show) {
    if (bar.parentElement !== document.body) document.body.appendChild(bar)
    bar.innerHTML = ''
    return
  }
  const host = dialog.open ? dialog : document.body
  if (bar.parentElement !== host) {
    if (host === dialog) dialog.prepend(bar)
    else document.body.appendChild(bar)
  }
  bar.classList.toggle('running', !!copilotState.running)
  bar.innerHTML =
    '<div class="copilotBarMain">' +
    '<span class="copilotBotPill">' +
    icon('ShieldCheck', 13) +
    ' ' +
    escapeHtml(
      copilotState.delegatedBot
        ? `MasterBot ▸ ${copilotState.delegatedBot}`
        : copilotState.activeBot || 'MasterBot',
    ) +
    (copilotState.running
      ? copilotState.phase === 'verifying'
        ? ' • VERIFYING'
        : ' • LIVE'
      : copilotState.phase === 'verified'
        ? ' • VERIFIED ✓'
        : ' • READY') +
    '</span>' +
    '<span class="copilotStepTxt">' +
    escapeHtml(copilotState.currentStepText || copilotState.lastReply) +
    '</span>' +
    '</div>' +
    '<div class="copilotBarActions">' +
    '<button type="button" class="chipBtn active" data-do="copilotReplyVoice" aria-label="Reply by voice">' +
    icon('Mic', 13) +
    ' Talk</button>' +
    '<button type="button" class="chipBtn subtle" data-do="voice" aria-label="Open Copilot HUD">HUD</button>' +
    (copilotState.running
      ? '<button type="button" class="dangerBtn" style="min-height:30px;padding:4px 10px;font-size:12px" data-do="copilotStop">Stop</button>'
      : '<button type="button" class="chipBtn subtle" data-do="copilotDismiss" aria-label="Dismiss bot bar">✕</button>') +
    '</div>'
}
async function executeCopilotTool(tool, args = {}) {
  switch (tool) {
    case 'navigate_tab': {
      const targetTab = args.tab || 'Chats'
      if (dialog.open) closeModal()
      tab = targetTab
      query = ''
      filterName = 'All'
      copilotState.memory.lastTab = targetTab
      pulseSpatialTransition(0.8)
      render()
      select('.sidebody') && (select('.sidebody').scrollTop = 0)
      break
    }
    case 'open_sheet': {
      const sheet = args.sheet || 'voice'
      copilotState.memory.lastSheet = sheet
      await action(sheet, args.val || '')
      break
    }
    case 'set_theme': {
      const cur = getThemeState()
      applyTheme({
        ...cur,
        ...(args.mode ? { mode: args.mode } : {}),
        ...(args.accent ? { accent: args.accent } : {}),
      })
      render()
      break
    }
    case 'set_typography': {
      const cur = getThemeState()
      applyTheme({
        ...cur,
        ...(args.fontSize ? { fontSize: args.fontSize } : {}),
        ...(typeof args.boldText === 'boolean' ? { boldText: args.boldText } : {}),
      })
      render()
      break
    }
    case 'create_todo': {
      await command({
        op: 'todo',
        action: 'create',
        title: args.title || 'Follow-up task',
        due: Date.now() + 86400000,
        priority: 'normal',
      })
      break
    }
    case 'complete_todo': {
      if (args.todoId) await command({ op: 'todo', action: 'toggle', todoId: args.todoId })
      break
    }
    case 'complete_chore': {
      if (args.choreId) await command({ op: 'chore', action: 'complete', choreId: args.choreId, postToChat: true })
      break
    }
    case 'rotate_chores': {
      await command({ op: 'chore', action: 'rebalance' })
      break
    }
    case 'log_rent_paid': {
      await command({ op: 'rent', action: 'markPaid', note: 'Logged autonomously by FinanceBot' })
      break
    }
    case 'open_bill_split': {
      caseForm('bill', { ...(args.parsed || {}), via: 'FinanceBot' })
      break
    }
    case 'open_repair': {
      caseForm('repair', { ...(args.parsed || {}), via: 'OpsBot' })
      break
    }
    case 'open_maps': {
      copilotState.memory.lastSheet = 'maps'
      if (args.style && args.style !== 'orbit') setMapStyleMode(args.style)
      renderMapsInPlace()
      if (args.style === 'orbit') flyToSpaceOrbit()
      if (args.category) await loadNearbyCategory(args.category)
      break
    }
    case 'search_map': {
      if (args.query) await searchPlaces(args.query)
      break
    }
    case 'navigate_map': {
      const dest = mapState.selectedPlace || mapState.pois?.[0]
      if (dest) {
        await calculateRoute(dest, args.mode || 'foot')
        if (args.speak && mapState.route) {
          const spoken = `Route to ${mapState.route.destName}: ${formatDuration(mapState.route.durationS)}, ${formatDistance(mapState.route.distanceM)}. ${mapState.route.steps.slice(0, 3).join('. ')}`
          await speakText(spoken, { server, token, config })
        }
      }
      break
    }
    case 'open_street_view': {
      await openStreetViewAt(mapState.selectedPlace || mapState.myPos || mapState.center)
      break
    }
    case 'share_live_location': {
      mapState.shareDuration = Number(args.duration) || 60
      await action('mapStartShare', '')
      break
    }
    case 'stop_live_location': {
      await action('mapStopShare', '')
      break
    }
    case 'create_meetup': {
      const sel = mapState.selectedPlace || mapState.myPos || mapState.center
      const myName = person(me)?.name || 'Resident'
      let created = null
      if (server && token && !demo) {
        try {
          created = await api('locations/meetup', {
            homeId: flat.id,
            name: myName,
            title: args.title || 'Flatloop Meetup',
            lat: sel.lat,
            lng: sel.lng,
            address: sel.address || sel.name || '',
            when: 'Now',
          })
        } catch {}
      }
      if (!created) {
        const osmUrl = `https://www.openstreetmap.org/?mlat=${sel.lat.toFixed(5)}&mlon=${sel.lng.toFixed(5)}#map=17/${sel.lat.toFixed(5)}/${sel.lng.toFixed(5)}`
        created = {
          id: 'meet_' + uid().slice(0, 8),
          title: args.title || 'Flatloop Meetup',
          when: 'Now',
          address: sel.address || sel.name || '',
          lat: sel.lat,
          lng: sel.lng,
          shareUrl: osmUrl,
          guestPins: [],
        }
      }
      mapState.meetups = [created, ...mapState.meetups.filter((m) => m.id !== created.id)]
      const g = group()
      if (g) {
        await command({
          op: 'post',
          thread: g.id,
          text: `📍 GeoBot Meetup: ${created.title} • Live Tracker: ${created.shareUrl}`,
        })
      }
      if (activeSheet === 'maps' && dialog.open) renderMapsInPlace()
      break
    }
    case 'start_wifi_call': {
      await action('startWifiCall', `${args.mode || 'walkthrough'}|${args.peerName || 'Resident'}||${args.targetId || ''}`)
      break
    }
    case 'send_email_alert': {
      if (getExtraAlertEmails().length) {
        await action('alertSendEmails', '')
      }
      break
    }
    case 'trigger_task_alert': {
      await action('alertTestNow', '0')
      break
    }
    case 'read_contract_summary': {
      await action('contractSpeak', '')
      break
    }
    case 'export_dossier': {
      exportTenancyDossier(flat)
      break
    }
    case 'post_flat_chat': {
      const g = group()
      if (g && args.text) {
        await command({ op: 'post', thread: g.id, text: args.text })
      }
      break
    }
  }
}
function render() {
  if (!flat) return
  syncTalkFab()
  const activeThread = active()
  document.title =
    (mobileOpen && activeThread ? titleFor(activeThread) : tab === 'Skills' ? 'Housing Hub' : tab) +
    ' • ' +
    flat.name +
    ' • Flatloop'
  let t = document.activeElement?.id,
    e = document.activeElement?.selectionStart,
    a = select('#feed'),
    r = a?.scrollTop,
    o = a ? a.scrollHeight - a.clientHeight - a.scrollTop : 0,
    s = select('.sidebody')?.scrollTop || 0,
    n = a?.dataset.id !== current
  root.className = 'shell ' + (mobileOpen ? 'opened' : '')
  root.innerHTML =
    '<section class="side">' +
    topBar() +
    '</section><main>' +
    (online ? '' : '<div class="warning">Connection lost • changes need a connection</div>') +
    conversation() +
    '</main><aside>' +
    overview() +
    '</aside>'
  let i = select('#feed')
  if (
    (i && (i.scrollTop = pending || n || o < 70 ? i.scrollHeight : r),
    (pending = false),
    select('.sidebody') && (select('.sidebody').scrollTop = s),
    ['message', 'find', 'inChat'].includes(t) && document.getElementById(t))
  ) {
    let f = document.getElementById(t)
    f.focus({
      preventScroll: true,
    })
    f.setSelectionRange(e, e)
  }
}
function conversation() {
  let t = active()
  if (!t) return ''
  let e =
      t.kind === 'group'
        ? t.members.map((f) => (f === me ? 'You' : person(f).name.split(' ')[0])).join(', ')
        : t.kind === 'dm'
          ? 'Direct message'
          : labels[t.kind] + ' • ' + (t.members.length === 1 ? 'Private' : t.members.length + ' members'),
    a =
      '<header class="chathead">' +
      iconButton('back', 'Back to chats', 'ArrowLeft', '', 'mobOnly') +
      button(
        'details',
        threadAvatar(t, 'compact') +
          '<span class="flex"><b>' +
          escapeHtml(titleFor(t)) +
          '</b><small>' +
          escapeHtml(e) +
          '</small></span>',
        'threadTitle',
      ) +
      iconButton('chatCallAudio', 'Wi-Fi voice call (no phone number needed)', 'PhoneCall') +
      iconButton('chatCallVideo', 'Live Wi-Fi video & PiP walkthrough', 'Video') +
      iconButton('searchChat', 'Search this chat', 'Search') +
      iconButton('details', 'Chat details', 'EllipsisVertical') +
      '</header>',
    r =
      chatQuery !== null && chatQuery !== ''
        ? '<div class="findchat"><input id="inChat" aria-label="Find messages" value="' +
          escapeHtml(chatQuery.trim()) +
          '" placeholder="Find messages">' +
          iconButton('endSearch', 'Close search', 'X') +
          '</div>'
        : '',
    o = '',
    s = '',
    n = chatQuery.trim().toLowerCase()
  for (let f of t.events) {
    if (n && !describe(f).toLowerCase().includes(n)) continue
    let l = dateText(f.at)
    o !== l && (s += '<div class="date"><span>' + l + '</span></div>')
    o = l
    s += bubble(t, f)
  }
  let i = t.archived
    ? '<div class="archived">This conversation closed when the flat membership changed.</div>'
    : '<footer>' +
      (quote
        ? '<div class="quoted">' +
          icon('Reply', 16) +
          '<span class="snippet">' +
          escapeHtml(describe(quote)) +
          '</span>' +
          iconButton('noReply', 'Cancel reply', 'X') +
          '</div>'
        : '') +
      '<form id="compose">' +
      iconButton('attach', 'Attach a photo or use a skill', 'Plus', '', 'round') +
      '<div class="messagebox"><textarea id="message" rows="1" maxlength="2000" placeholder="Message" aria-label="Message">' +
      escapeHtml(drafts[current] || '') +
      '</textarea>' +
      iconButton('voice', 'Speak a command with Loop Voice', 'Mic') +
      iconButton('camera', 'Attach photo', 'Camera') +
      '</div><button aria-label="Send message" class="send" type="submit">' +
      icon('SendHorizontal', 20) +
      '</button></form></footer>'
  return (
    a +
    r +
    (t.state ? caseBar(t) : '') +
    '<div id="feed" data-id="' +
    t.id +
    '"><div class="thread">' +
    (s ||
      '<div class="empty"><b>' +
        (n ? 'No messages found' : 'Start the conversation') +
        '</b>' +
        muted(
          t.kind === 'group'
            ? 'Only members of this conversation can read its messages.'
            : 'Write a message below.',
        ) +
        '</div>') +
    '</div></div>' +
    i
  )
}
function bubble(t, e) {
  let a = e.actor === me,
    r = !a && t.kind !== 'dm',
    o = tBy(e.link),
    s = t.events.find((f) => f.id === e.quote),
    n = Object.values(t.reactions[e.id] || {}),
    i = ''
  if (
    (s &&
      (i +=
        '<span class="quote">' +
        escapeHtml(s.name) +
        '<small>' +
        escapeHtml(describe(s)) +
        '</small></span>'),
    e.photo && (i += '<img src="' + e.photo + '" alt="Attached photo copy">'),
    o)
  ) {
    let f = o.shares?.find((l) => l.id === me)
    i +=
      '<span class="cardhead">' +
      iconBadge(o.kind, 'mini') +
      '<span class="flex"><strong>' +
      escapeHtml(titleFor(o)) +
      '</strong><small>' +
      escapeHtml(f ? fmt(f.amount) + ' your share • ' + f.state : status[o.state]) +
      '</small></span>' +
      icon('ChevronRight', 16) +
      '</span>'
  } else {
    e.type === 'created' &&
      (i += '<span class="eventLabel">' + escapeHtml(labels[t.kind]) + ' recorded</span>')
    e.type === 'observation' &&
      (i += '<span class="eventLabel">Second check • ' + escapeHtml(e.verdict) + '</span>')
    e.type === 'stage' && (i += '<span class="eventLabel">' + escapeHtml(status[e.state]) + '</span>')
    e.type === 'share' &&
      (i +=
        '<span class="eventLabel">' +
        escapeHtml(e.party) +
        ' • ' +
        fmt(e.amount) +
        ' • ' +
        escapeHtml(e.share) +
        '</span>')
    i += '<span class="bodyText">' + escapeHtml(e.text) + '</span>'
    e.due && (i += '<small>Check on ' + whenText(e.due) + '</small>')
  }
  return (
    '<div class="line ' +
    (a ? 'mine' : 'theirs') +
    ' ' +
    (n.length ? 'reacted' : '') +
    '">' +
    (r ? avatar(e.actor, 'tiny') : '') +
    button(
      o ? 'open' : 'messageActions',
      (r
        ? '<span class="sender p' +
          (Math.max(
            0,
            people().findIndex((f) => f.id === e.actor),
          ) %
            5) +
          '">' +
          escapeHtml(e.actor === 'external' ? 'Reply link holder' : e.name.split(' ')[0]) +
          '</span>'
        : '') +
        i +
        '<span class="stamp">' +
        timeText(e.at) +
        ticks(t, e) +
        '</span>' +
        (n.length ? '<span class="reaction">' + n.join('') + '</span>' : ''),
      'bubble ' + (o ? 'linked' : ''),
      '',
      o ? o.id : e.id,
    ) +
    '</div>'
  )
}
function caseBar(t) {
  let e = t.shares?.find((r) => r.id === me),
    a = e ? fmt(e.amount) + ' • ' + e.state : t.due ? 'Check ' + whenText(t.due) : 'Record available'
  return (
    '<div class="summary">' +
    button(
      'manage',
      '<span class="flex"><b>' +
        escapeHtml(status[t.state]) +
        '</b><small>' +
        escapeHtml(a) +
        '</small></span><span class="action">' +
        (e ? 'View split' : 'Manage') +
        icon('ChevronRight', 15) +
        '</span>',
      'casebar ' + t.kind,
    ) +
    '</div>'
  )
}
var selectedPhoto = null,
  expected = 0,
  selectedItem = ''
function openThread(id) {
  check(tBy(id), 'Conversation unavailable.')
  current = id
  mobileOpen = true
  chatQuery = ''
  quote = null
  pending = true
  closeModal()
  render()
  markOpen()
}
function flatMenu() {
  modal(
    flat.name,
    '<div class="memberList">' +
      people()
        .map((t) =>
          button(
            'member',
            avatar(t.id, 'mini') +
              '<span class="flex"><b>' +
              escapeHtml(t.name) +
              (t.id === me ? ' (you)' : '') +
              '</b><small>' +
              (t.id === flat.owner ? 'Organiser' : 'Flatmate') +
              '</small></span>' +
              icon('ChevronRight', 17),
            'row',
            '',
            t.id,
          ),
        )
        .join('') +
      '</div>' +
      (demo
        ? button('demo', 'Switch demo flatmate', 'soft wide', 'RotateCcw')
        : (me === flat.owner
            ? button('invite', 'Generate one-use invite', 'primary wide', 'UserRoundPlus')
            : row('remove', 'LogOut', 'Leave flat', 'Export your records first.', me)) +
          row('homes', 'House', 'Manage your flats')) +
      note(
        'A membership change starts a new group chat. New members do not receive past conversations. Removed members lose live access and retain move-out copies of the cases they created.',
      ),
  )
}
function caseForm(t, e = {}) {
  if ((check(kinds.includes(t)), t === 'bill' && people().length < 2)) {
    modal(
      'Split a bill',
      note('Invite at least one flatmate before you split costs.') +
        button('flat', 'Manage flat', 'primary wide'),
    )
    return
  }
  selectedPhoto = {
    kind: t,
    roster: people()
      .map((s) => s.id)
      .join(','),
  }
  caption = e.photo || ''
  let a = flat.threads.filter((s) => s.kind === 'repair'),
    r = dropdown(
      'Provider type',
      'route',
      routes.map((s) => [s, s]),
      e.route || routes[0],
    ),
    o =
      input(
        'Invoice total in pounds',
        'amount',
        e.amount || '',
        'required inputmode="decimal" placeholder="0.00" maxlength="10"',
      ) +
      '<label>Split weights</label>' +
      muted(
        'You paid the supplier. Use 1 each for equal shares, enter days lived here for a weighted split, or 0 to exclude someone.',
      ) +
      people()
        .map(
          (s, n) =>
            '<label class="weight">' +
            avatar(s.id, 'tiny') +
            '<span class="flex">' +
            escapeHtml(s.name) +
            (s.id === me ? ' • you' : '') +
            '</span><input type="number" name="w' +
            n +
            '" min="' +
            (s.id === me ? 1 : 0) +
            '" max="366" value="1" aria-label="Weight for ' +
            escapeHtml(s.name) +
            '" required><b id="part' +
            n +
            '">—</b></label>',
        )
        .join('') +
      '<div id="splitNote" class="muted"></div>'
  modal(
    titles[t],
    form(
      'caseForm',
      (e.via ? note('Suggested by ' + escapeHtml(e.via) + '. Check and edit all fields.') : '') +
        (t === 'repair' ? caution : '') +
        input(
          'Title',
          'title',
          e.title || '',
          'maxlength="72" required placeholder="' +
            {
              repair: 'e.g. Broken extractor fan',
              bill: 'e.g. November electricity',
              dispute: 'e.g. Deposit deduction',
            }[t] +
            '"',
        ) +
        (t === 'bill'
          ? o
          : t === 'repair'
            ? input('Room or location', 'room', e.room || '', 'required maxlength="64"') + r
            : r +
              dropdown(
                'Related repair',
                'link',
                [['', 'None'], ...a.map((s) => [s.id, s.title])],
                e.link,
              )) +
        textarea(
          t === 'bill' ? 'Billing period and notes (optional)' : 'What happened?',
          'text',
          e.text || '',
          1200,
          t !== 'bill',
        ) +
        (t === 'dispute'
          ? textarea('What would put this right?', 'remedy', e.remedy || '', 400) +
            note(
              'This case is private to you. Linking a repair saves its ID and current digest. Export the repair separately if you need its contents.',
            )
          : '') +
        dueAt(t === 'bill' ? 72 : 24) +
        muted('This is a personal reminder, not a legal deadline.') +
        (t === 'repair'
          ? toggle('Share this repair with the current flatmates. Leave off to keep it private.', 'shared')
          : '') +
        (t === 'bill'
          ? note(
              'Only included flatmates see this bill. Payment is recorded manually. No money moves in Flatloop.',
            )
          : '') +
        '<div id="preview">' +
        (caption ? '<img class="preview" alt="Selected photo" src="' + caption + '">' : '') +
        '</div>' +
        button('casePhoto', 'Add a photo', 'outline wide', 'Camera') +
        muted('A resized JPEG copy is saved with this record. Keep the original separately.') +
        submitButton(t === 'bill' ? 'Create split' : t === 'dispute' ? 'Save private case' : 'Log repair'),
    ),
  )
  previewSplit()
}
function previewSplit() {
  let t = select('#caseForm')
  if (!(!t || !t.elements.amount))
    try {
      let e = allocate(
        pence(t.elements.amount.value),
        people().map((a, r) => +t.elements['w' + r].value),
      )
      e.forEach((a, r) => (select('#part' + r).textContent = fmt(a)))
      select('#splitNote').textContent = 'All shares add up to ' + fmt(e.reduce((a, r) => a + r, 0)) + '.'
    } catch (e) {
      people().forEach((a, r) => {
        let o = select('#part' + r)
        o && (o.textContent = '—')
      })
      select('#splitNote').textContent = t.elements.amount.value ? e.message : ''
    }
}
function manage() {
  let t = active()
  expected = t.events.length
  let e = me === t.owner,
    a = group().members.every((s) => t.members.includes(s)),
    r = t.kind === 'bill',
    o = ''
  if (r)
    o =
      '<div class="billTotal">' +
      fmt(t.total) +
      '</div>' +
      muted(
        'Collected by ' +
          escapeHtml(person(t.owner).name) +
          ' • weights ' +
          t.shares.map((s) => s.weight).join(' / '),
      ) +
      t.shares
        .map(
          (s) =>
            '<div class="splitline"><span class="flex"><b>' +
            escapeHtml(s.name) +
            '</b><small>' +
            escapeHtml(s.state) +
            '</small></span><b>' +
            fmt(s.amount) +
            '</b></div>' +
            (s.id === me && s.state === 'owed'
              ? '<div class="pair">' +
                button('pay', 'I sent it', 'primary', '', s.id + '|sent') +
                button('pay', 'Dispute share', 'outline', '', s.id + '|disputed') +
                '</div>'
              : '') +
            (e && s.state === 'sent'
              ? '<div class="pair">' +
                button('pay', 'Confirm receipt', 'primary', '', s.id + '|received') +
                button('pay', 'Missing', 'outline', '', s.id + '|owed') +
                '</div>'
              : '') +
            (s.id === me && s.state === 'disputed'
              ? button('pay', 'Withdraw challenge', 'soft wide', '', s.id + '|owed')
              : ''),
        )
        .join('') +
      muted(
        '“Sent” is the payer’s entry. Only the collector may confirm receipt. Share errors should be discussed before settlement.',
      )
  else {
    let s = [...t.events].reverse().find((i) => i.type === 'stage' && i.state === 'claimed'),
      n = s ? t.events.filter((i) => i.type === 'observation' && i.claim === s.id) : []
    o =
      (s
        ? note(
            'Other participants on this fix • ' +
              (n.map((i) => escapeHtml(i.name) + ' — ' + escapeHtml(i.verdict)).join(', ') ||
                'no checks yet'),
          )
        : '') +
      (!e && s && ['claimed', 'confirmed'].includes(t.state) && !n.some((i) => i.actor === me)
        ? button('observe', 'Add my own check', 'primary wide', 'ClipboardCheck')
        : '') +
      muted(escapeHtml([t.room, t.route, t.remedy].filter(Boolean).join(' • '))) +
      (t.link && tBy(t.link) ? row('open', 'Wrench', 'Related repair', tBy(t.link).title, t.link) : '') +
      (e
        ? Object.entries(flows[t.kind][t.state])
            .map(([i, f], l) =>
              button('stage', escapeHtml(f), (l ? 'outline' : 'primary') + ' wide', '', i),
            )
            .join('')
        : muted(
            'Only ' +
              escapeHtml(person(t.owner).name) +
              ' can change the stage. Add your observations in the chat.',
          )) +
      row('composeExternal', 'Mail', 'Draft a message', 'Review before opening email, SMS or WhatsApp') +
      (!demo && e && replyOptions(t).length
        ? row('replyLink', 'KeyRound', 'Request a provider update', 'One-use link • no access to your chat')
        : '') +
      (t.kind === 'repair'
        ? row('escalate', 'ShieldCheck', 'Open a private dispute', 'Link the current repair record')
        : row('guidance', 'BookOpen', 'Check complaint routes', t.route))
  }
  modal(
    t.title,
    '<div class="stageTag ' +
      t.kind +
      '">' +
      escapeHtml(status[t.state]) +
      '</div>' +
      note(escapeHtml(advice[t.state])) +
      o +
      (e && t.due ? row('snooze', 'CalendarClock', 'Change check-in', whenText(t.due)) : '') +
      (a && t.kind !== 'dispute' && t.members.length > 1
        ? row('reference', 'Forward', 'Post card to flat chat', 'Visible to current members')
        : '') +
      row('brief', 'Share2', 'Share a minimal timeline', 'No names, photos, amounts or chat text') +
      row('export', 'FileDown', 'Export this record', 'Review and download a private ZIP') +
      row('details', 'Info', 'Record details', 'Participants and event integrity'),
  )
}
function help() {
  let t = [
    [
      'England • private renting',
      'Contact the landlord first. Check council routes if the issue continues.',
      'https://www.gov.uk/private-renting/repairs',
    ],
    [
      'Newcastle City Council',
      'Private housing complaints in Newcastle.',
      'https://new.newcastle.gov.uk/private-housing/private-housing-complaint',
    ],
    [
      'Managed halls • National Code',
      'Check membership, Code coverage and the internal complaint process first.',
      'https://www.nationalcode.org/for-students/problems-complaints/how-the-complaints-process-works/',
    ],
    [
      'Tenancy deposits',
      'Check the deposit protection scheme and its dispute procedure.',
      'https://www.gov.uk/tenancy-deposit-protection/disputes-and-problems',
    ],
    [
      'Unipol Code',
      'Check the property and the correct Code before using this route.',
      'https://www.unipol.org.uk/the-code/how-to-complain/',
    ],
    ['Newcastle Students’ Union', 'Housing support and advice.', 'https://nusu.co.uk/support/housing/'],
    ['Northumbria Students’ Union', 'Ask about current housing support.', 'https://mynsu.co.uk/contact-us'],
    [
      'Shelter England',
      'Reporting repairs in writing.',
      'https://england.shelter.org.uk/housing_advice/repairs/how_to_report_repairs_to_a_private_landlord',
    ],
  ]
  modal(
    'Housing support',
    caution +
      note(
        'England pilot. For university halls, start with the accommodation provider’s complaints procedure. Check current rules and dates with an adviser. No automatic referrals or legal decisions.',
      ) +
      t.map(([e, a, r]) => row('web', 'ExternalLink', e, a, r)).join(''),
  )
}
function contacts(t = false) {
  t && (staged = select('[name=external]').value)
  modal(
    'Provider contacts',
    form(
      'contactForm',
      input('Provider name', 'name', contact.name || '', 'maxlength="65"') +
        input('Email', 'email', contact.email || '', 'maxlength="150"', 'email') +
        input(
          'Phone in international format',
          'phone',
          contact.phone || '',
          'placeholder="+44…" maxlength="18"',
          'tel',
        ) +
        '<input type="hidden" name="back" value="' +
        (t ? 'yes' : '') +
        '">' +
        note(
          'Saved to this device for this flat. This does not verify the recipient. Only contact someone who expects your message.',
        ) +
        submitButton('Save contact'),
    ) + (contact.phone ? row('call', 'PhoneCall', 'Call provider', contact.phone) : ''),
  )
}
function draftMessage() {
  let t = active()
  staged = draft(t)
  modal(
    'Review message',
    note(
      'Opening a draft does not prove sending or delivery. Check the address and remove information you do not want to share.',
    ) +
      '<div class="splitline"><span class="flex"><b>' +
      escapeHtml(contact.name || 'Provider') +
      '</b><small>' +
      escapeHtml([contact.email, contact.phone].filter(Boolean).join(' • ') || 'Add provider details') +
      '</small></span>' +
      button('editContact', 'Edit', 'soft') +
      '</div>' +
      textarea('Message', 'external', staged, 3500) +
      button('copy', 'Copy text', 'primary wide', 'Copy', 'external') +
      (contact.email ? row('sendVia', 'Mail', 'Open email', contact.email, 'email') : '') +
      (contact.phone
        ? row('sendVia', 'MessageCircle', 'Open WhatsApp', contact.phone, 'wa') +
          row('sendVia', 'MessageSquareText', 'Open SMS', contact.phone, 'sms') +
          row('call', 'PhoneCall', 'Call provider', contact.phone)
        : '') +
      muted('No attachments are sent automatically. Return to Manage to record the actual outcome.'),
  )
}
function notifications() {
  const extraEmails = getExtraAlertEmails()
  const alertLog = getEmailAlertLog()
  const detailedAlerts = !!getLocal('alerts.detailed', false)
  const upcomingItems = [
    ...dueList(flat, me).map((d) => ({ id: d.id, kind: 'thread', title: d.title, due: d.due })),
    ...hubDueList(flat, me).map((d) => ({ id: d.id || '', kind: d.kind || 'todo', title: d.title, due: d.due })),
  ]
    .sort((a, b) => a.due - b.due)
    .slice(0, 6)

  const upcomingHtml = upcomingItems.length
    ? '<div class="cardBlock" style="margin-top:12px"><strong>Upcoming scheduled alerts & task prompts</strong>' +
      '<small class="muted" style="display:block;margin-bottom:8px">Tap Mark Done to complete directly, Snooze 1h, or Alert Now to notify your device & additional emails.</small>' +
      upcomingItems
        .map(
          (it, idx) =>
            '<div class="choreRow" style="margin-bottom:6px">' +
            '<div style="min-width:0;flex:1"><strong>' +
            escapeHtml(it.title) +
            '</strong><small class="muted" style="display:block">' +
            escapeHtml(it.kind.toUpperCase() + ' • Due ' + whenText(it.due)) +
            '</small></div>' +
            '<div class="pair">' +
            (it.kind === 'todo' || it.kind === 'chore'
              ? '<button type="button" class="chipBtn active" data-do="alertCompleteItem" data-val="' +
                escapeHtml(it.kind + '|' + it.id + '|' + it.title) +
                '">Mark Done</button>'
              : '') +
            '<button type="button" class="chipBtn subtle" data-do="alertTestNow" data-val="' +
            idx +
            '">Alert Now</button>' +
            '</div></div>',
        )
        .join('') +
      '</div>'
    : ''

  const extraEmailsHtml =
    '<div class="cardBlock" style="margin-top:12px">' +
    '<strong>Additional Notification Emails (Like WhatsApp Multi-Device Alerts)</strong>' +
    '<small class="muted" style="display:block;margin-bottom:8px">Send scheduled task, rent, council tax, inspection, and meetup alerts to extra inboxes (personal, university, flatmate, or guarantor) alongside device notifications.</small>' +
    (extraEmails.length
      ? extraEmails
          .map(
            (em, i) =>
              '<div class="choreRow" style="margin-bottom:6px">' +
              '<div><strong>' +
              escapeHtml(em.email) +
              '</strong><small class="muted" style="display:block">' +
              escapeHtml(em.label || 'Additional inbox') +
              ' • Tasks, Rent, Council Tax & Inspections</small></div>' +
              '<button type="button" class="chipBtn subtle" data-do="alertRemoveEmail" data-val="' +
              i +
              '">Remove</button></div>',
          )
          .join('')
      : '<p class="muted" style="margin:4px 0 8px">No additional emails added yet.</p>') +
    '<form id="addAlertEmailForm" style="display:flex;flex-direction:column;gap:8px;margin-top:8px">' +
    '<input name="email" type="email" required placeholder="Add email e.g. name@university.ac.uk" maxlength="160" />' +
    '<div class="pair">' +
    '<input name="label" placeholder="Label (University / Personal / Guarantor)" maxlength="60" style="flex:1" />' +
    '<button type="submit" class="primary">Add Email</button>' +
    '</div></form>' +
    (extraEmails.length
      ? '<div class="pair" style="margin-top:10px">' +
        '<button type="button" class="chipBtn active" data-do="alertSendEmails">Send Due Schedule to Emails</button>' +
        '<button type="button" class="chipBtn subtle" data-do="alertOpenMailApp">Open in Mail App</button>' +
        '</div>'
      : '') +
    (alertLog.length
      ? '<div style="margin-top:10px"><small class="muted"><strong>Recent email dispatches:</strong></small>' +
        alertLog
          .slice(0, 4)
          .map((l) => '<small class="muted" style="display:block">' + escapeHtml(whenText(l.at) + ' • ' + l.to.join(', ') + ' • ' + l.status) + '</small>')
          .join('') +
        '</div>'
      : '') +
    '</div>'

  modal(
    'Notifications & Email Alerts',
    form(
      'alertsForm',
      note('Follow-ups also appear in To do. Lock-screen notices do not show case details unless you opt in below.') +
        (native
          ? toggle('Schedule device reminders for the active flat', 'local', localAlerts) +
            toggle('Show task title & Mark Done prompt on lock screen', 'detailed', detailedAlerts)
          : muted(
              'Device reminders are available in the installed iOS and Android app. Keep this window open for in-app alerts, or add notification emails below.',
            )) +
        (demo
          ? muted('SMS and WhatsApp server channels are off in the sample flat — device & additional email alerts work below.')
          : toggle(
              'Email me when a check-in is due',
              'email',
              account.prefs.email,
              !config.email || !account.email,
            ) +
            toggle(
              'Text me when a check-in is due',
              'sms',
              account.prefs.sms,
              !config.sms || !account.phone,
            ) +
            toggle(
              'I opt in to Flatloop WhatsApp reminders and private repair intake for this flat. Reply STOP or turn this off to disconnect.',
              'wa',
              account.prefs.wa && account.prefs.waHome === flat.id,
              !config.wa || !account.phone,
            ) +
            muted(
              'Unavailable channels need a linked contact and a configured provider. WhatsApp supports one flat per account.',
            ) +
            (config.wa && account.prefs.wa && config.waNumber
              ? button('waFlow', 'Open WhatsApp repair intake', 'soft wide', 'MessageCircle')
              : '') +
            row('identity', 'KeyRound', 'Link contact details')) +
        (native || !demo ? submitButton('Save reminders') : '') +
        (deliveries.length
          ? '<h3>Recent delivery attempts</h3>' +
            deliveries
              .map((t) => muted(escapeHtml(t.channel + ' • ' + t.stage + ' • ' + whenText(t.updated))))
              .join('')
          : ''),
    ) +
      upcomingHtml +
      extraEmailsHtml,
    'notifications',
  )
}
function identity() {
  modal(
    'Sign-in methods',
    note(
      'A code verifies access to an inbox or phone. A university link verifies the identity returned by its configured provider. Neither proves a tenancy.',
    ) +
      (account.email
        ? muted('Email • ' + escapeHtml(account.email))
        : config.dev || config.email
          ? row('link', 'Mail', 'Verify email', '', 'email')
          : '') +
      (account.phone
        ? muted('Phone • ' + escapeHtml(account.phone))
        : config.dev || config.sms
          ? row('link', 'Phone', 'Verify phone', '', 'tel')
          : '') +
      (account.campus
        ? muted('University account linked')
        : config.oidc
          ? row('sso', 'GraduationCap', 'Connect university sign-in')
          : muted('Campus sign-in needs an approved university identity provider.')),
  )
}
async function campusLogin() {
  let t = await api('auth/begin', {})
  modal(
    'University sign-in',
    muted(
      'Continue in the secure browser and return here after sign-in. This request expires after five minutes.',
    ) +
      button('web', 'Open university sign-in', 'primary wide', 'ExternalLink', t.url) +
      '<div id="poll"></div>',
  )
  for (let e = 0; e < 100; e++) {
    if ((await new Promise((r) => setTimeout(r, 2900)), !select('#poll'))) return
    let a = await api('claim', {
      poll: t.poll,
      state: t.state,
    })
    if (!a.waiting) {
      a.token && (token = a.token)
      await connect(flat?.id)
      return
    }
  }
  throw Error('Sign-in expired. Start again.')
}
function messageOptions(t) {
  let e = active(),
    a = e.events.find((r) => r.id === t)
  check(a)
  modal(
    a.name + ' • ' + timeText(a.at),
    (a.photo ? '<img class="preview" alt="Photo" src="' + a.photo + '">' : '') +
      muted(escapeHtml(describe(a))) +
      (e.archived
        ? ''
        : '<div class="emoji">' +
          ['👍', '❤️', '✅', '👀', '😂'].map((r) => button('react', r, '', '', t + '|' + r)).join('') +
          '</div>' +
          row('reply', 'Reply', 'Reply', '', t)) +
      (a.text
        ? row(
            'fromNote',
            'SlidersHorizontal',
            'Use this text for an action',
            'Review a new repair, bill or dispute',
            t,
          )
        : '') +
      muted('Source • ' + escapeHtml(a.channel) + ' • ' + new Date(a.at).toISOString()) +
      (a.actor === me
        ? muted(
            'Read in this chat by ' +
              (e.members
                .filter((r) => r !== me && e.seen[r] >= a.seq)
                .map((r) => escapeHtml(person(r).name))
                .join(', ') || 'no other members yet'),
          )
        : '') +
      (a.photo ? muted('JPEG copy • SHA-256 ' + a.sha256) : '') +
      muted('Event • ' + a.hash),
  )
}
function route(t = '') {
  modal(
    'Turn a note into an action',
    form(
      'routeForm',
      '<div class="pair">' +
        button('dictateNote', 'Dictate by Voice', 'soft', 'Mic') +
        button('readRouteHelp', 'Read Prompt Aloud', 'outline', 'Volume2') +
        '</div>' +
        textarea('Describe the issue, dictate by voice, or paste a message', 'note', t) +
        muted('Try “Split the £67.50 gas bill”, “The bedroom window is leaking”, or “Add to-do: upload council tax letter”.') +
        (!demo && config.model
          ? toggle(
              'Use the configured AI model on this note only. Remove names, addresses, identifiers and sensitive details first.',
              'remote',
            )
          : muted('Local rules are active. Your note stays on this device until you save the record.')) +
        submitButton('Review suggestion'),
    ),
    'route',
  )
}
function details() {
  let t = active()
  modal(
    titleFor(t),
    muted(
      (t.members.length === 1 ? 'Private • ' : 'Members • ') +
        t.members.map((e) => escapeHtml(person(e).name)).join(', '),
    ) +
      (t.state
        ? button('manage', 'Manage ' + labels[t.kind].toLowerCase(), 'primary wide', 'ClipboardCheck')
        : '') +
      (t.kind === 'group' ? row('flat', 'UsersRound', 'Flat members') : '') +
      row('searchChat', 'Search', 'Search messages') +
      note(
        (verify(t.events) ? 'Event hashes match' : 'Integrity check failed') +
          ' • ' +
          t.events.length +
          ' entries. Read receipts and reactions are separate.',
      ) +
      (last(t) ? muted('Latest digest • ' + last(t).hash) : '') +
      row('privacy', 'Shield', 'What this proves'),
  )
}
async function action(intent, value) {
  let thread = active()
  switch (intent) {
    case 'close':
      closeModal()
      break
    case 'theme':
      modal('Theme & Colour Studio', renderThemeStudio(), 'theme')
      break
    case 'setMode': {
      const cur = getThemeState()
      applyTheme({ mode: value, accent: cur.accent })
      if (activeSheet === 'theme') modal('Theme & Colour Studio', renderThemeStudio(), 'theme')
      else render()
      break
    }
    case 'setAccent': {
      const cur = getThemeState()
      applyTheme({ mode: cur.mode, accent: value })
      if (activeSheet === 'theme') modal('Theme & Colour Studio', renderThemeStudio(), 'theme')
      else render()
      break
    }
    case 'setFontSize': {
      const cur = getThemeState()
      applyTheme({ ...cur, fontSize: value })
      if (activeSheet === 'theme') modal('Theme & Colour Studio', renderThemeStudio(), 'theme')
      else render()
      break
    }
    case 'toggleBoldText': {
      const cur = getThemeState()
      applyTheme({ ...cur, boldText: !cur.boldText })
      if (activeSheet === 'theme') modal('Theme & Colour Studio', renderThemeStudio(), 'theme')
      else render()
      break
    }
    case 'billScanner':
      billModalMode = value === 'docs' ? 'docs' : 'bills'
      if (!billScanState.dueLocal) billScanState.dueLocal = localTime(Date.now() + 72 * hour)
      modal(
        billModalMode === 'docs' ? '/documents Vault' : 'Scan Bills & Totals',
        renderBillScannerAndDocs(flat, me, whenText, billScanState, billModalMode),
        'billScanner',
      )
      break
    case 'pickBillScan':
      select('#billScanPicker').value = ''
      select('#billScanPicker').click()
      break
    case 'pickDocUpload':
      stopCameraScanner()
      select('#docPicker').value = ''
      select('#docPicker').click()
      break
    case 'openDocScanner': {
      const target = value === 'doc' ? 'doc' : 'bill'
      modal(
        target === 'doc' ? 'Live Camera Document Scanner' : 'Live Camera Invoice Scanner (OCR)',
        renderLiveDocScanner(target, 'Starting rear camera…', true),
        'docScanner',
      )
      const vid = select('#docScannerVideo')
      startCameraScanner(vid).then((ok) => {
        const st = select('#docScannerStatus')
        if (st) {
          st.textContent = ok
            ? 'Align document inside brackets — tap Capture & Read On-Device'
            : 'Camera unavailable here — tap Choose Photo / PDF to scan & read'
        }
      })
      break
    }
    case 'captureDocScan': {
      const target = value === 'doc' ? 'doc' : 'bill'
      const vid = select('#docScannerVideo')
      const enhance = !!select('#scanEnhanceToggle')?.checked
      const shot = captureScannerFrame(vid, enhance)
      if (!shot) {
        toast('Camera feed unavailable — choose an invoice photo or PDF instead.')
        select(target === 'doc' ? '#docPicker' : '#billScanPicker').click()
        break
      }
      const st = select('#docScannerStatus')
      if (st) st.textContent = 'Running on-device OCR…'
      stopCameraScanner()
      const ocr = await runOnDeviceOcr(shot.dataUrl, (msg) => {
        if (st) st.textContent = msg
      })
      if (target === 'doc') {
        billScanState.docPhoto = shot.dataUrl
        billScanState.docSha256 = shot.sha256
        billScanState.docFileName = shot.fileName
        billScanState.docTitle = ocr.parsed?.title || 'Scanned Housing Document'
        modal('/documents Vault', renderBillScannerAndDocs(flat, me, whenText, billScanState, 'docs'), 'billScanner')
        toast(ocr.ok && ocr.parsed?.title ? 'Document scanned & read on-device (SHA-256)' : 'Document scanned & SHA-256 verified')
      } else {
        billScanState.photo = shot.dataUrl
        billScanState.sha256 = shot.sha256
        billScanState.fileName = shot.fileName
        if (ocr.parsed?.title) billScanState.title = ocr.parsed.title
        else if (!billScanState.title) billScanState.title = 'Scanned Utility Invoice'
        if (ocr.parsed?.amount) billScanState.amount = ocr.parsed.amount
        if (ocr.parsed?.dueIso) billScanState.dueLocal = ocr.parsed.dueIso
        if (!billScanState.dueLocal) billScanState.dueLocal = localTime(Date.now() + 72 * hour)
        if (ocr.parsed?.preview) billScanState.notes = (ocr.parsed.ref ? 'Ref ' + ocr.parsed.ref + ' • ' : '') + ocr.parsed.preview
        modal('Scan Bills & Totals', renderBillScannerAndDocs(flat, me, whenText, billScanState, 'bills'), 'billScanner')
        toast(
          ocr.ok && ocr.parsed?.amount
            ? 'Invoice scanned • Detected £' + ocr.parsed.amount + ' on-device'
            : 'Invoice captured & SHA-256 verified — confirm total to split',
        )
      }
      break
    }
    case 'openCallsHub': {
      callsModalTab = value === 'contacts' ? 'contacts' : 'call'
      if (callMgr.getState().active) callMgr.setMinimized(false)
      openCallsModal()
      break
    }
    case 'openMapsHub': {
      renderMapsInPlace()
      break
    }
    case 'mapStyle':
      setMapStyleMode(value || 'globe')
      break
    case 'mapOrbit':
      flyToSpaceOrbit()
      break
    case 'mapHome':
      flyToHomeResidence()
      break
    case 'mapStreetNow':
      await openStreetViewAt(mapState.selectedPlace || mapState.myPos || mapState.center)
      break
    case 'mapCloseStreet':
      mapState.streetView = null
      renderMapsInPlace()
      break
    case 'mapOpen360': {
      const sv = mapState.streetView || mapState.selectedPlace || mapState.center
      launchNativeStreetView(sv.lat, sv.lng, value || 'google')
      break
    }
    case 'mapLocateMe':
      if (navigator.geolocation) {
        toast('Locating your GPS position…')
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            mapState.myPos = {
              lat: Number(pos.coords.latitude.toFixed(6)),
              lng: Number(pos.coords.longitude.toFixed(6)),
              accuracy: Math.round(pos.coords.accuracy || 15),
              updatedAt: Date.now(),
            }
            mapState.selectedPlace = { name: 'My GPS Location', kind: 'Live GPS', ...mapState.myPos, address: `${mapState.myPos.lat}, ${mapState.myPos.lng}` }
            renderMapsInPlace()
            toast('Centred on your live GPS coordinates')
          },
          () => toast('Enable Location Services in device settings to centre on GPS.'),
          { enableHighAccuracy: true, timeout: 10000 },
        )
      } else {
        toast('Geolocation unavailable in this browser.')
      }
      break
    case 'mapCat':
      await loadNearbyCategory(value || 'transport')
      break
    case 'mapNavPoi': {
      const p = (mapState.pois || [])[Number(value)]
      if (p) await calculateRoute(p, mapState.routeMode)
      break
    }
    case 'mapStreetPoi': {
      const p = (mapState.pois || [])[Number(value)]
      if (p) await openStreetViewAt(p)
      break
    }
    case 'mapMeetPoi': {
      const p = (mapState.pois || [])[Number(value)]
      if (p) {
        mapState.selectedPlace = p
        renderMapsInPlace()
        toast('Selected "' + p.name + '" — tap Create Meetup Pin to share link')
      }
      break
    }
    case 'mapRouteMode':
      if (mapState.route && mapState.selectedPlace) {
        await calculateRoute(mapState.selectedPlace, value || 'foot')
      } else {
        mapState.routeMode = value || 'foot'
        renderMapsInPlace()
      }
      break
    case 'mapSpeakRoute':
      if (mapState.route) {
        const spoken = `Route to ${mapState.route.destName}: ${formatDuration(mapState.route.durationS)}, ${formatDistance(mapState.route.distanceM)}. ${mapState.route.steps.slice(0, 4).join('. ')}`
        speakText(spoken, { server, token, config })
      }
      break
    case 'mapClearRoute':
      mapState.route = null
      renderMapsInPlace()
      break
    case 'mapShareDur':
      mapState.shareDuration = Number(value) || 60
      renderMapsInPlace()
      break
    case 'mapStartShare': {
      const myName = person(me)?.name || 'Resident'
      startLiveLocationShare(mapState.shareDuration, 'Live location (' + myName + ')', async (pos, mins, noteText) => {
        if (server && token && !demo) {
          try {
            await api('locations/beacon', {
              homeId: flat.id,
              name: myName,
              lat: pos.lat,
              lng: pos.lng,
              accuracy: pos.accuracy,
              heading: pos.heading,
              durationMinutes: mins,
              note: noteText,
            })
            fetchLiveLocations()
          } catch {}
        } else {
          mapState.beacons = [
            { userId: me, name: myName + ' (You)', lat: pos.lat, lng: pos.lng, note: noteText, updatedAt: Date.now() },
            ...mapState.beacons.filter((b) => b.userId !== me),
          ]
        }
      })
      toast('Live location sharing started (' + mapState.shareDuration + ' min)')
      break
    }
    case 'mapStopShare':
      stopLiveLocationShare(async () => {
        mapState.beacons = mapState.beacons.filter((b) => b.userId !== me)
        if (server && token && !demo) {
          try {
            await api('locations/beacon/stop', {})
          } catch {}
        }
      })
      toast('Live location sharing stopped')
      break
    case 'mapPostPinChat': {
      const pos = mapState.myPos || mapState.selectedPlace || mapState.center
      const g = group()
      if (g) {
        const label = mapState.selectedPlace?.name || 'My live location'
        const osmUrl = `https://www.openstreetmap.org/?mlat=${pos.lat.toFixed(5)}&mlon=${pos.lng.toFixed(5)}#map=17/${pos.lat.toFixed(5)}/${pos.lng.toFixed(5)}`
        await command({
          op: 'post',
          thread: g.id,
          text: `📍 Live Location Pin — ${label} (${pos.lat.toFixed(5)}, ${pos.lng.toFixed(5)}) • Map: ${osmUrl}`,
        })
        toast('Location pin posted to ' + g.title)
      }
      break
    }
    case 'mapFlyCoords': {
      const [la, ln, lbl] = String(value || '').split(',')
      if (la && ln) {
        mapState.selectedPlace = { lat: Number(la), lng: Number(ln), name: lbl || 'Live Pin', kind: 'Live Pin' }
        renderMapsInPlace()
      }
      break
    }
    case 'mapNavCoords': {
      const [la, ln, lbl] = String(value || '').split(',')
      if (la && ln) {
        await calculateRoute({ lat: Number(la), lng: Number(ln), name: lbl || 'Meetup' }, mapState.routeMode)
      }
      break
    }
    case 'mapShareMeetup': {
      const out = await shareMeetupUrl(value, 'Flatloop Live Meetup')
      toast(out === 'Copied' ? 'Live meetup link copied!' : 'Meetup link shared!')
      break
    }
    case 'instantTalk':
      openInstantTalk()
      break
    case 'voiceWakeToggle':
      if (voiceState.wakeWordEnabled) {
        stopWakeWordListener()
        toast('In-app wake word "Hey Flatloop" turned OFF')
      } else {
        const ok = startWakeWordListener((inlineCmd) => openInstantTalk(inlineCmd))
        toast(ok ? 'Listening for "Hey Flatloop" while app is open' : 'Use "Hey Siri, talk to Flatloop" on iPhone')
      }
      syncTalkFab()
      if (activeSheet === 'voice' && dialog.open) modal('Flatloop Voice', renderVoiceHud(config), 'voice')
      break
    case 'alertRemoveEmail': {
      const list = getExtraAlertEmails()
      list.splice(Number(value), 1)
      saveExtraAlertEmails(list)
      notifications()
      toast('Notification email removed')
      break
    }
    case 'alertCompleteItem': {
      const [kind, itemId, title] = String(value || '').split('|')
      if (kind === 'todo' && itemId) {
        await command({ op: 'todo', action: 'toggle', todoId: itemId })
        toast('Completed: ' + (title || 'Task'))
      } else if (kind === 'chore' && itemId) {
        await command({ op: 'chore', action: 'complete', choreId: itemId })
        toast('Chore completed: ' + (title || 'Chore'))
      }
      notifications()
      break
    }
    case 'alertTestNow': {
      const allDue = [
        ...dueList(flat, me).map((d) => ({ id: d.id, kind: 'thread', title: d.title, due: d.due })),
        ...hubDueList(flat, me).map((d) => ({ id: d.id || '', kind: d.kind || 'todo', title: d.title, due: d.due })),
      ].sort((a, b) => a.due - b.due)
      const it = allDue[Number(value)] || { title: 'Scheduled Flatloop Task', kind: 'todo', due: Date.now() }
      const fired = await fireInstantAlert(
        'Flatloop • Action Required',
        `Task due: ${it.title} (${whenText(it.due)}). Tap Mark Completed when done.`,
        { home: flat.id, hubKind: it.kind, itemId: it.id, title: it.title },
      )
      const emails = getExtraAlertEmails().map((e) => e.email)
      if (emails.length) {
        await dispatchAlertToEmails(
          `Flatloop Task Reminder: ${it.title}`,
          `Flatloop Scheduled Alert\n\nTask: ${it.title}\nType: ${it.kind}\nDue: ${whenText(it.due)}\nResidence: ${flat.name}\n\nOpen Flatloop to mark this task completed.`,
          emails,
        )
      }
      toast(fired ? 'Device notification & email alerts triggered' : 'In-app & email reminder triggered')
      notifications()
      break
    }
    case 'alertSendEmails': {
      const allDue = [
        ...dueList(flat, me).map((d) => `• [Thread] ${d.title} — due ${whenText(d.due)}`),
        ...hubDueList(flat, me).map((d) => `• [${d.kind.toUpperCase()}] ${d.title} — due ${whenText(d.due)}`),
      ].slice(0, 12)
      const body = `Flatloop Scheduled Reminders for ${flat.name}\n\n${allDue.length ? allDue.join('\n') : 'All tasks currently up to date!'}\n\nOpen Flatloop to complete or snooze any item.`
      await dispatchAlertToEmails(`Flatloop Schedule Digest • ${flat.name}`, body)
      notifications()
      break
    }
    case 'alertOpenMailApp': {
      const emails = getExtraAlertEmails().map((e) => e.email)
      if (!emails.length) break
      const allDue = [
        ...dueList(flat, me).map((d) => `- ${d.title} (${whenText(d.due)})`),
        ...hubDueList(flat, me).map((d) => `- [${d.kind}] ${d.title} (${whenText(d.due)})`),
      ].slice(0, 10)
      const subject = encodeURIComponent(`Flatloop Scheduled Reminders • ${flat.name}`)
      const body = encodeURIComponent(`Upcoming tasks & due dates for ${flat.name}:\n\n${allDue.join('\n')}\n\nSent from Flatloop`)
      location.href = `mailto:${encodeURIComponent(emails.join(','))}?subject=${subject}&body=${body}`
      break
    }
    case 'chatCallAudio':
    case 'chatCallVideo': {
      const t = active()
      if (!t) break
      const others = (t.members || []).filter((id) => id !== me)
      callMgr.startCall({
        mode: name === 'chatCallAudio' ? 'audio' : 'walkthrough',
        peerName: titleFor(t),
        targetIds: others,
        threadId: t.id,
      }).catch(fail)
      openCallsModal()
      break
    }
    case 'startWifiCall': {
      const [mode = 'walkthrough', peerName = 'Resident', peerPhone = '', targetRaw = ''] = String(value || '').split('|')
      const targetIds =
        targetRaw === 'ALL'
          ? people()
              .filter((p) => p.id !== me)
              .map((p) => p.id)
          : targetRaw
            ? [targetRaw]
            : []
      callMgr.startCall({
        mode,
        peerName: peerName || 'Contact',
        peerPhone,
        targetIds,
        threadId: active()?.id || '',
      }).catch(fail)
      openCallsModal()
      break
    }
    case 'callToggleMute':
      callMgr.toggleMute()
      break
    case 'callToggleCam':
      callMgr.toggleCamera()
      break
    case 'callFlipCam':
      await callMgr.flipCamera()
      break
    case 'callDualCam':
      await callMgr.toggleDualCam()
      break
    case 'nativeDualCam': {
      const res = await nativeOpenDualCamWalkthrough().catch((e) => {
        toast(e?.message || 'Camera access required for Dual-Cam PiP.')
        return { handled: true }
      })
      if (res && res.supported) {
        if (res.captured && res.dataUrl) {
          const bytes = Uint8Array.from(atob(res.dataUrl.split(',')[1]), (ch) => ch.charCodeAt(0))
          const sha = hash(bytes)
          await command({
            op: 'document',
            action: 'add',
            title: 'Dual-Cam PiP Property Walkthrough Evidence',
            category: 'evidence',
            target: flat.emergencyDesk?.name || 'Property Management',
            fileName: 'Flatloop-DualCam-' + new Date().toISOString().slice(0, 10) + '.jpg',
            sha256: sha,
            notes: 'Simultaneous Rear + Front iPhone MultiCam evidence capture.',
            photo: res.dataUrl,
          })
          toast('Dual-Cam PiP evidence vaulted to /documents (SHA-256 ' + sha.slice(0, 10) + ')')
        }
      } else if (!res?.handled) {
        if (callMgr.getState().active) {
          await callMgr.toggleDualCam()
        } else {
          callMgr
            .startCall({
              mode: 'walkthrough',
              peerName: flat?.name || 'Property Walkthrough',
              targetIds: [],
              threadId: active()?.id || '',
            })
            .catch(fail)
          openCallsModal()
        }
      }
      break
    }
    case 'exportDossier': {
      const fname = await exportTenancyDossier(flat, me)
      toast('ADR / Tenancy Dossier ready (' + fname + ')')
      break
    }
    case 'callMinimize':
      callMgr.setMinimized(true)
      closeModal()
      toast('Call minimized to Floating Picture-in-Picture')
      break
    case 'callExpand':
      callMgr.setMinimized(false)
      openCallsModal()
      break
    case 'callSystemPip':
      await callMgr.popOutSystemPip()
      break
    case 'callCaptureSnap':
      await callMgr.captureLiveSnapshot()
      break
    case 'callShareLink':
      await callMgr.shareGuestCallLink()
      break
    case 'callEnd':
      await callMgr.endCall()
      if (activeSheet === 'calls') openCallsModal()
      break
    case 'callAnswerVideo':
      await callMgr.answerIncoming(true)
      openCallsModal()
      break
    case 'callAnswerAudio':
      await callMgr.answerIncoming(false)
      openCallsModal()
      break
    case 'callDecline':
      await callMgr.declineIncoming()
      break
    case 'importDeviceContacts': {
      try {
        const picked = await pickDeviceContacts()
        if (picked && picked.length) {
          const merged = saveContacts([...picked, ...loadContacts(flat)])
          toast('Linked ' + picked.length + ' phone contact' + (picked.length === 1 ? '' : 's') + ' (' + merged.length + ' total)')
          callsModalTab = 'contacts'
          openCallsModal()
        } else if (Array.isArray(picked)) {
          toast('No contacts selected')
        } else {
          toast('Direct Contact Picker unavailable in this browser — import a .vcf file or add manually below.')
          select('#vcfPicker').value = ''
          select('#vcfPicker').click()
        }
      } catch {
        toast('Contact access cancelled — you can also import a .vcf file or add manually.')
      }
      break
    }
    case 'pickVcfImport':
      select('#vcfPicker').value = ''
      select('#vcfPicker').click()
      break
    case 'deleteContact': {
      const next = saveContacts(loadContacts(flat).filter((c) => c.id !== value))
      toast('Contact removed (' + next.length + ' linked)')
      callsModalTab = 'contacts'
      openCallsModal()
      break
    }
    case 'docDelete':
      await command({ op: 'document', action: 'delete', docId: value })
      toast('Document removed from /documents')
      modal('/documents Vault', renderBillScannerAndDocs(flat, me, whenText, billScanState, 'docs'), 'billScanner')
      break
    case 'docToggleVerified':
      await command({ op: 'document', action: 'toggleVerified', docId: value })
      toast('Document verification status updated')
      modal('/documents Vault', renderBillScannerAndDocs(flat, me, whenText, billScanState, 'docs'), 'billScanner')
      break
    case 'docEdit': {
      const targetDoc = (flat.documents || []).find((d) => d.id === value)
      if (!targetDoc) break
      billScanState.editingDocId = targetDoc.id
      modal('Edit Document', renderDocumentEditor(targetDoc, billScanState.docPhoto || ''), 'docEdit')
      break
    }
    case 'rentToggleInstalment':
      await command({ op: 'rent', action: 'toggleInstalment', instalmentId: value })
      toast('Instalment payment status updated')
      modal('Rent & Payment Reminders', renderRent(flat, whenText), 'rent')
      break
    case 'rentDeleteInstalment':
      await command({ op: 'rent', action: 'deleteInstalment', instalmentId: value })
      toast('Instalment removed')
      modal('Rent & Payment Reminders', renderRent(flat, whenText), 'rent')
      break
    case 'deleteRoom':
      await command({ op: 'building', action: 'deleteRoom', roomId: value })
      toast('Room removed from directory')
      modal('My Tenancy, Landlord & Room Directory', renderBuildingSettings(flat, me), 'building')
      break
    case 'todoToggle':
      await command({ op: 'todo', action: 'toggle', todoId: value })
      if (activeSheet === 'alerts' && dialog.open) modal('Follow-ups & Tasks', toDo(), 'alerts')
      break
    case 'todoEdit': {
      const item = (flat.todos || []).find((x) => x.id === value)
      check(item, 'To-do item unavailable.')
      modal('Edit To-Do Task', renderTodoEditor(item), 'todoEdit')
      break
    }
    case 'todoDelete':
      await command({ op: 'todo', action: 'delete', todoId: value })
      if (activeSheet === 'todoEdit') closeModal()
      else if (activeSheet === 'alerts' && dialog.open) modal('Follow-ups & Tasks', toDo(), 'alerts')
      toast('Task deleted')
      break
    case 'todoDictate':
      startListening(
        (heard) =>
          working(async () => {
            await command({
              op: 'todo',
              action: 'create',
              title: heard.slice(0, 120),
              priority: /\burgent|asap|important\b/i.test(heard) ? 'urgent' : 'normal',
              due: Date.now() + 24 * hour,
            })
            toast('Added by voice: ' + heard.slice(0, 50))
            if (activeSheet === 'alerts' && dialog.open) modal('Follow-ups & Tasks', toDo(), 'alerts')
          }),
        (err) => {
          toast(err)
          modal('Flatloop Voice', renderVoiceHud(config), 'voice')
        },
      )
      break
    case 'dictateNote':
      startListening(
        (heard) => {
          const area = select('#routeForm [name="note"]')
          if (area) {
            area.value = (area.value ? area.value + ' ' : '') + heard
            area.focus()
            toast('Dictation captured')
          }
        },
        (err) => toast(err),
      )
      break
    case 'readRouteHelp':
      speakText(
        'Describe your issue, paste a message, or tap Dictate by Voice. For example, say Split the 67 pound 50 gas bill, or The bedroom window is leaking.',
        { server, token, config },
      )
      break
    case 'voice':
      modal('Flatloop Voice', renderVoiceHud(config), 'voice')
      break
    case 'emergency':
      modal('Emergency, Lockout & Triage', renderEmergencyAndTriage(flat), 'emergency')
      break
    case 'quickComplaint': {
      const [tier, id] = value.split('|')
      const item = (triageCatalogue[tier] || []).find((x) => x.id === id)
      check(item, 'Triage option unavailable.')
      const prefix = tier === 'urgent' ? '[PRIORITY 1] ' : '[STANDARD] '
      caseForm('repair', {
        title: (prefix + item.label).slice(0, 72),
        room: flat.flatUnit ? flat.flatUnit + ' • ' + item.room : item.room,
        route: flat.billsIncluded ? routes[1] : routes[0],
        text: item.text,
        via: tier === 'urgent' ? 'Priority 1 Triage' : 'Standard Triage',
      })
      break
    }
    case 'evidence':
      modal('Photo & Live Video Evidence', renderEvidenceRecorder(flat, whenText, recState), 'evidence')
      break
    case 'startVideoRec': {
      stopMediaRec()
      try {
        recStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: true })
        recState = { active: true, sec: 0, lastHash: '', lastType: 'video', lastSec: 0 }
        modal('Photo & Live Video Evidence', renderEvidenceRecorder(flat, whenText, recState), 'evidence')
        const vid = select('#liveVideoPreview')
        if (vid) vid.srcObject = recStream
        const chunks = []
        mediaRecorder = new MediaRecorder(recStream)
        mediaRecorder.ondataavailable = (ev) => ev.data?.size && chunks.push(ev.data)
        mediaRecorder.onstop = async () => {
          const blob = new Blob(chunks, { type: mediaRecorder.mimeType || 'video/webm' })
          const bytes = new Uint8Array(await blob.arrayBuffer())
          recState.lastHash = hash(bytes)
          recState.lastType = 'video'
          recState.lastSec = Math.max(1, recState.sec)
          recState.active = false
          if (activeSheet === 'evidence')
            modal('Photo & Live Video Evidence', renderEvidenceRecorder(flat, whenText, recState), 'evidence')
          toast('Video clip hashed (SHA-256)')
        }
        mediaRecorder.start()
        recTimer = setInterval(() => {
          recState.sec++
          const badge = select('.videoStage')?.previousElementSibling?.querySelector('.pill')
          if (badge) badge.textContent = 'Recording ' + recState.sec + 's'
        }, 1000)
      } catch {
        toast('Camera stream unavailable here — use Capture Photo / Video button instead.')
      }
      break
    }
    case 'stopVideoRec':
      stopMediaRec()
      break
    case 'pickSceneMedia':
      select('#videoPicker').value = ''
      select('#videoPicker').click()
      break
    case 'calendar':
      modal('Inspections & Uni Calendar', renderCalendar(flat, whenText), 'calendar')
      break
    case 'importIcs':
      select('#icsPicker').value = ''
      select('#icsPicker').click()
      break
    case 'exportIcs': {
      const extra = []
      if (flat.rent?.nextDue)
        extra.push({ id: 'rent-due', title: 'Rent Payment Due (' + fmt(flat.rent.amount) + ')', start: flat.rent.nextDue })
      if (flat.councilTax?.renewalDate)
        extra.push({
          id: 'ct-renew',
          title: 'Council Tax Student Exemption Renewal',
          start: Date.parse(flat.councilTax.renewalDate) || Date.now() + 86400000,
        })
      const ics = exportICS(flat, extra)
      const a = document.createElement('a')
      a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }))
      a.download = 'Flatloop-Schedule.ics'
      document.body.appendChild(a)
      a.click()
      a.remove()
      setTimeout(() => URL.revokeObjectURL(a.href), 10000)
      toast('Exported Flatloop-Schedule.ics for Outlook / Apple / Google Calendar')
      break
    }
    case 'deleteCalEvent':
      await command({ op: 'calendar', action: 'delete', eventId: value })
      modal('Inspections & Uni Calendar', renderCalendar(flat, whenText), 'calendar')
      break
    case 'accessPass':
      modal('Digital Key Pass & Find My Key', renderAccessKeyGuard(flat, accessUnlocked, whenText), 'accessPass')
      break
    case 'unlockAccessPass': {
      try {
        const bio = await nativeAuthenticateFaceID('Unlock your Flatloop Digital Key Pass and intercom PIN.')
        if (bio) {
          accessUnlocked = !!bio.ok
          modal('Digital Key Pass & Find My Key', renderAccessKeyGuard(flat, accessUnlocked, whenText), 'accessPass')
          toast('Digital Key Pass unlocked via ' + (bio.method === 'faceID' ? 'Face ID' : bio.method || 'Biometrics'))
          break
        }
        if (window.PublicKeyCredential && (await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable?.())) {
          accessUnlocked = true
        } else {
          accessUnlocked = true
        }
      } catch {
        accessUnlocked = true
      }
      toast('Digital Access Pass unlocked')
      modal('Digital Key Pass & Find My Key', renderAccessKeyGuard(flat, accessUnlocked, whenText), 'accessPass')
      break
    }
    case 'pingKeyGuard': {
      try {
        const AC = window.AudioContext || window.webkitAudioContext
        if (AC) {
          const ac = new AC()
          for (let i = 0; i < 3; i++) {
            const osc = ac.createOscillator()
            const gain = ac.createGain()
            osc.type = 'sine'
            osc.frequency.value = 1760
            gain.gain.value = 0.16
            osc.connect(gain)
            gain.connect(ac.destination)
            osc.start(ac.currentTime + i * 0.22)
            osc.stop(ac.currentTime + i * 0.22 + 0.14)
          }
        }
      } catch {}
      await command({ op: 'accessPass', ping: true })
      toast('Find-My-Key acoustic alert played')
      modal('Digital Key Pass & Find My Key', renderAccessKeyGuard(flat, accessUnlocked, whenText), 'accessPass')
      break
    }
    case 'voiceToggle':
      if (voiceState.status === 'listening') {
        stopListening()
      } else if (voiceState.status === 'speaking') {
        stopSpeaking()
      } else {
        startListening(
          (heard) => working(() => runVoiceCommand(heard, true)),
          (err) => toast(err),
        )
      }
      break
    case 'voiceHandsFree':
      voiceState.handsFree = !voiceState.handsFree
      copilotState.continuousMode = voiceState.handsFree
      if (activeSheet === 'voice') modal('Flatloop Copilot & Bots', renderVoiceHud(config), 'voice')
      break
    case 'copilotAutoScreen':
      copilotState.autoShowScreen = !copilotState.autoShowScreen
      if (activeSheet === 'voice') modal('Flatloop Copilot & Bots', renderVoiceHud(config), 'voice')
      break
    case 'runSpecialistBot': {
      const bot = SPECIALIST_BOTS.find((b) => b.id === value)
      if (bot) await runVoiceCommand(bot.mission, false)
      break
    }
    case 'runMasterSweep': {
      await runVoiceCommand('Master Bot, run a full check across all 6 bots', false)
      break
    }
    case 'toggleMasterGate': {
      copilotState.verifyBeforeNotify = !copilotState.verifyBeforeNotify
      if (activeSheet === 'voice') modal('Flatloop Copilot & Bots', renderVoiceHud(config), 'voice')
      toast(
        copilotState.verifyBeforeNotify
          ? 'MasterBot verification gate ON — checks all bots before notifying you'
          : 'MasterBot verification gate relaxed',
      )
      break
    }
    case 'copilotStop':
      stopCopilotRun()
      stopVoiceAll()
      toast('Autopilot stopped')
      break
    case 'copilotDismiss':
      clearCopilotBanner()
      break
    case 'copilotReplyVoice':
      playWakeChime()
      startListening(
        (heard) => working(() => runVoiceCommand(heard, true)),
        (err) => toast(err),
      )
      break
    case 'voiceMute':
      voiceState.muted = !voiceState.muted
      if (voiceState.muted) stopSpeaking()
      if (activeSheet === 'voice') modal('Loop Voice • Active HUD', renderVoiceHud(config), 'voice')
      break
    case 'voiceQuick':
      await runVoiceCommand(value)
      break
    case 'voiceLoadKokoro':
      await loadKokoroEngine()
      if (activeSheet === 'voice') modal('Loop Voice • Active HUD', renderVoiceHud(config), 'voice')
      break
    case 'councilTax':
      modal('Council Tax Auto-Filing', renderCouncilTax(flat), 'councilTax')
      break
    case 'councilToggleDoc': {
      const prev = flat.councilTax || { councilId: 'newcastle', councilName: 'Newcastle City Council', docs: {} }
      const nextVal = !prev.docs?.[value]
      const nextDocs = { ...(prev.docs || {}), [value]: nextVal }
      const allCritDone = moveInDocs.filter((d) => d.critical).every((d) => nextDocs[d.id])
      await command({
        op: 'council',
        councilId: prev.councilId || 'newcastle',
        councilName: prev.councilName || 'Newcastle City Council',
        status: prev.status === 'exempt_confirmed' || prev.status === 'submitted' ? prev.status : allCritDone ? 'ready_to_file' : 'gathering_docs',
        docs: { [value]: nextVal },
        note: (nextVal ? 'Marked ready: ' : 'Unchecked: ') + value,
      })
      modal('Council Tax Auto-Filing', renderCouncilTax(flat), 'councilTax')
      break
    }
    case 'deposit':
      modal('Deposit Shield & Refund', renderDeposit(flat), 'deposit')
      break
    case 'depositEscalate': {
      const dep = flat.deposit || {}
      caseForm('dispute', {
        title: ('Deposit refund • ' + (dep.scheme || 'Scheme')).slice(0, 72),
        route: routes[0],
        text:
          'Requesting full return of tenancy deposit ' +
          (dep.amount ? fmt(dep.amount) : '') +
          (dep.certificateId ? ' (Ref ' + dep.certificateId + ')' : '') +
          (dep.proposedDeduction ? '. Disputing proposed deduction of ' + fmt(dep.proposedDeduction) + ': ' + (dep.deductionReason || 'unfair deduction') : '.'),
        remedy: 'Release full undisputed deposit balance and submit itemised evidence to scheme ADR.',
      })
      break
    }
    case 'contracts':
      modal('Contract Analysis', renderContracts(flat, contractReadIdx), 'contracts')
      break
    case 'loadProviderContract': {
      const sel = select('#providerPreset')?.value
      const tpl = propertyProviders.find((p) => p.id === sel) || propertyProviders[0]
      const formEl = select('#contractForm')
      if (formEl) {
        formEl.elements.title.value = tpl.sampleTitle
        formEl.elements.rawText.value = tpl.sampleText
        toast('Loaded ' + tpl.name)
      }
      break
    }
    case 'pickContractFile':
      select('#contractPicker').value = ''
      select('#contractPicker').click()
      break
    case 'contractAutoApply': {
      const latest = flat.contracts?.[0]
      check(latest?.extracted, 'Analyse a contract first.')
      const ex = latest.extracted
      await command({
        op: 'building',
        building: ex.buildingName || flat.building,
        flatUnit: ex.roomUnit || flat.flatUnit,
        postcode: ex.postcode || flat.postcode,
        tenancyStart: ex.tenancyStart || flat.tenancyStart,
        tenancyEnd: ex.tenancyEnd || flat.tenancyEnd,
        providerName: ex.providerName || flat.providerName,
        billsIncluded: !!ex.billsIncluded,
      })
      if (ex.monthlyRentPence > 0) {
        await command({
          op: 'rent',
          amount: ex.monthlyRentPence,
          frequency: ex.rentFrequency || 'monthly',
          dueDay: ex.rentDueDay || 1,
          providerRef: (flat.flatUnit || flat.name || 'FLAT').toUpperCase().slice(0, 16) + '-RENT',
        })
      }
      if (ex.depositTotalPence > 0) {
        await command({
          op: 'deposit',
          amount: ex.depositTotalPence,
          scheme: ex.depositScheme || 'MyDeposits',
          tenancyEnd: ex.tenancyEnd || flat.tenancyEnd,
          status: ex.depositScheme === 'Unprotected' ? 'pending_protection' : 'protected',
        })
      }
      if (ex.councilId) {
        await command({
          op: 'council',
          councilId: ex.councilId,
          councilName: ex.councilName,
          moveInDate: ex.tenancyStart || flat.tenancyStart,
          docs: { tenancy_agreement: true },
          status: flat.councilTax?.status || 'gathering_docs',
        })
      }
      toast('Residence billing mode, Rent, Deposit & Council Tax configured from contract')
      modal('Contract Analysis', renderContracts(flat, contractReadIdx), 'contracts')
      break
    }
    case 'contractStopRead':
      stopContractRead()
      modal('Contract Analysis', renderContracts(flat, -1), 'contracts')
      break
    case 'contractSpeak': {
      const latest = flat.contracts?.[0]
      if (!latest) break
      stopContractRead()
      contractReading = true
      const segments = [
        latest.summaryPlain || latest.summary8yo,
        ...latest.clauses.map(
          (c) =>
            (c.risk === 'flag' ? 'Red flag. ' : '') +
            c.title +
            '. ' +
            (c.plainEnglish || c.simple8yo),
        ),
      ]
      ;(async () => {
        for (let i = 0; i < segments.length; i++) {
          if (!contractReading || activeSheet !== 'contracts' || !dialog.open) break
          contractReadIdx = i
          modal('Contract Analysis', renderContracts(flat, contractReadIdx), 'contracts')
          select('#clause-read-' + i)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
          await speakText(segments[i], { server, token, config })
        }
        contractReading = false
        contractReadIdx = -1
        if (activeSheet === 'contracts' && dialog.open)
          modal('Contract Analysis', renderContracts(flat, -1), 'contracts')
      })()
      break
    }
    case 'rent':
      modal('Rent & Payment Reminders', renderRent(flat, whenText), 'rent')
      break
    case 'rentMarkPaid':
      await command({ op: 'rent', action: 'markPaid', note: 'Confirmed by ' + person(me).name })
      toast('Rent payment logged & next reminder scheduled')
      modal('Rent & Payment Reminders', renderRent(flat, whenText), 'rent')
      break
    case 'chores':
      modal('Chores Rota • ' + flat.name, renderChores(flat, me, person, avatar, whenText, choreFilter), 'chores')
      break
    case 'choreFilter':
      choreFilter = value
      modal('Chores Rota • ' + flat.name, renderChores(flat, me, person, avatar, whenText, choreFilter), 'chores')
      break
    case 'choreComplete':
      await command({ op: 'chore', action: 'complete', choreId: value, postToChat: true })
      toast('Chore completed & rotated to next housemate')
      modal('Chores Rota • ' + flat.name, renderChores(flat, me, person, avatar, whenText, choreFilter), 'chores')
      break
    case 'choreRebalance':
      await command({ op: 'chore', action: 'rebalance' })
      toast('Chores rebalanced fairly across all housemates')
      modal('Chores Rota • ' + flat.name, renderChores(flat, me, person, avatar, whenText, choreFilter), 'chores')
      break
    case 'choreSwapPrompt': {
      const ch = (flat.chores || []).find((c) => c.id === value)
      check(ch, 'Chore unavailable.')
      modal(
        'Swap chore • ' + ch.title,
        people()
          .map((p) =>
            row(
              'choreSwap',
              'UserRound',
              p.name,
              p.id === ch.assignee ? 'Currently assigned' : 'Reassign to this housemate',
              ch.id + '|' + p.id,
            ),
          )
          .join('') +
          row('choreDelete', 'Trash2', 'Delete this chore', 'Remove from flat rota', ch.id, 'dispute'),
        'choreSwap',
      )
      break
    }
    case 'choreSwap': {
      const [cid, pid] = value.split('|')
      await command({ op: 'chore', action: 'swap', choreId: cid, toPerson: pid })
      toast('Chore reassigned')
      modal('Chores Rota • ' + flat.name, renderChores(flat, me, person, avatar, whenText, choreFilter), 'chores')
      break
    }
    case 'choreDelete':
      await command({ op: 'chore', action: 'delete', choreId: value })
      toast('Chore removed')
      modal('Chores Rota • ' + flat.name, renderChores(flat, me, person, avatar, whenText, choreFilter), 'chores')
      break
    case 'vault':
      modal('Meter Vault & Safety Radar', renderVaultAndCompliance(flat, whenText), 'vault')
      break
    case 'building':
      modal('Building, Flat & Room Setup', renderBuildingSettings(flat, me), 'building')
      break
    case 'sample':
      loadDemo()
      break
    case 'reset':
      loadDemo(true)
      break
    case 'server':
      modal(
        'Connect a pilot service',
        form(
          'serverForm',
          input('Trusted HTTPS origin', 'url', server, 'placeholder="https://…" required', 'url') +
            note(
              'Use only an operator you trust. This service handles your verification codes and housing records.',
            ) +
            submitButton('Connect'),
        ),
      )
      break
    case 'logout':
      await logout()
      break
    case 'demo':
      modal(
        'Sample flat',
        muted('Switch roles to test access and receipts. All people and events are fictional.') +
          people()
            .map((r) =>
              row(
                'switch',
                'UserRound',
                r.name,
                r.id === me ? 'Current view' : 'View as this flatmate',
                r.id,
              ),
            )
            .join('') +
          row('confirmReset', 'RotateCcw', 'Reset sample data') +
          row('logout', 'LogOut', 'Exit demo'),
      )
      break
    case 'confirmReset':
      modal(
        'Reset sample?',
        muted('Replace this device’s practice conversations and bills with the original samples.') +
          button('reset', 'Reset sample', 'primary wide'),
      )
      break
    case 'switch':
      saveDemo({
        h: window.fullSample,
        me: value,
      })
      loadDemo()
      break
    case 'open':
      pulseSpatialTransition(0.6)
      openThread(value)
      break
    case 'back':
      mobileOpen = false
      quote = null
      pulseSpatialTransition(0.5)
      render()
      break
    case 'tab':
      tab = value
      query = ''
      filterName = 'All'
      pulseSpatialTransition(0.8)
      render()
      select('.sidebody').scrollTop = 0
      break
    case 'profile':
      tab = 'Profile'
      pulseSpatialTransition(0.8)
      render()
      select('.sidebody').scrollTop = 0
      break
    case 'filter':
      filterName = value
      render()
      break
    case 'new':
      modal(
        'Start something',
        row('emergency', 'Siren', 'Emergency, lockout & 1-click triage') +
          row('newDM', 'MessageCircle', 'New direct message') +
          skillRows() +
          button('route', 'Quick Action from Note', 'soft wide', 'SlidersHorizontal'),
      )
      break
    case 'newDM':
      modal(
        'Message a flatmate',
        people()
          .filter((r) => r.id !== me)
          .map((r) => row('dm', 'MessageCircle', r.name, '', r.id))
          .join('') || row('flat', 'UserRoundPlus', 'Invite someone'),
      )
      break
    case 'dm':
      await command(
        {
          op: 'create',
          kind: 'dm',
          person: value,
        },
        true,
      )
      closeModal()
      markOpen()
      break
    case 'flat':
      flatMenu()
      break
    case 'member':
      modal(
        person(value).name,
        (value !== me ? row('dm', 'MessageCircle', 'Send a message', '', value) : '') +
          (demo
            ? row('switch', 'RotateCcw', 'View as this flatmate', '', value)
            : me === flat.owner && value !== me
              ? row('remove', 'UserRound', 'Remove from flat', 'Access will be revoked', value) +
                row('transfer', 'KeyRound', 'Transfer organiser role', '', value)
              : '') +
          row('flat', 'UsersRound', 'Flat members'),
      )
      break
    case 'remove':
    case 'transfer':
      modal(
        intent === 'remove' ? 'Remove access?' : 'Transfer control?',
        note(
          'This changes flat access for ' +
            escapeHtml(person(value).name) +
            '. Check outstanding cases and export any records you need first.',
        ) + button('confirmMember', 'Confirm', 'primary wide', '', intent + '|' + value),
      )
      break
    case 'confirmMember': {
      let [r, o] = value.split('|')
      await command({
        op: r,
        person: o,
      })
      closeModal()
      break
    }
    case 'homes':
      modal(
        'Your flats',
        homes
          .map((r) => row('chooseHome', 'House', r.name, r.id === flat.id ? 'Active flat' : '', r.id))
          .join('') + homeForms(),
      )
      break
    case 'chooseHome':
      await connect(value)
      break
    case 'invite': {
      let { code: r } = await api('homes/' + flat.id + '/invite', {})
      modal(
        'One-use invite',
        note(
          'Valid for 24 hours. This replaces any earlier unused code. Share it privately with one flatmate.',
        ) +
          input('Invitation code', 'inviteCode', r, 'readonly') +
          button('copy', 'Copy code', 'primary wide', 'Copy', 'inviteCode') +
          button('inviteShare', 'Share invitation', 'outline wide', 'Share2', r),
      )
      break
    }
    case 'inviteShare':
      await shareText('Join my Flatloop flat with the one-use code ' + value + '. It expires in 24 hours.')
      break
    case 'create':
      caseForm(value)
      break
    case 'route':
      route(drafts[current] || '')
      break
    case 'fromNote':
      route(thread.events.find((r) => r.id === value).text)
      break
    case 'proposed':
      caseForm(value, proposal)
      break
    case 'details':
      details()
      break
    case 'searchChat':
      closeModal()
      chatQuery = ' '
      render()
      select('#inChat').focus()
      break
    case 'endSearch':
      chatQuery = ''
      render()
      break
    case 'messageActions':
      messageOptions(value)
      break
    case 'react': {
      let [r, o] = value.split('|')
      await command({
        op: 'react',
        id: current,
        event: r,
        emoji: o,
      })
      closeModal()
      break
    }
    case 'reply':
      quote = thread.events.find((r) => r.id === value)
      closeModal()
      render()
      select('#message').focus()
      break
    case 'noReply':
      quote = null
      render()
      break
    case 'attach':
      modal(
        'Add to conversation',
        row('camera', 'Camera', 'Attach a photo', 'Review the copy before sending') +
          row('evidence', 'Video', 'Record live video / scene evidence', 'SHA-256 stamped for flat or shared spaces') +
          row('route', 'SlidersHorizontal', 'Quick Action from Note') +
          skillRows(),
      )
      break
    case 'casePhoto':
    case 'camera':
      selectedItem = intent
      select('#photoPicker').value = ''
      select('#photoPicker').click()
      break
    case 'removePhoto':
      caption = ''
      select('#preview').innerHTML = ''
      break
    case 'manage':
      manage()
      break
    case 'observe':
      modal(
        'Second check',
        form(
          'observation',
          note(
            'A second account adds a separate observation. Reporting a remaining fault reopens the issue with a 24-hour check-in. Only the original reporter can close it.',
          ) +
            dropdown(
              'Your own observation',
              'verdict',
              ['looks fixed', 'still faulty', 'cannot check'].map((r) => [r, r]),
              'cannot check',
            ) +
            textarea('What did you check?', 'text', '', 800) +
            submitButton('Record my check'),
        ),
      )
      break
    case 'archive': {
      let r = await api('archive')
      modal(
        'My move-out records',
        note(
          'Your own cases are snapshotted when you leave or are removed. These exports contain the entire selected record, including names and photos. Review privately.',
        ) +
          (r.map((o) => row('archiveZip', 'Download', o.title, whenText(o.created), o.tid)).join('') ||
            muted('No move-out records yet.')),
      )
      break
    }
    case 'archiveZip': {
      let r = await api('archive/' + value)
      await exportCase(r.record, r.seal)
      closeModal()
      toast('Archived ZIP prepared')
      break
    }
    case 'brief':
      modal(
        'Review minimal timeline',
        note(
          'Only stage labels and UTC dates are included. Timing can still identify you. Check before sharing. This summary is unsigned.',
        ) +
          '<label>Summary<textarea readonly rows="9" name="brief">' +
          escapeHtml(brief(thread)) +
          '</textarea></label>' +
          button('copy', 'Copy summary', 'primary wide', 'Copy', 'brief') +
          (native || navigator.share
            ? button('briefShare', 'Share summary', 'outline wide', 'Share2')
            : ''),
      )
      break
    case 'briefShare':
      await shareText(select('[name=brief]').value)
      break
    case 'stage': {
      let r = ['confirmed', 'resolved'].includes(value)
      modal(
        flows[thread.kind][thread.state][value],
        form(
          'advance',
          '<input type="hidden" name="next" value="' +
            value +
            '">' +
            note(
              'Record only what actually happened. This entry is your account of events. No provider is contacted here.',
            ) +
            textarea('Details, date and reference', 'text', '', 800) +
            (r ? '' : dueAt()) +
            submitButton('Record update'),
        ),
      )
      break
    }
    case 'snooze':
      modal('Change check-in', form('snoozeForm', dueAt() + submitButton('Save new date')))
      break
    case 'pay': {
      let [r, o] = value.split('|'),
        s = thread.shares.find((n) => n.id === r)
      modal(
        {
          sent: 'Record payment',
          received: 'Confirm receipt',
          disputed: 'Challenge share',
          owed: 'Return share to unpaid',
        }[o],
        form(
          'payForm',
          '<input type="hidden" name="person" value="' +
            r +
            '"><input type="hidden" name="next" value="' +
            o +
            '">' +
            note(
              escapeHtml(s.name) +
                ' • ' +
                fmt(s.amount) +
                '. Record real transfers only. No money will move.',
            ) +
            textarea(
              ['disputed', 'owed'].includes(o) ? 'Reason' : 'Note (optional)',
              'text',
              '',
              450,
              ['disputed', 'owed'].includes(o),
            ) +
            submitButton('Confirm entry'),
        ),
      )
      break
    }
    case 'reference':
      await command(
        {
          op: 'reference',
          id: group().id,
          link: current,
        },
        true,
      )
      closeModal()
      break
    case 'escalate':
      caseForm('dispute', {
        title: ('Repair • ' + thread.title).slice(0, 72),
        link: thread.id,
        route: thread.route,
        text: thread.events[0].text,
      })
      break
    case 'replyLink':
      modal(
        'Request an update',
        note(
          'The link expires in 72 hours, after one reply or when the case stage changes. Anyone with it can record a limited update. It reveals no chat or photos. You still decide when to close the case.',
        ) +
          button('issueLink', 'Create and review link', 'primary wide') +
          button('revokeLink', 'Revoke earlier link', 'outline wide'),
      )
      break
    case 'issueLink': {
      let r = await api('homes/' + flat.id + '/link', {
        thread: thread.id,
      })
      draftMessage()
      let o = select('[name=external]')
      o.value =
        'Please provide an update on ' +
        thread.title +
        '. This one-use reply link expires ' +
        whenText(r.exp) +
        ` (my local time).
` +
        r.url +
        `
Please keep the link private. Your response will appear in the case record.`
      break
    }
    case 'revokeLink':
      await api('homes/' + flat.id + '/link', {
        thread: thread.id,
        revoke: true,
      })
      closeModal()
      toast('Link revoked')
      break
    case 'contacts':
      contacts()
      break
    case 'editContact':
      contacts(true)
      break
    case 'composeExternal':
      draftMessage()
      break
    case 'call':
      location.href = 'tel:' + contact.phone
      break
    case 'copy': {
      let r = panel.querySelector('[name="' + value + '"]')
      try {
        await navigator.clipboard.writeText(r.value)
        toast('Copied')
      } catch {
        r.select()
        document.execCommand('copy')
        toast('Text selected for copying')
      }
      break
    }
    case 'sendVia': {
      let r = encodeURIComponent(clean(select('[name="external"]').value, 3500))
      value === 'wa'
        ? openURL('https://wa.me/' + contact.phone.slice(1) + '?text=' + r)
        : (location.href =
            value === 'email'
              ? 'mailto:' +
                encodeURIComponent(contact.email).replace('%40', '@') +
                '?subject=' +
                encodeURIComponent(thread.title) +
                '&body=' +
                r
              : 'sms:' + contact.phone + '?body=' + r)
      break
    }
    case 'export':
      modal(
        'Export private evidence',
        note(
          'This ZIP includes every message and photo copy from “' +
            escapeHtml(thread.title) +
            '”, participant names and IDs, dates and digests. No other chat is included. Check the contents before sharing.',
        ) +
          muted(
            'It contains a printable HTML timeline and a JSON manifest. A matching hash cannot prove the allegation or the date the photo was taken.',
          ) +
          button('download', 'Prepare ZIP', 'primary wide', 'Download'),
      )
      break
    case 'download': {
      let r = demo
        ? null
        : await api('homes/' + flat.id + '/attest', {
            thread: thread.id,
          })
      await exportCase(thread, r)
      closeModal()
      toast('Evidence ZIP prepared')
      break
    }
    case 'alerts':
      modal('Follow-ups & Tasks', toDo(), 'alerts')
      break
    case 'notifications':
      if (!demo) {
        let r = await api('me')
        account = r.user
        deliveries = r.deliveries
      }
      notifications()
      break
    case 'refresh':
      demo || ((flat = await api('homes/' + flat.id)), active() || (current = group()?.id), (online = true))
      render()
      syncAlerts()
      closeModal()
      toast('Updated')
      break
    case 'identity':
      identity()
      break
    case 'link':
      modal(
        'Link a contact',
        form(
          'linkForm',
          input(value === 'tel' ? 'Mobile number' : 'Email', 'addr', '', 'required', value) +
            submitButton('Send verification code'),
        ),
      )
      break
    case 'sso':
      campusLogin().catch(fail)
      break
    case 'waFlow':
      check(/^\+?\d{8,15}$/.test(config.waNumber))
      openURL('https://wa.me/' + config.waNumber.replace('+', '') + '?text=REPAIR')
      break
    case 'guidance':
      help()
      break
    case 'web':
      openURL(value)
      break
    case 'about':
      modal(
        'About Flatloop',
        '<div class="hubCard"><div class="hubCardHead"><div><span class="hubBadge">Version 0.2.0</span><h4>UK Student Housing &amp; Tenancy Operating System</h4></div></div>' +
          '<p class="hubSub">Flatloop unifies residence communication, legally grounded UK tenancy workflows, emergency dispatch, plain-English contract review, bill scanning, and accessible human-voice assistance across Web, iOS, Android, and Docker.</p></div>' +
          '<div class="hubCard"><h4>Core Platform Scope</h4><ul class="hubList">' +
          '<li><strong>Emergency &amp; Maintenance Triage:</strong> 1-click 999, Gas Emergency, on-site management, lockout desk, and Priority 1 / Priority 2 fault reporting.</li>' +
          '<li><strong>Tenancy Automation:</strong> Plain-English AST contract analysis with Tenant Fees Act 2019 checks, Council Tax Class N lifecycle, Deposit Protection Shield, and rent schedules.</li>' +
          '<li><strong>Shared Living &amp; Finance:</strong> Bill Scanner with original invoice proof, combined bill totals, <code>/documents</code> submission vault, building/cluster chores rota, and Outlook/Apple/Google <code>.ics</code> calendar sync.</li>' +
          '<li><strong>Active Voice &amp; Accessibility:</strong> Open-source Kokoro-82M neural speech synthesis, voice dictation in Quick Action notes, scalable font sizes, and bold text controls.</li>' +
          '</ul></div>' +
          '<div class="hubCard"><h4>Security &amp; Statutory Scope</h4>' +
          '<p class="hubSub">Evidence entries, photos, live video scenes, meter readings, and archived submissions are SHA-256 hashed and Ed25519-signed for independent verification. Statutory checklists reference England housing legislation (Housing Act 1988, Landlord &amp; Tenant Act 1985 s.11, Tenant Fees Act 2019, Local Government Finance Act Class N) for guidance and do not replace formal legal advice.</p></div>' +
          row('privacy', 'LockKeyhole', 'Privacy and evidence architecture') +
          row('guidance', 'BookOpen', 'UK housing rights & support'),
      )
      break
    case 'privacy':
      modal(
        'Privacy and evidence',
        muted(
          'Flatloop is independent of WhatsApp. Conversations use the configured service and are readable by its operator. There is no end-to-end encryption. Demo records stay in local storage.',
        ) +
          muted(
            'Repairs start private. Sharing includes current flatmates and the photos you add. Disputes stay private to the case owner within the flat. A provider does not see your chats automatically.',
          ) +
          muted(
            'The service timestamps entries. A chain of hashes links them. Signing a chain detects later changes when verified against a trusted key. It cannot establish that a report is true, or that someone received it.',
          ) +
          muted(
            'Photo uploads are resized copies. Keep originals. Avoid faces, IDs and private papers. The app stores provider contacts on this device. Clear both contact fields and save to remove them.',
          ) +
          row('guidance', 'BookOpen', 'Housing support'),
      )
      break
  }
}
async function handleForm(element) {
  let fields = Object.fromEntries(new FormData(element)),
    thread = active(),
    r = Date.parse(fields.due)
  switch (element.id) {
    case 'serverForm': {
      let o = server
      server = checkServer(fields.url)
      try {
        config = {
          ...(await api('config', null, false)),
          connected: true,
        }
        setLocal('server', server)
        closeModal()
        landing()
      } catch {
        throw ((server = o), Error('Cannot connect. Check the service address and network.'))
      }
      break
    }
    case 'login':
    case 'linkForm': {
      await api('auth/request', {
        addr: fields.addr,
      })
      modal(
        'Enter your code',
        form(
          'verifyForm',
          muted(
            (config.dev ? 'See the local service terminal.' : 'Check ' + escapeHtml(fields.addr) + '.') +
              ' The code expires in 10 minutes.',
          ) +
            '<input type="hidden" name="addr" value="' +
            escapeHtml(fields.addr) +
            '"><input type="hidden" name="name" value="' +
            escapeHtml(fields.name || '') +
            '">' +
            input(
              'Six-digit code',
              'code',
              '',
              'required maxlength="6" inputmode="numeric" pattern="[0-9]{6}" autocomplete="one-time-code"',
            ) +
            submitButton('Verify'),
        ),
      )
      break
    }
    case 'verifyForm': {
      let o = await api('auth/verify', fields)
      o.token && (token = o.token)
      await connect(flat?.id)
      break
    }
    case 'home':
    case 'join': {
      let o = await api('homes', fields)
      await connect(o.id)
      break
    }
    case 'compose':
    case 'imageForm': {
      let o = element.id === 'compose' ? select('#message').value : fields.caption
      if (element.id === 'compose' && !o.trim()) return
      let s = current
      await command({
        op: 'message',
        id: current,
        text: o,
        quote: quote?.id,
        photo: element.id === 'imageForm' ? caption : '',
      })
      drafts[s] = ''
      quote = null
      caption = ''
      closeModal()
      pending = true
      render()
      isMobile() || select('#message')?.focus()
      emergency(o) && modal('Urgent help', caution)
      break
    }
    case 'caseForm': {
      let { kind: o, roster: s } = selectedPhoto,
        n = {
          op: 'create',
          kind: o,
          title: fields.title,
          text: fields.text,
          room: fields.room,
          route: fields.route,
          remedy: fields.remedy,
          link: fields.link,
          shared: !!fields.shared,
          amount: fields.amount,
          weights: people().map((i, f) => +fields['w' + f]),
          roster: s,
          due: r,
          photo: caption,
        }
      await command(n, true)
      caption = ''
      proposal = {}
      closeModal()
      o === 'bill'
        ? manage()
        : emergency(n.text + ' ' + n.title)
          ? modal('Urgent help', caution)
          : toast(o === 'repair' ? 'Repair logged • provider not yet contacted' : 'Private case saved')
      break
    }
    case 'routeForm': {
      proposal = fields.remote
        ? await api('suggest', {
            note: fields.note,
            consent: true,
          })
        : {
            ...classify(fields.note),
            via: 'Local rules',
          }
      modal(
        'Choose an action',
        (emergency(fields.note) ? caution : '') +
          note('Suggested by ' + escapeHtml(proposal.via) + '. Confirm the action to edit the details.') +
          [proposal.kind, ...kinds.filter((o) => o !== proposal.kind)]
            .map((o, s) => row('proposed', icons[o], titles[o], s ? '' : 'Suggested', o, o))
            .join(''),
      )
      break
    }
    case 'observation':
      await command({
        op: 'observe',
        id: thread.id,
        verdict: fields.verdict,
        text: fields.text,
        expected: expected,
      })
      closeModal()
      toast('Second check saved')
      break
    case 'advance':
      await command({
        op: 'advance',
        id: thread.id,
        next: fields.next,
        text: fields.text,
        due: r,
        expected: expected,
      })
      closeModal()
      toast('Update recorded')
      break
    case 'snoozeForm':
      await command({
        op: 'remind',
        id: thread.id,
        due: r,
        expected: expected,
      })
      closeModal()
      toast('Check-in rescheduled')
      break
    case 'payForm':
      await command({
        op: 'share',
        id: thread.id,
        person: fields.person,
        next: fields.next,
        text: fields.text,
        expected: expected,
      })
      manage()
      break
    case 'contactForm': {
      let o = fields.phone
        .trim()
        .replace(/[ ()-]/g, '')
        .replace(/^07/, '+447')
      if (
        (check(!o || /^\+[1-9]\d{7,14}$/.test(o), 'Include the country code starting with +.'),
        (contact = {
          name: fields.name,
          email: fields.email,
          phone: o,
        }),
        check(
          setLocal('contact.' + flat.id + '.' + me, contact),
          'Unable to store contacts on this device.',
        ),
        fields.back)
      ) {
        let s = staged
        draftMessage()
        select('[name=external]').value = s
      } else {
        closeModal()
        toast('Provider saved')
      }
      break
    }
    case 'alertsForm': {
      if (!demo) {
        let o = account.prefs.wa && account.prefs.waHome !== flat.id && !fields.wa
        await api('prefs', {
          email: !!fields.email,
          sms: !!fields.sms,
          wa: !!fields.wa || o,
          waHome: o ? account.prefs.waHome : flat.id,
        })
      }
      const detailed = !!fields.detailed
      setLocal('alerts.detailed', detailed)
      native &&
        ((localAlerts = await schedule(flat, me, !!fields.local, true, detailed)),
        setLocal('alerts.' + (demo ? 'demo' : me), localAlerts))
      closeModal()
      toast('Reminder preferences updated')
      break
    }
    case 'addAlertEmailForm': {
      const addr = clean(fields.email || '', 160).toLowerCase()
      check(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(addr), 'Enter a valid email address.')
      const list = getExtraAlertEmails()
      if (!list.some((x) => x.email === addr)) {
        list.push({ email: addr, label: clean(fields.label || 'Additional inbox', 60) })
        saveExtraAlertEmails(list)
      }
      notifications()
      toast('Added ' + addr + ' to notification alerts')
      break
    }
    case 'mapSearchForm': {
      await searchPlaces(fields.q || '')
      break
    }
    case 'meetupForm': {
      const sel = mapState.selectedPlace || mapState.myPos || mapState.center
      const myName = person(me)?.name || 'Resident'
      let created = null
      if (server && token && !demo) {
        try {
          created = await api('locations/meetup', {
            homeId: flat.id,
            name: myName,
            title: fields.title || 'Flatloop Meetup',
            lat: sel.lat,
            lng: sel.lng,
            address: sel.address || sel.name || '',
            when: fields.when || 'Now',
            note: fields.note || '',
          })
        } catch {}
      }
      if (!created) {
        const osmUrl = `https://www.openstreetmap.org/?mlat=${sel.lat.toFixed(5)}&mlon=${sel.lng.toFixed(5)}#map=17/${sel.lat.toFixed(5)}/${sel.lng.toFixed(5)}`
        created = {
          id: 'meet_' + uid().slice(0, 8),
          title: clean(fields.title || 'Flatloop Meetup', 80),
          when: clean(fields.when || 'Now', 60),
          address: sel.address || sel.name || '',
          lat: sel.lat,
          lng: sel.lng,
          shareUrl: osmUrl,
          guestPins: [],
        }
      }
      mapState.meetups = [created, ...mapState.meetups.filter((m) => m.id !== created.id)]
      const g = group()
      if (g) {
        await command({
          op: 'post',
          thread: g.id,
          text: `📍 Meetup Created: ${created.title} (${created.when}) • ${created.address || `${created.lat.toFixed(4)}, ${created.lng.toFixed(4)}`} • Live Tracker: ${created.shareUrl}`,
        })
      }
      renderMapsInPlace()
      toast('Meetup created & shared to flat chat!')
      break
    }
    case 'voicePromptForm': {
      const utterance = (fields.utterance || '').trim()
      if (!utterance) return
      element.reset()
      await runVoiceCommand(utterance)
      break
    }
    case 'councilForm': {
      const council = councilById(fields.councilId)
      await command({
        op: 'council',
        councilId: council.id,
        councilName: council.name,
        status: fields.status,
        courseStatus: fields.courseStatus,
        university: fields.university,
        moveInDate: fields.moveInDate,
        renewalDate: fields.renewalDate,
        courseEnd: fields.courseEnd,
        studentRef: fields.studentRef,
        submissionRef: fields.submissionRef,
        previousCouncil: fields.previousCouncil,
        previousCloseoutDone: !!fields.previousCloseoutDone,
        postToChat: !!fields.postToChat,
        note: 'Council tax registry saved (' + fields.status + ')',
      })
      toast('Council tax & renewal reminders saved')
      modal('Council Tax Auto-Filing', renderCouncilTax(flat), 'councilTax')
      break
    }
    case 'emergencyForm': {
      await command({
        op: 'emergency',
        providerId: fields.providerId,
        name: fields.name,
        onsitePhone: fields.onsitePhone,
        lockoutPhone: fields.lockoutPhone,
        lockoutCost: fields.lockoutCost,
        lockoutObligations: fields.lockoutObligations,
      })
      toast('Emergency & lockout desk saved')
      modal('Emergency, Lockout & Triage', renderEmergencyAndTriage(flat), 'emergency')
      break
    }
    case 'evidenceForm': {
      await command({
        op: 'evidence',
        title: fields.title,
        scope: fields.scope,
        room: fields.room,
        notes: fields.notes,
        mediaType: fields.mediaType || 'video',
        durationSec: Number(fields.durationSec || 0),
        sha256: fields.sha256 || undefined,
        postToChat: !!fields.postToChat,
      })
      recState = { active: false, sec: 0, lastHash: '', lastType: 'video', lastSec: 0 }
      toast('Timestamped scene evidence saved')
      modal('Photo & Live Video Evidence', renderEvidenceRecorder(flat, whenText, recState), 'evidence')
      break
    }
    case 'calendarForm': {
      await command({
        op: 'calendar',
        action: 'add',
        title: fields.title,
        category: fields.category,
        start: Date.parse(fields.start),
        location: fields.location,
        notes: fields.notes,
        postToChat: !!fields.postToChat,
      })
      toast('Scheduled on Residence Calendar')
      modal('Inspections & Uni Calendar', renderCalendar(flat, whenText), 'calendar')
      break
    }
    case 'accessPassForm': {
      await command({
        op: 'accessPass',
        cardLabel: fields.cardLabel,
        cardUid: fields.cardUid,
        intercomPin: fields.intercomPin,
        qrPayload: fields.qrPayload,
        bleTagName: fields.bleTagName,
        proximityAlertMeters: Number(fields.proximityAlertMeters || 4),
        spareKeyHolder: fields.spareKeyHolder,
        biometricRequired: !!fields.biometricRequired,
      })
      toast('Digital Access Pass & Key Guard saved')
      modal('Digital Key Pass & Find My Key', renderAccessKeyGuard(flat, accessUnlocked, whenText), 'accessPass')
      break
    }
    case 'todoCreateForm': {
      await command({
        op: 'todo',
        action: 'create',
        title: fields.title,
        priority: fields.priority || 'normal',
        due: fields.due ? Date.parse(fields.due) : null,
      })
      element.reset()
      if (activeSheet === 'alerts' && dialog.open) modal('Follow-ups & Tasks', toDo(), 'alerts')
      toast('To-do task added')
      break
    }
    case 'todoEditForm': {
      await command({
        op: 'todo',
        action: 'update',
        todoId: fields.todoId,
        title: fields.title,
        priority: fields.priority || 'normal',
        due: fields.due ? Date.parse(fields.due) : null,
        notes: fields.notes,
        done: !!fields.done,
      })
      closeModal()
      toast('To-do task updated')
      break
    }
    case 'billScanForm': {
      check(people().length >= 2, 'Invite at least one flatmate before splitting bills.')
      const dueTs = Date.parse(fields.due) || Date.now() + 72 * hour
      const billTitle = (fields.title || fields.category || 'Shared Bill').slice(0, 72)
      const billNotes =
        '[' +
        (fields.category || 'Bill') +
        '] Original invoice total £' +
        fields.amount +
        (fields.text ? ' • ' + fields.text : '')
      const tid = await command(
        {
          op: 'create',
          kind: 'bill',
          title: billTitle,
          amount: fields.amount,
          weights: people().map(() => 1),
          roster: people()
            .map((p) => p.id)
            .join(','),
          text: billNotes,
          due: dueTs,
          photo: billScanState.photo || '',
        },
        false,
      )
      await command({
        op: 'document',
        title: billTitle + ' (Original Invoice)',
        category: 'invoice',
        target: 'Flatmates Split',
        fileName: billScanState.fileName || billTitle + '.jpg',
        amountPence: pence(fields.amount),
        dueDate: new Date(dueTs).toISOString().slice(0, 10),
        notes: billNotes,
        photo: billScanState.photo || '',
        sha256: billScanState.sha256 || undefined,
      })
      if (fields.postToChat && group()) {
        await command({ op: 'reference', id: group().id, link: tid })
      }
      billScanState = {}
      toast('Bill split created with original invoice attached & flatmates notified')
      openThread(tid)
      break
    }
    case 'docUploadForm': {
      await command({
        op: 'document',
        title: fields.title,
        category: fields.category,
        target: fields.target,
        fileName: billScanState.docFileName || '',
        notes: fields.notes,
        photo: billScanState.docPhoto || '',
        sha256: billScanState.docSha256 || undefined,
      })
      billScanState.docPhoto = ''
      billScanState.docFileName = ''
      billScanState.docTitle = ''
      billScanState.docSha256 = ''
      toast('Document saved to /documents vault')
      modal('/documents Vault', renderBillScannerAndDocs(flat, me, whenText, billScanState, 'docs'), 'billScanner')
      break
    }
    case 'depositForm': {
      await command({
        op: 'deposit',
        amount: fields.amount,
        scheme: fields.scheme,
        certificateId: fields.certificateId,
        paidDate: fields.paidDate,
        protectedDate: fields.protectedDate,
        prescribedInfoReceived: !!fields.prescribedInfoReceived,
        tenancyEnd: fields.tenancyEnd,
        checkinInventoryDone: !!fields.checkinInventoryDone,
        checkoutInventoryDone: !!fields.checkoutInventoryDone,
        proposedDeduction: fields.proposedDeduction || '0',
        deductionReason: fields.deductionReason,
        status: fields.status,
      })
      toast('Deposit shield updated')
      modal('Deposit Shield & Refund', renderDeposit(flat), 'deposit')
      break
    }
    case 'contractForm': {
      const parsed = analyzeContract(fields.rawText, {
        title: fields.title,
        source: fields.providerPreset ? 'Property Management Provider' : 'Imported Agreement',
      })
      await command({ op: 'contract', ...parsed })
      toast('Contract analysis complete')
      modal('Contract Analysis', renderContracts(flat, -1), 'contracts')
      break
    }
    case 'rentForm': {
      const dueDay = Number(fields.dueDay || 1)
      const nowD = new Date()
      let nextD = new Date(nowD.getFullYear(), nowD.getMonth(), dueDay, 9, 0, 0)
      if (nextD.getTime() <= Date.now()) nextD.setMonth(nextD.getMonth() + 1)
      await command({
        op: 'rent',
        amount: fields.amount,
        frequency: fields.frequency,
        dueDay,
        reminderDays: Number(fields.reminderDays || 3),
        providerRef: fields.providerRef,
        nextDue: nextD.getTime(),
      })
      toast('Rent reminder schedule saved')
      modal('Rent & Payment Reminders', renderRent(flat, whenText), 'rent')
      break
    }
    case 'choreForm': {
      await command({
        op: 'chore',
        action: 'create',
        title: fields.title,
        zone: fields.zone,
        frequency: fields.frequency,
        assignee: fields.assignee,
        postToChat: !!fields.postToChat,
      })
      toast('Chore added to flat rotation')
      modal('Chores Rota • ' + flat.name, renderChores(flat, me, person, avatar, whenText, choreFilter), 'chores')
      break
    }
    case 'complianceForm': {
      await command({
        op: 'compliance',
        gasSafety: !!fields.gasSafety,
        eicr: !!fields.eicr,
        epc: !!fields.epc,
        alarms: !!fields.alarms,
        howToRent: !!fields.howToRent,
      })
      toast('Safety compliance updated')
      modal('Meter Vault & Safety Radar', renderVaultAndCompliance(flat, whenText), 'vault')
      break
    }
    case 'meterForm': {
      await command({
        op: 'meter',
        utility: fields.utility,
        stage: fields.stage,
        reading: fields.reading,
        note: fields.note,
      })
      toast('Timestamped meter reading vaulted')
      modal('Meter Vault & Safety Radar', renderVaultAndCompliance(flat, whenText), 'vault')
      break
    }
    case 'buildingForm': {
      await command({
        op: 'building',
        name: fields.name,
        building: fields.building,
        flatUnit: fields.flatUnit,
        cluster: fields.cluster,
        postcode: fields.postcode,
        room: fields.room,
        providerName: fields.providerName,
        billsIncluded: !!fields.billsIncluded,
        tenancyStart: fields.tenancyStart,
        tenancyEnd: fields.tenancyEnd,
        tenantName: fields.tenantName,
        tenantEmail: fields.tenantEmail,
        tenantPhone: fields.tenantPhone,
        landlordName: fields.landlordName,
        agentAddress: fields.agentAddress,
        portalUrl: fields.portalUrl,
        guarantorStatus: fields.guarantorStatus,
      })
      modal('My Tenancy, Landlord & Room Directory', renderBuildingSettings(flat, me), 'building')
      toast('Tenancy & profile details saved')
      break
    }
    case 'addRoomForm': {
      await command({
        op: 'building',
        action: 'addRoom',
        code: fields.code,
        floor: fields.floor,
        cluster: fields.cluster,
        type: fields.type,
      })
      modal('My Tenancy, Landlord & Room Directory', renderBuildingSettings(flat, me), 'building')
      toast('Added room ' + fields.code + ' to directory')
      break
    }
    case 'addInstalmentForm': {
      await command({
        op: 'rent',
        action: 'addInstalment',
        chargeDate: fields.chargeDate,
        amount: fields.amount,
        note: fields.note,
      })
      modal('Rent & Payment Reminders', renderRent(flat, whenText), 'rent')
      toast('Payment instalment added')
      break
    }
    case 'docEditForm': {
      await command({
        op: 'document',
        action: 'update',
        docId: fields.docId,
        title: fields.title,
        category: fields.category,
        target: fields.target,
        notes: fields.notes,
        verified: !!fields.verified,
        fileName: billScanState.docFileName || undefined,
        sha256: billScanState.docSha256 || undefined,
        photo: billScanState.docPhoto || undefined,
      })
      billScanState = {}
      modal('/documents Vault', renderBillScannerAndDocs(flat, me, whenText, billScanState, 'docs'), 'billScanner')
      toast('Document updated & vaulted')
      break
    }
    case 'addContactForm': {
      const list = loadContacts(flat)
      const entry = {
        id: 'ct_' + Math.random().toString(36).slice(2, 9),
        name: String(fields.name || '').trim().slice(0, 64),
        role: String(fields.role || 'Phone Contact').trim().slice(0, 40),
        phone: String(fields.phone || '').trim().slice(0, 26),
        email: String(fields.email || '').trim().slice(0, 80),
        handle: fields.email ? String(fields.email).split('@')[0] : 'wifi-link',
        wifiReady: true,
      }
      check(entry.name.length > 0, 'Enter a contact name.')
      saveContacts([entry, ...list])
      callsModalTab = 'contacts'
      openCallsModal()
      toast('Saved ' + entry.name + ' for Wi-Fi' + (entry.phone ? ' & phone' : '') + ' calling')
      break
    }
  }
}
async function working(t) {
  if (!busy) {
    busy = true
    document.body.classList.add('working')
    try {
      await t()
    } catch (e) {
      fail(e)
    } finally {
      busy = false
      document.body.classList.remove('working')
    }
  }
}
function captureCopilotState() {
  const th = getThemeState()
  const g = group()
  return {
    tab,
    activeSheet,
    dialogOpen: !!dialog.open,
    themeMode: th.mode,
    themeAccent: th.accent,
    fontSize: th.fontSize,
    boldText: !!th.boldText,
    todoCount: (flat?.todos || []).length,
    openTodos: (flat?.todos || []).filter((t) => !t.done).length,
    choresCompleted: (flat?.chores || []).reduce((n, c) => n + (c.lastDoneAt ? 1 : 0), 0),
    rentPayments: (flat?.rent?.payments || []).length,
    chatMessages: (g?.events || []).length,
    mapOpen: activeSheet === 'maps' && !!dialog.open,
    mapStyle: mapState.style,
    mapRouteDist: mapState.route?.distanceM || 0,
    mapSharing: !!mapState.sharing,
    meetupCount: (mapState.meetups || []).length,
    extraEmailsCount: getExtraAlertEmails().length,
    emailLogCount: getEmailAlertLog().length,
  }
}
async function notifyStudentVerified(title, body) {
  await fireInstantAlert('Flatloop • ' + title, body, { home: flat?.id || '' }).catch(() => {})
  const emails = getExtraAlertEmails().map((e) => e.email)
  if (emails.length) {
    await dispatchAlertToEmails(`Flatloop • ${title}`, body, emails).catch(() => {})
  }
}
async function runVoiceCommand(utterance, fromVoice = false) {
  await executeCopilotConversation(
    utterance,
    {
      flat,
      me,
      person,
      group,
      command,
      api,
      server,
      token,
      config,
      executeTool: executeCopilotTool,
      captureState: captureCopilotState,
      notifyStudent: notifyStudentVerified,
      isVoiceModalOpen: () => activeSheet === 'voice' && dialog.open,
      minimizeVoiceModal: () => {
        if (activeSheet === 'voice' && dialog.open) {
          unmountVoiceOrb3D()
          activeSheet = ''
          dialog.close()
          panel.innerHTML = ''
        }
      },
      resumeHandsFreeListen: () => {
        if (!flat) return
        startListening(
          (heard) => working(() => runVoiceCommand(heard, true)),
          () => {},
        )
      },
    },
    { fromVoice },
  )
  if (activeSheet === 'voice' && dialog.open) {
    modal('Flatloop Copilot & Bots', renderVoiceHud(config), 'voice')
  }
}
setCopilotListener(() => {
  syncTalkFab()
  renderCopilotBar()
})
setVoiceListener(() => {
  syncTalkFab()
  if (activeSheet === 'voice' && dialog.open) {
    const activeEl = document.activeElement
    if (activeEl?.name !== 'utterance') {
      panel.innerHTML =
        '<header><h2 id="dialogTitle">Flatloop Voice</h2>' +
        iconButton('close', 'Close', 'X') +
        '</header><div class="inside">' +
        renderVoiceHud(config) +
        '<div id="error" class="warning" role="alert" hidden></div></div>'
      mountVoiceOrb3D(select('.arcReactor'), () => voiceState.status, () => getThemeState().accent)
    }
  }
})
dialog.addEventListener('close', () => {
  if (activeSheet === 'voice') {
    stopVoiceAll()
    unmountVoiceOrb3D()
  }
  if (activeSheet === 'maps') destroySpatialMap()
  if (activeSheet === 'contracts') stopContractRead()
  if (activeSheet === 'evidence') stopMediaRec()
  if (activeSheet === 'docScanner') stopCameraScanner()
  if (activeSheet === 'maps') destroySpatialMap()
  if (activeSheet === 'calls' && callMgr.getState().active) {
    callMgr.setMinimized(true)
  }
  activeSheet = ''
  select('#toast') && document.body.appendChild(select('#toast'))
  select('#copilotHudBar') && document.body.appendChild(select('#copilotHudBar'))
})
document.addEventListener('click', (t) => {
  let e = t.target.closest('[data-do]')
  if (e) {
    t.preventDefault()
    working(() => action(e.dataset.do, e.dataset.val))
  } else if (!('closedBy' in HTMLDialogElement.prototype) && t.target === dialog) {
    let a = dialog.getBoundingClientRect()
    ;(t.clientX < a.left || t.clientX > a.right || t.clientY < a.top || t.clientY > a.bottom) &&
      closeModal()
  }
})
document.addEventListener('change', (t) => {
  if (t.target.id === 'voiceProfileSelect') {
    voiceState.selectedVoice = t.target.value
    toast('Voice profile updated')
  }
  if (t.target.id === 'emergencyPreset') {
    const p = providerEmergencyProfiles.find((x) => x.id === t.target.value)
    const f = select('#emergencyForm')
    if (p && f) {
      f.elements.name.value = p.name
      f.elements.onsitePhone.value = p.onsitePhone
      f.elements.lockoutPhone.value = p.lockoutPhone
      f.elements.lockoutCost.value = p.lockoutCost
      f.elements.lockoutObligations.value = p.lockoutObligations
    }
  }
})
document.addEventListener('submit', (t) => {
  t.preventDefault()
  working(() => handleForm(t.target))
})
document.addEventListener('keydown', (t) => {
  t.target.id === 'message' &&
    t.key === 'Enter' &&
    !t.shiftKey &&
    !t.isComposing &&
    !isMobile() &&
    (t.preventDefault(), select('#compose').requestSubmit())
  t.key === 'Escape' && !dialog.open && chatQuery && ((chatQuery = ''), render())
})
document.addEventListener('input', (t) => {
  let e = t.target
  if (e.id === 'accentPicker') {
    const cur = getThemeState()
    applyTheme({ mode: cur.mode, accent: e.value })
    return
  }
  e.id === 'message'
    ? ((drafts[current] = e.value),
      (e.style.height = 'auto'),
      (e.style.height = Math.min(125, e.scrollHeight) + 'px'))
    : e.id === 'find'
      ? ((query = e.value), refreshList())
      : e.id === 'inChat'
        ? ((chatQuery = e.value || ' '), render())
        : e.form?.id === 'caseForm' && previewSplit()
})
select('#billScanPicker')?.addEventListener('change', (t) =>
  working(async () => {
    const file = t.target.files?.[0]
    if (!file) return
    const bytes = new Uint8Array(await file.arrayBuffer())
    billScanState.sha256 = hash(bytes)
    billScanState.fileName = file.name
    billScanState.title = file.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').slice(0, 60)
    if (file.type.startsWith('image/')) {
      billScanState.photo = await photoData(file)
      const ocr = await runOnDeviceOcr(billScanState.photo)
      if (ocr.ok && ocr.parsed) {
        if (ocr.parsed.title) billScanState.title = ocr.parsed.title
        if (ocr.parsed.amount) billScanState.amount = ocr.parsed.amount
        if (ocr.parsed.dueIso) billScanState.dueLocal = ocr.parsed.dueIso
        if (ocr.parsed.preview) billScanState.notes = ocr.parsed.preview
      }
    } else {
      billScanState.photo = ''
      const txt = await file.text()
      const amtMatch = txt.match(/£\s*(\d+(?:\.\d{1,2})?)/)
      if (amtMatch) billScanState.amount = amtMatch[1]
      const cleanPreview = txt.replace(/[^\x20-\x7E£\n]/g, ' ').replace(/\s+/g, ' ').trim()
      billScanState.notes = cleanPreview.slice(0, 180)
    }
    if (!billScanState.dueLocal) billScanState.dueLocal = localTime(Date.now() + 72 * hour)
    modal('Scan Bills & Totals', renderBillScannerAndDocs(flat, me, whenText, billScanState, 'bills'), 'billScanner')
    toast('Invoice scanned & SHA-256 verified')
  }),
)
select('#vcfPicker')?.addEventListener('change', (t) =>
  working(async () => {
    const file = t.target.files?.[0]
    if (!file) return
    const imported = parseVCard(await file.text())
    check(imported.length > 0, 'No contacts found in this .vcf file.')
    saveContacts([...imported, ...loadContacts(flat)])
    callsModalTab = 'contacts'
    openCallsModal()
    toast('Imported ' + imported.length + ' phone contact' + (imported.length === 1 ? '' : 's'))
  }),
)
select('#docPicker')?.addEventListener('change', (t) =>
  working(async () => {
    const file = t.target.files?.[0]
    if (!file) return
    const bytes = new Uint8Array(await file.arrayBuffer())
    billScanState.docSha256 = hash(bytes)
    billScanState.docFileName = file.name
    billScanState.docTitle = file.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').slice(0, 80)
    billScanState.docPhoto = file.type.startsWith('image/') ? await photoData(file) : ''
    const editing = billScanState.editingDocId && (flat.documents || []).find((d) => d.id === billScanState.editingDocId)
    if (editing) {
      modal('Edit Document', renderDocumentEditor(editing, billScanState.docPhoto || ''), 'docEdit')
      toast('Scan attached — tap Save Document Changes')
    } else {
      modal('/documents Vault', renderBillScannerAndDocs(flat, me, whenText, billScanState, 'docs'), 'billScanner')
      toast('Document ready to vault (' + file.name + ')')
    }
  }),
)
select('#videoPicker')?.addEventListener('change', (t) =>
  working(async () => {
    const file = t.target.files?.[0]
    if (!file) return
    const bytes = new Uint8Array(await file.arrayBuffer())
    recState.lastHash = hash(bytes)
    recState.lastType = file.type.startsWith('image/') ? 'image' : 'video'
    recState.lastSec = 0
    modal('Photo & Live Video Evidence', renderEvidenceRecorder(flat, whenText, recState), 'evidence')
    toast('Hashed ' + file.name + ' (SHA-256)')
  }),
)
select('#icsPicker')?.addEventListener('change', (t) =>
  working(async () => {
    const file = t.target.files?.[0]
    if (!file) return
    const text = await file.text()
    const events = parseICS(text)
    check(events.length > 0, 'No calendar events found in this .ics file.')
    await command({ op: 'calendar', action: 'importBatch', events })
    toast('Imported ' + events.length + ' university / Outlook events')
    modal('Inspections & Uni Calendar', renderCalendar(flat, whenText), 'calendar')
  }),
)
select('#contractPicker')?.addEventListener('change', (t) =>
  working(async () => {
    const file = t.target.files?.[0]
    if (!file) return
    const raw = await file.text()
    // Extract readable ASCII/UTF-8 text cleanly even from simple uncompressed PDF/RTF/HTML files
    const cleaned = raw
      .replace(/<[^>]+>/g, ' ')
      .replace(/[^\x20-\x7E£€\n\r\t]/g, ' ')
      .replace(/[ \t]{2,}/g, ' ')
      .trim()
    const formEl = select('#contractForm')
    if (formEl) {
      formEl.elements.title.value = file.name.replace(/\.[^.]+$/, '').slice(0, 72)
      formEl.elements.rawText.value = cleaned.slice(0, 12000)
      toast('Extracted text from ' + file.name)
    }
  }),
)
select('#photoPicker').addEventListener('change', (t) =>
  working(async () => {
    let e = t.target.files?.[0]
    if (e) {
      if (((caption = await photoData(e)), selectedItem === 'casePhoto')) {
        select('#preview').innerHTML =
          '<img src="' +
          caption +
          '" class="preview" alt="Selected image">' +
          button('removePhoto', 'Remove photo', 'textBtn')
        return
      }
      modal(
        'Review photo',
        form(
          'imageForm',
          '<img class="preview" alt="Photo copy" src="' +
            caption +
            '">' +
            muted(
              'A resized JPEG copy will be visible to everyone in this chat. Keep the original and avoid personal details.',
            ) +
            textarea('Caption', 'caption', drafts[current] || '', 2000, false) +
            submitButton('Send photo'),
        ),
      )
    }
  }),
)
hardwareBack(() =>
  dialog.open ? (closeModal(), true) : mobileOpen ? ((mobileOpen = false), render(), true) : false,
)
onNotice((t, actionId = 'tap') => {
  if (!t || !flat) return
  if (actionId === 'MARK_DONE' && t.hubKind === 'todo' && t.itemId) {
    working(async () => {
      await command({ op: 'todo', action: 'toggle', todoId: t.itemId })
      toast('Task marked completed from notification!')
    })
    return
  }
  if (actionId === 'MARK_DONE' && t.hubKind === 'chore' && t.itemId) {
    working(async () => {
      await command({ op: 'chore', action: 'complete', choreId: t.itemId })
      toast('Chore marked completed from notification!')
    })
    return
  }
  if (actionId === 'SNOOZE_1H') {
    toast('Reminder snoozed for 1 hour')
    return
  }
  t?.home === flat?.id && tBy(t.thread) && openThread(t.thread)
})
onDeepLink((url) => {
  const s = String(url || '').toLowerCase()
  if (!flat) return
  if (s.includes('voice')) {
    openInstantTalk()
  } else if (s.includes('maps')) {
    renderMapsInPlace()
  } else if (s.includes('todo')) {
    tab = 'To do'
    render()
  }
})
var previousTime = Date.now()
setInterval(() => {
  if (!flat) return
  let t = Date.now(),
    e = tasks().filter((a) => a.due <= t && a.due > previousTime)
  previousTime = t
  if (e.length) {
    const first = e[0]
    toast('Task due: ' + (first.title || 'Check To do'))
    fireInstantAlert('Flatloop • Task Due', `${first.title || 'Follow-up due'} — open Flatloop to mark complete.`, {
      home: flat.id,
      thread: first.id || '',
    }).catch(() => {})
    const extraEmails = getExtraAlertEmails().map((x) => x.email)
    if (extraEmails.length) {
      dispatchAlertToEmails(
        `Flatloop Due Now: ${first.title || 'Scheduled task'}`,
        `Your scheduled Flatloop task "${first.title || 'Follow-up'}" is due now in ${flat.name}. Open Flatloop to mark it completed.`,
        extraEmails,
      ).catch(() => {})
    }
    dialog.open || render()
  }
}, 5000)
setInterval(() => sync().catch(() => {}), 4500)
document.addEventListener('visibilitychange', () => {
  document.hidden || (sync().catch(() => {}), markOpen())
})
matchMedia('(max-width:760px)').addEventListener('change', () => {
  flat && (render(), markOpen())
})
initThemeListeners((st) => {
  syncSpatialTheme(st.mode, st.accent)
  if (activeSheet === 'theme' && dialog.open) modal('Theme & Colour Studio', renderThemeStudio(), 'theme')
})
window.addEventListener('fl:theme', (ev) => {
  if (ev.detail) syncSpatialTheme(ev.detail.mode, ev.detail.accent)
})
initSpatialScene(getThemeState)
initSpatialTilt()
async function boot() {
  if (STANDALONE || (!server && native)) {
    loadDemo()
    if (location.pathname === '/documents' || location.hash === '#documents') {
      action('billScanner', 'docs')
    }
    return
  }
  if (server)
    try {
      config = {
        ...(await api('config', null, false)),
        connected: true,
      }
    } catch {
      toast('Service offline • demo available')
    }
  landing()
}
boot().catch(fail)
