import {
  dueList,
  check,
  status,
  fmt,
  verify,
  view,
  act,
  uid,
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
import { icon, mark, houseArt } from './art.js'
import { sample } from './sample.js'
import {
  native,
  escapeHtml,
  openURL,
  shareText,
  hardwareBack,
  onNotice,
  schedule,
  photoData,
  describe,
  exportCase,
} from './platform.js'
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
  demoTag = () => (demo ? button('demo', 'Demo', 'demo') : ''),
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
function modal(t, e) {
  dialog.open || (previousFocus = document.activeElement)
  panel.innerHTML =
    '<header><h2 id="dialogTitle">' +
    escapeHtml(t) +
    '</h2>' +
    iconButton('close', 'Close', 'X') +
    '</header><div class="inside">' +
    e +
    '<div id="error" class="warning" role="alert" hidden></div></div>'
  dialog.open || dialog.showModal()
  dialog.scrollTop = 0
}
function closeModal() {
  dialog.open && dialog.close()
  select('#toast') && document.body.appendChild(select('#toast'))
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
  let t = flat.id + me + localAlerts + JSON.stringify(tasks().map((e) => [e.id, e.due]))
  t !== alertSignature &&
    ((alertSignature = t), schedule(flat, me, localAlerts).catch((e) => toast(e.message)))
}
function landing() {
  let t = !!server && config.connected
  root.className = 'welcome'
  root.innerHTML =
    '<div class="welcomeBox">' +
    brand() +
    '<div class="hero welcomeHero">' +
    houseArt +
    '<h1>One chat.<br>Your whole flat.</h1></div><h2>Sign in</h2>' +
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
    button('sample', 'Explore the sample flat', 'soft wide', 'House') +
    muted('Sample data stays on this device. Use fictional details only.') +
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
      .reduce((a, r) => a + r.amount, 0)
  return button(
    'flat',
    houseArt +
      '<span class="hname">' +
      escapeHtml(flat.name) +
      icon('ChevronDown', 15) +
      '</span><span class="sub">' +
      people().length +
      ' member' +
      (people().length === 1 ? '' : 's') +
      '</span><span class="totals">' +
      t +
      ' open repair' +
      (t === 1 ? '' : 's') +
      ' <i></i> ' +
      fmt(e) +
      ' to pay</span>',
    'hero',
  )
}
var tabs = [
  ['Chats', 'MessagesSquare'],
  ['To do', 'ListChecks'],
  ['Skills', 'LayoutGrid'],
  ['Profile', 'UserRound'],
]
function nav() {
  return (
    '<nav>' +
    tabs
      .map(([t, e]) =>
        button(
          'tab',
          icon(e, 22) +
            '<span>' +
            t +
            '</span>' +
            (t === 'To do' && tasks().some((a) => a.due <= Date.now()) ? '<i></i>' : ''),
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
  return (
    '<header class="brandbar">' +
    brand() +
    demoTag() +
    '<span class="grow"></span>' +
    iconButton('alerts', 'Follow-ups and alerts', 'Bell') +
    button('profile', avatar(me, 'mini'), 'self') +
    '</header>' +
    '<div class="sidebody">' +
    (tab === 'Chats'
      ? '<div class="mobile">' +
        banner() +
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
        tab +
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
  return (
    muted('Personal check-ins, in your local time. These dates are reminders you choose.') +
    upcoming(999) +
    row('notifications', 'BellRing', 'Manage reminders', 'Device and connected channels') +
    row('refresh', 'RefreshCw', 'Check for updates')
  )
}
function upcoming(t) {
  return (
    tasks()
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
      .join('') || muted('You’re all caught up.')
  )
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
function skills() {
  return (
    muted('Choose an action or start with a note. Review the details before anything is saved.') +
    button('route', 'Turn a note into an action', 'primary wide', 'Sparkles') +
    skillRows() +
    row('newDM', 'MessageCircle', 'Message a flatmate') +
    row('contacts', 'ContactRound', 'Contact a provider') +
    row('guidance', 'BookOpen', 'Find housing support', 'England • Newcastle') +
    caution
  )
}
function profile() {
  return (
    '<div class="profile">' +
    avatar(me) +
    '<div><b>' +
    escapeHtml(person(me).name) +
    '</b><small>' +
    (demo ? 'Sample account' : account.campus ? 'Campus sign-in linked' : 'Verified contact') +
    '</small></div></div>' +
    banner() +
    row('flat', 'UsersRound', 'Manage flat', 'Members and access') +
    row('contacts', 'ContactRound', 'Provider contacts', 'Stored on this device') +
    row('notifications', 'BellRing', 'Notifications') +
    (demo
      ? row('demo', 'RotateCcw', 'Demo controls', 'Switch flatmates or reset data')
      : row('identity', 'GraduationCap', 'Sign-in methods', 'Email, phone and campus access') +
        row('homes', 'House', 'Switch or add a flat') +
        row('archive', 'FileDown', 'My move-out records')) +
    row('privacy', 'LockKeyhole', 'Privacy and evidence') +
    row('logout', 'LogOut', demo ? 'Exit demo' : 'Sign out') +
    muted('Flatloop 0.1 • Pilot build')
  )
}
function overview() {
  return (
    '<div class="heading"><h2>Flat overview</h2>' +
    iconButton('flat', 'Manage flat', 'Settings2') +
    '</div>' +
    banner() +
    '<div class="memberstrip">' +
    people()
      .slice(0, 5)
      .map((t) => button('member', avatar(t.id, 'mini'), '', '', t.id))
      .join('') +
    '<span class="grow"></span>' +
    button('flat', 'Members', 'textBtn') +
    '</div><div class="divider"></div><div class="heading"><h3>Up next</h3>' +
    button('alerts', 'View all', 'textBtn') +
    '</div>' +
    upcoming(3) +
    '<div class="divider"></div><h3>Quick actions</h3>' +
    skillRows() +
    button('route', 'Use a note', 'soft wide', 'Sparkles')
  )
}
function render() {
  if (!flat) return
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
  modal(
    'Notifications',
    form(
      'alertsForm',
      note('Follow-ups also appear in To do. Lock-screen notices do not show case details.') +
        (native
          ? toggle('Schedule device reminders for the active flat', 'local', localAlerts)
          : muted(
              'Device reminders are available in the installed iOS and Android app. Keep this window open for in-app reminders.',
            )) +
        (demo
          ? muted('Email, SMS and WhatsApp are off in the sample flat.')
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
    ),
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
            'Sparkles',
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
      textarea('Describe the issue or paste a message', 'note', t) +
        muted('Try “Split the £67.50 gas bill” or “The bedroom window is leaking”.') +
        (!demo && config.model
          ? toggle(
              'Use the configured AI model on this note only. Remove names, addresses, identifiers and sensitive details first.',
              'remote',
            )
          : muted('Local rules are active. Your note stays on this device until you save the record.')) +
        submitButton('Review suggestion'),
    ),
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
      openThread(value)
      break
    case 'back':
      mobileOpen = false
      quote = null
      render()
      break
    case 'tab':
      tab = value
      query = ''
      filterName = 'All'
      render()
      select('.sidebody').scrollTop = 0
      break
    case 'profile':
      tab = 'Profile'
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
        row('newDM', 'MessageCircle', 'New direct message') +
          skillRows() +
          button('route', 'Use a note', 'soft wide', 'Sparkles'),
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
          row('route', 'Sparkles', 'Use a note') +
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
      modal('Follow-ups', toDo())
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
      native &&
        ((localAlerts = await schedule(flat, me, !!fields.local, true)),
        setLocal('alerts.' + (demo ? 'demo' : me), localAlerts))
      closeModal()
      toast('Reminder preferences updated')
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
document.addEventListener('click', (t) => {
  let e = t.target.closest('[data-do]')
  if (e) {
    t.preventDefault()
    working(() => action(e.dataset.do, e.dataset.val))
  } else if (t.target === dialog) {
    let a = dialog.getBoundingClientRect()
    ;(t.clientX < a.left || t.clientX > a.right || t.clientY < a.top || t.clientY > a.bottom) &&
      closeModal()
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
onNotice((t) => {
  t?.home === flat?.id && tBy(t.thread) && openThread(t.thread)
})
var previousTime = Date.now()
setInterval(() => {
  if (!flat) return
  let t = Date.now(),
    e = tasks().filter((a) => a.due <= t && a.due > previousTime)
  previousTime = t
  e.length && (toast('A follow-up is due. Check To do.'), dialog.open || render())
}, 5000)
setInterval(() => sync().catch(() => {}), 4500)
document.addEventListener('visibilitychange', () => {
  document.hidden || (sync().catch(() => {}), markOpen())
})
matchMedia('(max-width:760px)').addEventListener('change', () => {
  flat && (render(), markOpen())
})
async function boot() {
  if (STANDALONE || (!server && native)) {
    loadDemo()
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
