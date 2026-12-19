import { icon } from './art.js'
import { escapeHtml, shareText, nativePickContacts } from './platform.js'
import { hash } from '../shared/core.mjs'

const CONTACTS_KEY = 'fl.contacts.v1'

export function loadContacts(flat) {
  try {
    const saved = JSON.parse(localStorage.getItem(CONTACTS_KEY) || 'null')
    if (Array.isArray(saved) && saved.length) return saved
  } catch {}
  const seeded = []
  if (flat?.emergencyDesk?.name) {
    seeded.push({
      id: 'ct_mgmt',
      name: flat.emergencyDesk.name,
      role: 'Property Management',
      phone: flat.emergencyDesk.officePhone || '',
      email: flat.emergencyDesk.email || '',
      handle: 'management',
      wifiReady: true,
    })
  }
  seeded.push({
    id: 'ct_family',
    name: 'Emergency Family Contact',
    role: 'Family / Guarantor',
    phone: '',
    email: '',
    handle: 'wifi-link',
    wifiReady: true,
  })
  return seeded
}

export function saveContacts(list) {
  try {
    localStorage.setItem(CONTACTS_KEY, JSON.stringify(list.slice(0, 120)))
  } catch {}
  return list
}

export function parseVCard(text) {
  const cards = String(text || '').split(/BEGIN:VCARD/i).slice(1)
  const out = []
  for (const raw of cards) {
    const fn = raw.match(/^FN[^:]*:(.+)$/im)?.[1]?.trim()
    const n = raw.match(/^N[^:]*:([^;]*);([^;]*)/im)
    const name = fn || (n ? `${n[2]} ${n[1]}`.trim() : '')
    if (!name) continue
    const phone = raw.match(/^TEL[^:]*:(.+)$/im)?.[1]?.trim() || ''
    const email = raw.match(/^EMAIL[^:]*:(.+)$/im)?.[1]?.trim() || ''
    const org = raw.match(/^ORG[^:]*:([^;\r\n]+)/im)?.[1]?.trim() || ''
    out.push({
      id: 'ct_' + Math.random().toString(36).slice(2, 9),
      name: name.slice(0, 64),
      role: org ? org.slice(0, 40) : 'Phone Contact',
      phone: phone.replace(/[^\d+\s()-]/g, '').slice(0, 26),
      email: email.slice(0, 80),
      handle: email ? email.split('@')[0] : 'wifi-link',
      wifiReady: true,
    })
  }
  return out
}

export async function pickDeviceContacts() {
  const nativeRes = await nativePickContacts().catch(() => null)
  if (nativeRes) {
    if (nativeRes.cancelled) return []
    return (nativeRes.contacts || [])
      .map((c) => ({
        id: 'ct_' + Math.random().toString(36).slice(2, 9),
        name: String(c.name || 'Contact').slice(0, 64),
        role: String(c.role || 'iPhone Contact').slice(0, 40),
        phone: String(c.phone || '').slice(0, 26),
        email: String(c.email || '').slice(0, 80),
        handle: c.email ? String(c.email).split('@')[0] : 'wifi-link',
        wifiReady: true,
      }))
      .filter((c) => c.name)
  }
  if (navigator.contacts && typeof navigator.contacts.select === 'function') {
    const props = ['name', 'tel', 'email']
    const picked = await navigator.contacts.select(props, { multiple: true })
    return (picked || [])
      .map((c) => ({
        id: 'ct_' + Math.random().toString(36).slice(2, 9),
        name: String(c.name?.[0] || 'Contact').slice(0, 64),
        role: 'Phone Contact',
        phone: String(c.tel?.[0] || '').slice(0, 26),
        email: String(c.email?.[0] || '').slice(0, 80),
        handle: c.email?.[0] ? String(c.email[0]).split('@')[0] : 'wifi-link',
        wifiReady: true,
      }))
      .filter((c) => c.name)
  }
  return null
}

function fmtTimer(sec) {
  const m = String(Math.floor(sec / 60)).padStart(2, '0')
  const s = String(sec % 60).padStart(2, '0')
  return `${m}:${s}`
}

export function createCallManager({
  getServer,
  getToken,
  getActor,
  getFlat,
  getIceServers,
  onToast,
  onUpdate,
  onIncoming,
  onEvidenceSnapshot,
}) {
  let state = {
    active: false,
    minimized: false,
    mode: 'walkthrough', // 'audio' | 'video' | 'walkthrough'
    callId: '',
    guestUrl: '',
    peerName: '',
    peerPhone: '',
    targetIds: [],
    threadId: '',
    statusText: 'Idle',
    connected: false,
    muted: false,
    camOff: false,
    facing: 'environment',
    dualCamActive: false,
    dualCamSupported: false,
    elapsed: 0,
    incoming: null,
    lastSnapshotHash: '',
    isLocalPreview: false,
  }

  let pc = null
  let primaryStream = null
  let selfieStream = null
  let compositeStream = null
  let remoteStream = null
  let compositeCanvas = null
  let compositeRaf = 0
  let rearVideoHelper = null
  let frontVideoHelper = null
  let tickTimer = null
  let sseAbort = null

  function emit() {
    onUpdate?.({ ...state })
    renderPipDock()
  }

  async function apiCall(path, body) {
    const srv = getServer()
    const tok = getToken()
    if (!srv || !tok) return null
    const res = await fetch(srv + path, {
      method: body ? 'POST' : 'GET',
      headers: {
        Authorization: 'Bearer ' + tok,
        ...(body ? { 'Content-Type': 'application/json' } : {}),
      },
      body: body ? JSON.stringify(body) : undefined,
    })
    const data = await res.json().catch(() => ({}))
    if (!res.ok) throw new Error(data.error || 'Call service error.')
    return data
  }

  function stopTracks(stream) {
    try {
      stream?.getTracks().forEach((t) => t.stop())
    } catch {}
  }

  function stopDualCompositor() {
    if (compositeRaf) cancelAnimationFrame(compositeRaf)
    compositeRaf = 0
    stopTracks(compositeStream)
    compositeStream = null
    rearVideoHelper = null
    frontVideoHelper = null
    compositeCanvas = null
    state.dualCamActive = false
  }

  function stopAllMedia() {
    stopDualCompositor()
    stopTracks(primaryStream)
    stopTracks(selfieStream)
    primaryStream = null
    selfieStream = null
    remoteStream = null
    try {
      pc?.close()
    } catch {}
    pc = null
    if (tickTimer) clearInterval(tickTimer)
    tickTimer = null
  }

  async function detectCameras() {
    if (!navigator.mediaDevices?.enumerateDevices) return []
    try {
      const devices = await navigator.mediaDevices.enumerateDevices()
      return devices.filter((d) => d.kind === 'videoinput')
    } catch {
      return []
    }
  }

  async function startDualCameraComposite() {
    const cams = await detectCameras()
    state.dualCamSupported = cams.length >= 2 || !!window.Capacitor?.Plugins?.FlatloopDualCam
    if (cams.length < 2) return false
    try {
      const rearDev =
        cams.find((c) => /back|rear|environment/i.test(c.label)) || cams[0]
      const frontDev =
        cams.find((c) => c.deviceId !== rearDev.deviceId && /front|user|facetime/i.test(c.label)) ||
        cams.find((c) => c.deviceId !== rearDev.deviceId)
      if (!frontDev) return false

      const rear = await navigator.mediaDevices.getUserMedia({
        audio: true,
        video: { deviceId: { exact: rearDev.deviceId }, width: { ideal: 1280 }, height: { ideal: 720 } },
      })
      let front
      try {
        front = await navigator.mediaDevices.getUserMedia({
          audio: false,
          video: { deviceId: { exact: frontDev.deviceId }, width: { ideal: 480 }, height: { ideal: 480 } },
        })
      } catch {
        // Mobile WebViews restrict opening two hardware sensors simultaneously; keep rear stream gracefully
        primaryStream = rear
        state.dualCamActive = false
        return false
      }

      primaryStream = rear
      selfieStream = front

      rearVideoHelper = document.createElement('video')
      rearVideoHelper.srcObject = rear
      rearVideoHelper.muted = true
      rearVideoHelper.playsInline = true
      await rearVideoHelper.play().catch(() => {})

      frontVideoHelper = document.createElement('video')
      frontVideoHelper.srcObject = front
      frontVideoHelper.muted = true
      frontVideoHelper.playsInline = true
      await frontVideoHelper.play().catch(() => {})

      compositeCanvas = document.createElement('canvas')
      compositeCanvas.width = 1280
      compositeCanvas.height = 720
      const ctx = compositeCanvas.getContext('2d')

      const draw = () => {
        if (!compositeCanvas || !ctx) return
        ctx.fillStyle = '#090e1c'
        ctx.fillRect(0, 0, compositeCanvas.width, compositeCanvas.height)
        if (rearVideoHelper?.readyState >= 2) {
          ctx.drawImage(rearVideoHelper, 0, 0, compositeCanvas.width, compositeCanvas.height)
        }
        if (frontVideoHelper?.readyState >= 2) {
          const pw = 290,
            ph = 218,
            px = compositeCanvas.width - pw - 28,
            py = 28,
            r = 22
          ctx.save()
          ctx.beginPath()
          ctx.roundRect(px, py, pw, ph, r)
          ctx.clip()
          ctx.drawImage(frontVideoHelper, px, py, pw, ph)
          ctx.restore()
          ctx.strokeStyle = 'rgba(255,255,255,0.85)'
          ctx.lineWidth = 4
          ctx.beginPath()
          ctx.roundRect(px, py, pw, ph, r)
          ctx.stroke()
        }
        compositeRaf = requestAnimationFrame(draw)
      }
      draw()

      const videoTrack = compositeCanvas.captureStream(24).getVideoTracks()[0]
      const audioTrack = rear.getAudioTracks()[0]
      compositeStream = new MediaStream([videoTrack, ...(audioTrack ? [audioTrack] : [])])
      state.dualCamActive = true
      return true
    } catch {
      return false
    }
  }

  function withTimeout(promise, ms = 3500) {
    return Promise.race([
      promise,
      new Promise((_, reject) => setTimeout(() => reject(new Error('Camera timeout')), ms)),
    ])
  }

  async function acquireMedia(mode, facing = 'environment', preferDual = false) {
    if (!navigator.mediaDevices?.getUserMedia) return null
    if (mode === 'audio') {
      try {
        primaryStream = await withTimeout(navigator.mediaDevices.getUserMedia({ audio: true, video: false }))
        return primaryStream
      } catch {
        return null
      }
    }
    if (preferDual) {
      const ok = await withTimeout(startDualCameraComposite(), 3500).catch(() => false)
      if (ok && compositeStream) return compositeStream
    }
    try {
      primaryStream = await withTimeout(
        navigator.mediaDevices.getUserMedia({
          audio: true,
          video: { facingMode: facing, width: { ideal: 1280 }, height: { ideal: 720 } },
        }),
      )
      const cams = await detectCameras()
      state.dualCamSupported = cams.length >= 2 || !!window.Capacitor?.Plugins?.FlatloopDualCam
      return primaryStream
    } catch {
      try {
        primaryStream = await withTimeout(navigator.mediaDevices.getUserMedia({ audio: true, video: true }), 2000)
        return primaryStream
      } catch {
        return null
      }
    }
  }

  function activeOutboundStream() {
    return compositeStream || primaryStream
  }

  function bindVideos() {
    const mainVid = document.getElementById('callMainVideo')
    const localVid = document.getElementById('callSelfPipVideo')
    const dockVid = document.getElementById('pipDockVideo')
    const out = activeOutboundStream()
    if (mainVid) {
      mainVid.srcObject = remoteStream || out || null
      mainVid.muted = !remoteStream
    }
    if (localVid) {
      localVid.srcObject = selfieStream || (remoteStream ? out : null)
      localVid.hidden = !localVid.srcObject
    }
    if (dockVid) {
      dockVid.srcObject = remoteStream || out || null
      dockVid.muted = !remoteStream
    }
  }

  function createPeerConnection(callId, isCaller) {
    const iceServers = getIceServers?.() || [{ urls: 'stun:stun.l.google.com:19302' }]
    pc = new RTCPeerConnection({ iceServers })
    const out = activeOutboundStream()
    if (out) {
      for (const track of out.getTracks()) pc.addTrack(track, out)
    }
    pc.ontrack = (ev) => {
      if (ev.streams?.[0]) {
        remoteStream = ev.streams[0]
        state.connected = true
        state.statusText = 'Connected over encrypted Wi-Fi WebRTC'
        emit()
        bindVideos()
      }
    }
    pc.onicecandidate = (ev) => {
      if (ev.candidate && callId) {
        apiCall(`/api/calls/${encodeURIComponent(callId)}/signal`, {
          type: 'ice',
          data: ev.candidate,
        }).catch(() => {})
      }
    }
    pc.onconnectionstatechange = () => {
      if (!pc) return
      if (pc.connectionState === 'connected') {
        state.connected = true
        state.statusText = 'Connected over encrypted Wi-Fi'
        emit()
      } else if (pc.connectionState === 'failed') {
        state.statusText = 'Reconnecting Wi-Fi media…'
        emit()
      }
    }
    if (isCaller) {
      return pc.createOffer().then(async (offer) => {
        await pc.setLocalDescription(offer)
        await apiCall(`/api/calls/${encodeURIComponent(callId)}/signal`, {
          type: 'offer',
          data: pc.localDescription,
        })
      })
    }
    return Promise.resolve()
  }

  async function startCall({
    mode = 'walkthrough',
    peerName = 'Flatmate',
    peerPhone = '',
    targetIds = [],
    threadId = '',
  } = {}) {
    stopAllMedia()
    const facing = mode === 'walkthrough' ? 'environment' : 'user'
    state = {
      ...state,
      active: true,
      minimized: false,
      mode,
      callId: '',
      guestUrl: '',
      peerName,
      peerPhone,
      targetIds,
      threadId,
      facing,
      muted: false,
      camOff: mode === 'audio',
      connected: false,
      elapsed: 0,
      lastSnapshotHash: '',
      statusText: 'Starting encrypted Wi-Fi ' + (mode === 'audio' ? 'voice' : 'video') + ' call…',
      isLocalPreview: !getToken(),
    }
    emit()

    await acquireMedia(mode, facing, mode === 'walkthrough')
    bindVideos()

    tickTimer = setInterval(() => {
      state.elapsed += 1
      const el = document.getElementById('callTimer')
      const dockEl = document.getElementById('pipDockTimer')
      if (el) el.textContent = fmtTimer(state.elapsed)
      if (dockEl) dockEl.textContent = fmtTimer(state.elapsed)
    }, 1000)

    if (getServer() && getToken()) {
      try {
        const flat = getFlat()
        const started = await apiCall('/api/calls/start', {
          mode,
          homeId: flat?.id || '',
          threadId,
          targetIds,
          targetName: peerName,
        })
        state.callId = started.callId
        state.guestUrl = started.guestUrl
        state.isLocalPreview = false
        state.statusText = targetIds.length
          ? `Ringing ${peerName} over Wi-Fi…`
          : `Wi-Fi Call Room ready — share link with ${peerName}`
        await createPeerConnection(started.callId, true)
      } catch (err) {
        state.statusText = 'Local Wi-Fi walkthrough active (' + (err?.message || 'offline') + ')'
        state.isLocalPreview = true
      }
    } else {
      state.isLocalPreview = true
      state.statusText =
        mode === 'walkthrough'
          ? state.dualCamActive
            ? 'Dual-Cam PiP Walkthrough live (Rear property + Front selfie)'
            : 'Live Property Walkthrough active (Rear view + Floating PiP ready)'
          : 'Wi-Fi Call Studio ready — connect server for live peer ringing'
    }
    emit()
    bindVideos()
  }

  async function answerIncoming(withVideo = true) {
    const inc = state.incoming
    if (!inc) return
    stopAllMedia()
    state = {
      ...state,
      active: true,
      minimized: false,
      incoming: null,
      callId: inc.callId,
      guestUrl: inc.guestUrl || '',
      mode: withVideo ? inc.mode || 'video' : 'audio',
      peerName: inc.callerName || 'Resident',
      peerPhone: '',
      facing: inc.mode === 'walkthrough' ? 'environment' : 'user',
      muted: false,
      camOff: !withVideo,
      connected: false,
      elapsed: 0,
      statusText: 'Connecting over Wi-Fi…',
      isLocalPreview: false,
    }
    emit()
    await acquireMedia(state.mode, state.facing, false)
    await apiCall(`/api/calls/${encodeURIComponent(inc.callId)}/join`, {})
    await createPeerConnection(inc.callId, false)
    tickTimer = setInterval(() => {
      state.elapsed += 1
      const el = document.getElementById('callTimer')
      const dockEl = document.getElementById('pipDockTimer')
      if (el) el.textContent = fmtTimer(state.elapsed)
      if (dockEl) dockEl.textContent = fmtTimer(state.elapsed)
    }, 1000)
    emit()
    bindVideos()
  }

  async function declineIncoming() {
    const inc = state.incoming
    state.incoming = null
    emit()
    if (inc?.callId) {
      apiCall(`/api/calls/${encodeURIComponent(inc.callId)}/end`, { reason: 'declined' }).catch(() => {})
    }
  }

  async function endCall(silent = false) {
    const cid = state.callId
    stopAllMedia()
    state.active = false
    state.minimized = false
    state.connected = false
    state.callId = ''
    state.statusText = 'Ended'
    emit()
    if (!silent && cid && getToken()) {
      apiCall(`/api/calls/${encodeURIComponent(cid)}/end`, { reason: 'hangup' }).catch(() => {})
    }
  }

  function toggleMute() {
    state.muted = !state.muted
    const out = activeOutboundStream()
    out?.getAudioTracks().forEach((t) => (t.enabled = !state.muted))
    primaryStream?.getAudioTracks().forEach((t) => (t.enabled = !state.muted))
    emit()
  }

  function toggleCamera() {
    state.camOff = !state.camOff
    const out = activeOutboundStream()
    out?.getVideoTracks().forEach((t) => (t.enabled = !state.camOff))
    emit()
  }

  async function toggleDualCam() {
    if (state.dualCamActive) {
      stopDualCompositor()
      await acquireMedia(state.mode === 'audio' ? 'video' : state.mode, state.facing, false)
      replaceVideoTrack()
      state.statusText = 'Single-camera view active'
      emit()
      bindVideos()
      return
    }
    const ok = await startDualCameraComposite()
    if (ok) {
      replaceVideoTrack()
      state.statusText = 'Dual-Cam PiP live — Rear property + Front selfie simultaneously'
      onToast?.('Dual-Camera PiP enabled')
    } else {
      onToast?.('Dual sensors unavailable in this WebView — use Flip Camera + Floating PiP')
    }
    emit()
    bindVideos()
  }

  async function flipCamera() {
    state.facing = state.facing === 'environment' ? 'user' : 'environment'
    stopDualCompositor()
    stopTracks(primaryStream)
    primaryStream = null
    await acquireMedia('video', state.facing, false)
    replaceVideoTrack()
    state.statusText =
      state.facing === 'environment'
        ? 'Rear camera showing property — call audio & PiP active'
        : 'Front camera active'
    emit()
    bindVideos()
  }

  function replaceVideoTrack() {
    const newTrack = activeOutboundStream()?.getVideoTracks()?.[0]
    if (pc && newTrack) {
      const sender = pc.getSenders().find((s) => s.track?.kind === 'video')
      if (sender) sender.replaceTrack(newTrack).catch(() => {})
    }
  }

  function setMinimized(val) {
    state.minimized = !!val
    emit()
    bindVideos()
  }

  async function popOutSystemPip() {
    const vid = document.getElementById('pipDockVideo') || document.getElementById('callMainVideo')
    if (!vid) return
    try {
      if (document.pictureInPictureElement) {
        await document.exitPictureInPicture()
      } else if (vid.requestPictureInPicture && vid.srcObject) {
        await vid.requestPictureInPicture()
        onToast?.('System Picture-in-Picture active')
      } else {
        setMinimized(true)
        onToast?.('Floating in-app Picture-in-Picture active')
      }
    } catch {
      setMinimized(true)
      onToast?.('Floating in-app Picture-in-Picture active')
    }
  }

  async function captureLiveSnapshot() {
    const vid = document.getElementById('callMainVideo') || document.getElementById('pipDockVideo')
    let dataUrl = ''
    let sha = ''
    if (vid && vid.videoWidth > 0 && vid.videoHeight > 0) {
      const c = document.createElement('canvas')
      c.width = Math.min(1280, vid.videoWidth)
      c.height = Math.round((c.width / vid.videoWidth) * vid.videoHeight)
      c.getContext('2d').drawImage(vid, 0, 0, c.width, c.height)
      dataUrl = c.toDataURL('image/jpeg', 0.86)
      const bytes = Uint8Array.from(atob(dataUrl.split(',')[1]), (ch) => ch.charCodeAt(0))
      sha = hash(bytes)
    } else {
      const stamp = new TextEncoder().encode(`flatloop-walkthrough-${Date.now()}-${state.peerName}`)
      sha = hash(stamp)
    }
    state.lastSnapshotHash = sha
    emit()
    await onEvidenceSnapshot?.({
      sha256: sha,
      dataUrl,
      peerName: state.peerName,
      threadId: state.threadId,
      mode: state.mode,
    })
  }

  async function shareGuestCallLink() {
    const url = state.guestUrl
    if (!url) {
      onToast?.('Connect Flatloop server (or Docker backend) to generate live guest call links.')
      return
    }
    await shareText(`Join my Flatloop Wi-Fi call (${state.mode}): ${url}`)
    onToast?.('Wi-Fi call invite link copied/shared')
  }

  async function handleSseEvent(event, data) {
    if (event === 'call:ring' && !state.active) {
      state.incoming = data
      emit()
      onIncoming?.(data)
    } else if (event === 'call:joined' && state.active && state.callId === data.callId) {
      state.connected = true
      state.statusText = `${data.peerName || 'Contact'} joined over Wi-Fi`
      emit()
      if (pc && pc.signalingState === 'stable') {
        const offer = await pc.createOffer()
        await pc.setLocalDescription(offer)
        await apiCall(`/api/calls/${encodeURIComponent(state.callId)}/signal`, {
          type: 'offer',
          data: pc.localDescription,
        }).catch(() => {})
      }
    } else if (event === 'call:signal' && state.active && state.callId === data.callId) {
      if (!pc) await createPeerConnection(state.callId, false)
      if (data.type === 'offer' && data.data) {
        await pc.setRemoteDescription(new RTCSessionDescription(data.data))
        const ans = await pc.createAnswer()
        await pc.setLocalDescription(ans)
        await apiCall(`/api/calls/${encodeURIComponent(state.callId)}/signal`, {
          type: 'answer',
          data: pc.localDescription,
        }).catch(() => {})
      } else if (data.type === 'answer' && data.data) {
        await pc.setRemoteDescription(new RTCSessionDescription(data.data)).catch(() => {})
      } else if (data.type === 'ice' && data.data) {
        await pc.addIceCandidate(new RTCIceCandidate(data.data)).catch(() => {})
      }
    } else if (event === 'call:ended' && (state.callId === data.callId || state.incoming?.callId === data.callId)) {
      if (state.incoming?.callId === data.callId) {
        state.incoming = null
        emit()
      } else {
        onToast?.('Wi-Fi call ended')
        endCall(true)
      }
    }
  }

  function connectSignaling() {
    disconnectSignaling()
    const srv = getServer()
    const tok = getToken()
    if (!srv || !tok) return
    sseAbort = new AbortController()
    ;(async () => {
      try {
        const res = await fetch(srv + '/api/calls/stream', {
          headers: { Authorization: 'Bearer ' + tok },
          signal: sseAbort.signal,
        })
        if (!res.ok || !res.body) return
        const reader = res.body.getReader()
        const decoder = new TextDecoder()
        let buf = ''
        while (true) {
          const { done, value } = await reader.read()
          if (done) break
          buf += decoder.decode(value, { stream: true })
          const blocks = buf.split('\n\n')
          buf = blocks.pop() || ''
          for (const blk of blocks) {
            const ev = blk.match(/^event:\s*(.+)$/m)?.[1]?.trim()
            const raw = blk.match(/^data:\s*(.+)$/m)?.[1]?.trim()
            if (ev && raw) {
              try {
                await handleSseEvent(ev, JSON.parse(raw))
              } catch {}
            }
          }
        }
      } catch {}
    })()
  }

  function disconnectSignaling() {
    try {
      sseAbort?.abort()
    } catch {}
    sseAbort = null
  }

  function renderPipDock() {
    const dock = document.getElementById('callPipDock')
    if (!dock) return
    if (state.incoming && !state.active) {
      dock.hidden = false
      dock.className = 'callPipDock incoming'
      dock.innerHTML =
        `<div class="pipHeader"><span class="pipLiveDot"></span><strong>Incoming Wi-Fi ${escapeHtml(state.incoming.mode || 'call')}</strong></div>` +
        `<div class="pipPeer">${escapeHtml(state.incoming.callerName || 'Resident')}</div>` +
        `<div class="pipActions">` +
        `<button type="button" class="primary" data-do="callAnswerVideo">${icon('Video', 15)} Video</button>` +
        `<button type="button" class="soft" data-do="callAnswerAudio">${icon('PhoneCall', 15)} Audio</button>` +
        `<button type="button" class="dangerBtn" data-do="callDecline">${icon('X', 15)}</button>` +
        `</div>`
      return
    }
    if (!state.active || !state.minimized) {
      dock.hidden = true
      dock.innerHTML = ''
      return
    }
    dock.hidden = false
    dock.className = 'callPipDock active'
    dock.innerHTML =
      `<div class="pipVideoWrap">` +
      `<video id="pipDockVideo" class="pipDockVideo" autoplay playsinline muted></video>` +
      `<div class="pipOverlayTop"><span class="pipLiveDot"></span><span>${escapeHtml(state.peerName)}</span><span id="pipDockTimer">${fmtTimer(state.elapsed)}</span></div>` +
      `</div>` +
      `<div class="pipActions">` +
      `<button type="button" class="iconBtn" data-do="callToggleMute" aria-label="${state.muted ? 'Unmute' : 'Mute'}">${icon(state.muted ? 'MicOff' : 'Mic', 15)}</button>` +
      `<button type="button" class="iconBtn" data-do="callFlipCam" aria-label="Flip camera">${icon('RefreshCw', 15)}</button>` +
      `<button type="button" class="iconBtn" data-do="callCaptureSnap" aria-label="Capture evidence snapshot">${icon('Camera', 15)}</button>` +
      `<button type="button" class="iconBtn" data-do="callExpand" aria-label="Expand call">${icon('Maximize2', 15)}</button>` +
      `<button type="button" class="dangerBtn" data-do="callEnd" aria-label="End call">${icon('PhoneOff', 15)}</button>` +
      `</div>`
    bindVideos()
  }

  return {
    getState: () => ({ ...state }),
    startCall,
    answerIncoming,
    declineIncoming,
    endCall,
    toggleMute,
    toggleCamera,
    toggleDualCam,
    flipCamera,
    setMinimized,
    popOutSystemPip,
    captureLiveSnapshot,
    shareGuestCallLink,
    bindVideos,
    connectSignaling,
    disconnectSignaling,
  }
}

export function renderCallsAndContactsModal(flat, me, contacts, callState, activeTab = 'call') {
  const members = (flat?.people || []).filter((m) => m.id !== me)
  const nav =
    `<div class="subTabs">` +
    `<button type="button" class="chipBtn ${activeTab === 'call' ? 'active' : ''}" data-do="openCallsHub" data-val="call">${icon('Video', 15)} Wi-Fi Calls &amp; Walkthrough</button>` +
    `<button type="button" class="chipBtn ${activeTab === 'contacts' ? 'active' : ''}" data-do="openCallsHub" data-val="contacts">${icon('UsersRound', 15)} Linked Phone Contacts (${contacts.length})</button>` +
    `</div>`

  if (callState?.active && !callState.minimized) {
    return (
      `<div class="callStage">` +
      `<div class="callStageHead">` +
      `<div><span class="hubBadge">${callState.dualCamActive ? 'Dual-Cam PiP Live' : 'Encrypted Wi-Fi WebRTC'}</span><h3>${escapeHtml(callState.peerName)}</h3><small id="callStatusLine">${escapeHtml(callState.statusText)}</small></div>` +
      `<div class="callTimerPill" id="callTimer">${fmtTimer(callState.elapsed)}</div>` +
      `</div>` +
      `<div class="callViewport">` +
      `<video id="callMainVideo" class="callRemoteVideo" autoplay playsinline muted></video>` +
      `<video id="callSelfPipVideo" class="callLocalPip" autoplay playsinline muted hidden></video>` +
      `<div class="callViewportBadge">${callState.facing === 'environment' ? 'Property Rear View' : 'Front Camera'}${callState.dualCamActive ? ' + Selfie PiP' : ''}</div>` +
      `</div>` +
      `<div class="callControlsBar">` +
      `<button type="button" class="soft" data-do="callToggleMute">${icon(callState.muted ? 'MicOff' : 'Mic', 16)} ${callState.muted ? 'Unmute' : 'Mute'}</button>` +
      `<button type="button" class="soft" data-do="callToggleCam">${icon(callState.camOff ? 'VideoOff' : 'Video', 16)} ${callState.camOff ? 'Cam On' : 'Cam Off'}</button>` +
      `<button type="button" class="soft" data-do="callFlipCam">${icon('RefreshCw', 16)} Flip Cam</button>` +
      `<button type="button" class="soft" data-do="nativeDualCam">${icon('PictureInPicture2', 16)} ${callState.dualCamActive ? 'Single View' : 'Dual-Cam PiP'}</button>` +
      `<button type="button" class="soft" data-do="callMinimize">${icon('Minimize2', 16)} Float PiP</button>` +
      `<button type="button" class="soft" data-do="callSystemPip">${icon('ExternalLink', 16)} OS PiP</button>` +
      `<button type="button" class="primary" data-do="callCaptureSnap">${icon('Camera', 16)} Capture Evidence</button>` +
      `<button type="button" class="dangerBtn" data-do="callEnd">${icon('PhoneOff', 16)} End</button>` +
      `</div>` +
      (callState.guestUrl
        ? `<div class="hubCard"><div class="hubCardHead"><div><h4>Shareable Wi-Fi Call Link (No Phone Number Needed)</h4><p class="hubSub">Send to any phone contact, flatmate, or landlord to join directly in their browser.</p></div>` +
          `<button type="button" class="soft" data-do="callShareLink">${icon('Share2', 15)} Share Link</button></div>` +
          `<div class="monoHash">${escapeHtml(callState.guestUrl)}</div></div>`
        : `<p class="hubSub">Using local Walkthrough Studio. Connect your Flatloop server (or Docker backend) to generate live shareable Wi-Fi call links.</p>`) +
      (callState.lastSnapshotHash
        ? `<div class="hubBanner ok">${icon('CheckCircle2', 16)} Evidence snapshot vaulted to repair/documents • SHA-256: <code>${escapeHtml(callState.lastSnapshotHash.slice(0, 18))}…</code></div>`
        : '') +
      `</div>`
    )
  }

  if (activeTab === 'contacts') {
    return (
      nav +
      `<div class="hubCard">` +
      `<div class="hubCardHead"><div><span class="hubBadge">Wi-Fi + Optional Phone Number</span><h4>Link Phone Contacts</h4>` +
      `<p class="hubSub">Call contacts over Wi-Fi even without a SIM or phone number (via Flatloop handle or 1-tap browser call link), or dial normally when a number is stored.</p></div></div>` +
      `<div class="pair">` +
      `<button type="button" class="primary" data-do="importDeviceContacts">${icon('UserPlus', 16)} Pick from Phone Contacts</button>` +
      `<button type="button" class="soft" data-do="pickVcfImport">${icon('Upload', 16)} Import vCard (.vcf)</button>` +
      `</div>` +
      `</div>` +
      `<div class="hubCard"><h4>Add Contact Manually (Phone Number Optional)</h4>` +
      `<form id="addContactForm" class="formStack">` +
      `<div class="gridTwo">` +
      `<div><label for="ctName">Full name</label><input id="ctName" name="name" required maxlength="64" placeholder="e.g. Sam Taylor or Site Warden" /></div>` +
      `<div><label for="ctRole">Role / group</label><input id="ctRole" name="role" maxlength="40" placeholder="Flatmate / Landlord / Family" /></div>` +
      `</div>` +
      `<div class="gridTwo">` +
      `<div><label for="ctPhone">Phone number (optional)</label><input id="ctPhone" name="phone" type="tel" maxlength="26" placeholder="Leave blank for Wi-Fi only" /></div>` +
      `<div><label for="ctEmail">Email or Flatloop handle (optional)</label><input id="ctEmail" name="email" maxlength="80" placeholder="name@university.ac.uk" /></div>` +
      `</div>` +
      `<button type="submit" class="primary wide">${icon('Plus', 16)} Save Linked Contact</button>` +
      `</form></div>` +
      `<div class="hubCard"><h4>Your Linked Contacts</h4>` +
      `<div class="hubRows">` +
      contacts
        .map(
          (c) =>
            `<div class="hubRowCard">` +
            `<div class="hubRowMeta"><strong>${escapeHtml(c.name)}</strong><small>${escapeHtml(c.role || 'Contact')} • ${c.phone ? escapeHtml(c.phone) : 'Wi-Fi only (no phone number)'}${c.email ? ' • ' + escapeHtml(c.email) : ''}</small></div>` +
            `<div class="hubRowBtns">` +
            `<button type="button" class="soft" data-do="startWifiCall" data-val="audio|${escapeHtml(c.name)}|${escapeHtml(c.phone || '')}|">${icon('PhoneCall', 15)} Wi-Fi</button>` +
            `<button type="button" class="primary" data-do="startWifiCall" data-val="walkthrough|${escapeHtml(c.name)}|${escapeHtml(c.phone || '')}|">${icon('Video', 15)} Video</button>` +
            (c.phone
              ? `<a class="soft callDialLink" href="tel:${escapeHtml(c.phone.replace(/\s+/g, ''))}">${icon('Smartphone', 15)} Dial</a>`
              : '') +
            `<button type="button" class="iconBtn" data-do="deleteContact" data-val="${escapeHtml(c.id)}" aria-label="Remove contact">${icon('Trash2', 15)}</button>` +
            `</div></div>`,
        )
        .join('') +
      `</div></div>`
    )
  }

  return (
    nav +
    `<div class="hubCard">` +
    `<div class="hubCardHead"><div><span class="hubBadge">Wi-Fi VoIP • Zero SIM Required</span><h4>Direct In-App Audio, Video &amp; Live Property Walkthrough</h4>` +
    `<p class="hubSub">Make encrypted calls directly inside Flatloop over Wi-Fi or mobile data — no phone number needed. Minimize into floating Picture-in-Picture (PiP) while checking contracts, bills, or repairs, and use Dual-Cam PiP where supported.</p></div></div>` +
    `<div class="pair">` +
    `<button type="button" class="primary" data-do="startWifiCall" data-val="walkthrough|${escapeHtml(flat?.name || 'Flat Group')}|${escapeHtml(flat?.emergencyDesk?.officePhone || '')}|ALL">${icon('Video', 16)} Start Live Property Walkthrough (PiP)</button>` +
    `<button type="button" class="soft" data-do="startWifiCall" data-val="audio|${escapeHtml(flat?.name || 'Flat Group')}||ALL">${icon('PhoneCall', 16)} Start Wi-Fi Voice Call</button>` +
    `</div>` +
    `<div class="pair" style="margin-top:8px">` +
    `<button type="button" class="soft" data-do="nativeDualCam">${icon('PictureInPicture2', 15)} Native Dual-Cam PiP (Rear + Front)</button>` +
    `<button type="button" class="outline" data-do="server">${icon('ExternalLink', 15)} Connect Wi-Fi Call Server</button>` +
    `</div>` +
    `</div>` +
    `<div class="hubCard"><h4>Flatmates in ${escapeHtml(flat?.name || 'Residence')} (No Phone Number Needed)</h4>` +
    (members.length
      ? `<div class="hubRows">` +
        members
          .map(
            (m) =>
              `<div class="hubRowCard">` +
              `<div class="hubRowMeta"><strong>${escapeHtml(m.name)}</strong><small>${escapeHtml(flat?.rooms?.[m.id] || 'Residence Member')} • Direct Wi-Fi WebRTC</small></div>` +
              `<div class="hubRowBtns">` +
              `<button type="button" class="soft" data-do="startWifiCall" data-val="audio|${escapeHtml(m.name)}||${escapeHtml(m.id)}">${icon('PhoneCall', 15)} Voice</button>` +
              `<button type="button" class="primary" data-do="startWifiCall" data-val="video|${escapeHtml(m.name)}||${escapeHtml(m.id)}">${icon('Video', 15)} Video</button>` +
              `<button type="button" class="soft" data-do="startWifiCall" data-val="walkthrough|${escapeHtml(m.name)}||${escapeHtml(m.id)}">${icon('PictureInPicture2', 15)} Walkthrough</button>` +
              `</div></div>`,
          )
          .join('') +
        `</div>`
      : `<p class="hubSub">Invite flatmates from Profile → Manage residence members, or call anyone via Linked Phone Contacts.</p>`) +
    `</div>` +
    `<div class="hubCard"><h4>Quick Call Linked Contacts</h4>` +
    `<div class="hubRows">` +
    contacts
      .slice(0, 6)
      .map(
        (c) =>
          `<div class="hubRowCard">` +
          `<div class="hubRowMeta"><strong>${escapeHtml(c.name)}</strong><small>${escapeHtml(c.role || 'Contact')} • ${c.phone ? escapeHtml(c.phone) : 'Wi-Fi link (no number needed)'}</small></div>` +
          `<div class="hubRowBtns">` +
          `<button type="button" class="soft" data-do="startWifiCall" data-val="audio|${escapeHtml(c.name)}|${escapeHtml(c.phone || '')}|">${icon('PhoneCall', 15)} Wi-Fi</button>` +
          `<button type="button" class="primary" data-do="startWifiCall" data-val="walkthrough|${escapeHtml(c.name)}|${escapeHtml(c.phone || '')}|">${icon('Video', 15)} Video</button>` +
          (c.phone
            ? `<a class="soft callDialLink" href="tel:${escapeHtml(c.phone.replace(/\s+/g, ''))}">${icon('Smartphone', 15)} Dial</a>`
            : '') +
          `</div></div>`,
      )
      .join('') +
    `</div></div>`
  )
}
