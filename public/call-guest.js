;(function () {
  const token = location.pathname.split('/').filter(Boolean).pop() || ''
  const statusEl = document.getElementById('guestStatus')
  const headingEl = document.getElementById('guestHeading')
  const stageEl = document.getElementById('guestStage')
  const joinRow = document.getElementById('guestJoinRow')
  const activeBar = document.getElementById('guestActiveBar')
  const remoteVid = document.getElementById('guestRemote')
  const localVid = document.getElementById('guestLocal')
  const nameInput = document.getElementById('guestName')
  let pc = null,
    localStream = null,
    es = null,
    callMeta = null,
    muted = false,
    camOff = false

  function setStatus(msg) {
    if (statusEl) statusEl.textContent = msg
  }

  async function api(path, body) {
    const res = await fetch(path, {
      method: body ? 'POST' : 'GET',
      headers: body ? { 'Content-Type': 'application/json' } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    })
    const data = await res.json().catch(() => ({}))
    if (!res.ok) throw new Error(data.error || 'Call request failed.')
    return data
  }

  function cleanup(msg) {
    try {
      es?.close()
    } catch {}
    try {
      pc?.close()
    } catch {}
    try {
      localStream?.getTracks().forEach((t) => t.stop())
    } catch {}
    es = null
    pc = null
    localStream = null
    activeBar.hidden = true
    stageEl.hidden = true
    joinRow.hidden = false
    setStatus(msg || 'Call ended.')
  }

  async function startGuest(withVideo) {
    try {
      setStatus('Requesting microphone' + (withVideo ? ' and camera' : '') + '…')
      localStream = await navigator.mediaDevices.getUserMedia({
        audio: true,
        video: withVideo ? { facingMode: 'user' } : false,
      })
      localVid.srcObject = localStream
      localVid.hidden = !withVideo
      stageEl.hidden = false
      joinRow.hidden = true
      activeBar.hidden = false

      const guestName = (nameInput.value || '').trim() || 'Guest'
      const joined = await api('/api/calls/guest/' + encodeURIComponent(token) + '/signal', {
        action: 'join',
        name: guestName,
      })
      pc = new RTCPeerConnection({ iceServers: joined.iceServers || callMeta?.iceServers || [] })
      for (const track of localStream.getTracks()) pc.addTrack(track, localStream)
      pc.ontrack = (ev) => {
        if (ev.streams?.[0]) remoteVid.srcObject = ev.streams[0]
      }
      pc.onicecandidate = (ev) => {
        if (ev.candidate) {
          api('/api/calls/guest/' + encodeURIComponent(token) + '/signal', {
            type: 'ice',
            name: guestName,
            data: ev.candidate,
          }).catch(() => {})
        }
      }
      pc.onconnectionstatechange = () => {
        if (pc.connectionState === 'connected') setStatus('Connected over encrypted Wi-Fi WebRTC.')
        if (pc.connectionState === 'failed' || pc.connectionState === 'disconnected')
          setStatus('Connection unstable — checking Wi-Fi network…')
      }

      es = new EventSource('/api/calls/guest/' + encodeURIComponent(token) + '/stream')
      es.addEventListener('call:signal', async (ev) => {
        const msg = JSON.parse(ev.data || '{}')
        if (msg.type === 'offer' && msg.data) {
          await pc.setRemoteDescription(new RTCSessionDescription(msg.data))
          const ans = await pc.createAnswer()
          await pc.setLocalDescription(ans)
          await api('/api/calls/guest/' + encodeURIComponent(token) + '/signal', {
            type: 'answer',
            name: guestName,
            data: pc.localDescription,
          })
          setStatus('Connected over encrypted Wi-Fi WebRTC.')
        } else if (msg.type === 'ice' && msg.data) {
          await pc.addIceCandidate(new RTCIceCandidate(msg.data)).catch(() => {})
        }
      })
      es.addEventListener('call:ended', () => cleanup('Call ended by caller.'))
      setStatus('Joined call — waiting for live stream from ' + (callMeta?.callerName || 'resident') + '…')
    } catch (err) {
      cleanup(err?.message || 'Unable to start call.')
    }
  }

  document.getElementById('btnJoinVideo')?.addEventListener('click', () => startGuest(true))
  document.getElementById('btnJoinAudio')?.addEventListener('click', () => startGuest(false))
  document.getElementById('btnGuestMute')?.addEventListener('click', (e) => {
    muted = !muted
    localStream?.getAudioTracks().forEach((t) => (t.enabled = !muted))
    e.currentTarget.textContent = muted ? 'Unmute' : 'Mute'
  })
  document.getElementById('btnGuestCam')?.addEventListener('click', (e) => {
    camOff = !camOff
    localStream?.getVideoTracks().forEach((t) => (t.enabled = !camOff))
    e.currentTarget.textContent = camOff ? 'Camera On' : 'Camera Off'
  })
  document.getElementById('btnGuestPip')?.addEventListener('click', async () => {
    try {
      if (document.pictureInPictureElement) await document.exitPictureInPicture()
      else if (remoteVid.requestPictureInPicture) await remoteVid.requestPictureInPicture()
    } catch {}
  })
  document.getElementById('btnGuestHangup')?.addEventListener('click', () => {
    api('/api/calls/guest/' + encodeURIComponent(token) + '/signal', { action: 'end' }).catch(() => {})
    cleanup('You left the call.')
  })

  api('/api/calls/guest/' + encodeURIComponent(token))
    .then((meta) => {
      callMeta = meta
      headingEl.textContent =
        (meta.mode === 'walkthrough' ? 'Live Property Walkthrough' : meta.mode === 'audio' ? 'Wi-Fi Voice Call' : 'Wi-Fi Video Call') +
        ' • ' +
        meta.callerName
      setStatus('Ready to join ' + meta.callerName + ' over Wi-Fi — no phone number or app install required.')
    })
    .catch((err) => {
      joinRow.hidden = true
      setStatus(err.message || 'This Flatloop call link has expired.')
    })
})()
