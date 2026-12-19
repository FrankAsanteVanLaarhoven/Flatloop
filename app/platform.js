import { Capacitor } from '@capacitor/core'
import { App } from '@capacitor/app'
import { LocalNotifications } from '@capacitor/local-notifications'
import { Share } from '@capacitor/share'
import { Browser } from '@capacitor/browser'
import { Filesystem, Directory } from '@capacitor/filesystem'
import { strToU8, zipSync } from 'fflate'
import { check, dueList, status, fmt, verify, hash } from '../shared/core.mjs'
var native = Capacitor.isNativePlatform(),
  escapeHtml = (t) =>
    String(t ?? '').replace(
      /[&<>"']/g,
      (e) =>
        ({
          '&': '&amp;',
          '<': '&lt;',
          '>': '&gt;',
          '"': '&quot;',
          "'": '&#39;',
        })[e],
    ),
  openURL = (t) =>
    native && t.startsWith('https:')
      ? Browser.open({
          url: t,
        })
      : window.open(t, '_blank', 'noopener,noreferrer')
async function shareText(t) {
  return native
    ? Share.share({
        text: t,
      })
    : navigator.share
      ? navigator.share({
          text: t,
        })
      : (await navigator.clipboard.writeText(t), 'Copied')
}
function hardwareBack(t) {
  native &&
    App.addListener('backButton', () => {
      t() || App.minimizeApp()
    })
}
function onNotice(t) {
  native &&
    LocalNotifications.addListener('localNotificationActionPerformed', (e) => t(e.notification.extra))
}
var queued = Promise.resolve()
function schedule(data, actorId, enabled, ask = false) {
  queued = queued
    .catch(() => {})
    .then(async () => {
      if (!native) return false
      let o = (await LocalNotifications.getPending()).notifications
      if (
        (o.length &&
          (await LocalNotifications.cancel({
            notifications: o.map(({ id: i }) => ({
              id: i,
            })),
          })),
        !enabled || !data)
      )
        return false
      let s = ask
        ? await LocalNotifications.requestPermissions()
        : await LocalNotifications.checkPermissions()
      check(s.display === 'granted', 'Allow notifications in device settings.')
      let n = dueList(data, actorId)
        .filter((i) => i.due > Date.now() + 1000)
        .slice(0, 48)
        .map((i, f) => ({
          id: 100 + f,
          title: 'Flatloop',
          body: 'A follow-up is due. Open the app to review.',
          schedule: {
            at: new Date(i.due),
          },
          extra: {
            home: data.id,
            thread: i.id,
          },
        }))
      n.length &&
        (await LocalNotifications.schedule({
          notifications: n,
        }))
      return true
    })
  return queued
}
async function photoData(t) {
  check(t && t.type.startsWith('image/') && t.size <= 16000000, 'Choose an image under 16 MB.')
  let e = new Image(),
    a = URL.createObjectURL(t)
  try {
    e.src = a
    await e.decode()
    let r = document.createElement('canvas'),
      o = Math.min(1, 1500 / Math.max(e.naturalWidth, e.naturalHeight))
    for (let s = 0; s < 4; s++) {
      r.width = Math.max(1, Math.floor(e.naturalWidth * o))
      r.height = Math.max(1, Math.floor(e.naturalHeight * o))
      let n = r.getContext('2d')
      n.fillStyle = '#fff'
      n.fillRect(0, 0, r.width, r.height)
      n.drawImage(e, 0, 0, r.width, r.height)
      let i = r.toDataURL('image/jpeg', 0.83)
      if (i.length < 960000) return i
      o *= 0.7
    }
    throw Error('Use a smaller photo.')
  } finally {
    URL.revokeObjectURL(a)
  }
}
function describe(t) {
  return t.type === 'observation'
    ? 'Second check • ' + t.verdict + ' • ' + t.text
    : t.type === 'stage'
      ? status[t.state] + ' • ' + t.text
      : t.type === 'share'
        ? t.party + ' • ' + fmt(t.amount) + ' • ' + t.share + (t.text ? ' • ' + t.text : '')
        : t.text || (t.photo ? 'Photo added' : 'Record created')
}
async function exportCase(record, seal) {
  check(verify(record.events) && record.events.length, 'Unable to confirm the event history.')
  seal &&
    check(
      JSON.parse(seal.payload).head === record.events.at(-1).hash,
      'Case changed. Refresh before exporting.',
    )
  let events = record.events,
    files = {},
    stamp = seal
      ? 'Server-signed event head • verify against a trusted public key'
      : 'Sample data • unsigned device copy',
    rows = events
      .map((l) => {
        let d = 'photo-' + l.seq + '.jpg'
        if (l.photo) {
          let u = Uint8Array.from(atob(l.photo.split(',')[1]), (p) => p.charCodeAt(0))
          check(hash(u) === l.sha256, 'Photo digest mismatch.')
          files[d] = u
        }
        return (
          '<article><small>#' +
          l.seq +
          ' · ' +
          new Date(l.at).toISOString() +
          ' · ' +
          escapeHtml(l.name) +
          ' · ' +
          escapeHtml(l.channel) +
          '</small><p>' +
          escapeHtml(describe(l)) +
          '</p>' +
          (l.due ? '<p>Next check ' + new Date(l.due).toISOString() + '</p>' : '') +
          (l.photo ? '<img src="' + d + '"><small>JPEG copy · SHA-256 ' + l.sha256 + '</small>' : '') +
          '<small>Event ' +
          l.hash +
          '</small></article>'
        )
      })
      .join(''),
    documentText =
      `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; img-src 'self' file:"><title>Flatloop | Case record</title><style>body{font:16px/1.55 system-ui;color:#0f172a;margin:5% auto;max-width:760px;padding:20px}article{padding:18px 0;border-top:1px solid #cbd5e1;break-inside:avoid}p{white-space:pre-wrap;overflow-wrap:anywhere}small{display:block;color:#475569;overflow-wrap:anywhere}img{max-width:100%;max-height:340px}h1{overflow-wrap:anywhere}</style><b>FLATLOOP / ` +
      escapeHtml(record.kind.toUpperCase()) +
      '</b><h1>' +
      escapeHtml(record.title) +
      '</h1><p>' +
      escapeHtml(
        [
          status[record.state],
          record.room,
          record.route,
          record.remedy,
          record.total ? fmt(record.total) : '',
          record.link ? 'Related repair ID ' + record.link : '',
        ]
          .filter(Boolean)
          .join(' · '),
      ) +
      '</p><p>' +
      stamp +
      '. Participant statements only. Times show entry time in UTC. The record does not establish delivery, liability, payment or physical condition. Retain original files separately.</p>' +
      rows +
      '<p>Read receipts and reactions are excluded. The signed object covers the JSON event chain only. Check the manifest before relying on this rendering.</p></html>'
  files['record.html'] = strToU8(documentText)
  files['manifest.json'] = strToU8(
    JSON.stringify(
      {
        events: events,
        seal: seal,
      },
      null,
      2,
    ),
  )
  let i = zipSync(files, {
      level: 4,
    }),
    f = 'Flatloop-' + record.kind + '-' + record.id.slice(0, 8) + '.zip'
  if (native) {
    let l = ''
    for (let u = 0; u < i.length; u += 16384) l += String.fromCharCode(...i.subarray(u, u + 16384))
    let { uri: d } = await Filesystem.writeFile({
      path: f,
      data: btoa(l),
      directory: Directory.Cache,
    })
    await Share.share({
      title: 'Private case record',
      files: [d],
    })
  } else {
    let l = document.createElement('a')
    l.href = URL.createObjectURL(
      new Blob([i], {
        type: 'application/zip',
      }),
    )
    l.download = f
    document.body.appendChild(l)
    l.click()
    l.remove()
    setTimeout(() => URL.revokeObjectURL(l.href), 15000)
  }
}
function nativePlugin() {
  return typeof window !== 'undefined' ? window.Capacitor?.Plugins?.FlatloopNative || null : null
}
async function nativeCapabilities() {
  const p = nativePlugin()
  if (!p?.capabilities) return { ios: false, contactsPicker: false, biometrics: false, multiCam: false }
  try {
    return await p.capabilities()
  } catch {
    return { ios: false, contactsPicker: false, biometrics: false, multiCam: false }
  }
}
async function nativePickContacts() {
  const p = nativePlugin()
  if (!p?.pickContacts) return null
  return p.pickContacts()
}
async function nativeAuthenticateFaceID(reason = 'Unlock Flatloop secure access and documents') {
  const p = nativePlugin()
  if (!p?.authenticateFaceID) return null
  return p.authenticateFaceID({ reason })
}
async function nativeOpenDualCamWalkthrough() {
  const p = nativePlugin()
  if (!p?.openDualCamWalkthrough) return null
  return p.openDualCamWalkthrough()
}
export {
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
  nativeCapabilities,
  nativePickContacts,
  nativeAuthenticateFaceID,
  nativeOpenDualCamWalkthrough,
}
