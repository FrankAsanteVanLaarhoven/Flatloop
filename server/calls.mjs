import { randomBytes } from 'node:crypto'
import { check } from '../shared/core.mjs'

const CALL_TTL = 45 * 60 * 1000
const ALLOWED_MODES = new Set(['audio', 'video', 'walkthrough'])
const ALLOWED_SIGNALS = new Set(['offer', 'answer', 'ice', 'state', 'renegotiate'])

export function iceServersFromEnv(env = {}) {
  const servers = []
  const stun = String(env.STUN_URL || 'stun:stun.l.google.com:19302').trim()
  if (stun) servers.push({ urls: stun })
  const turn = String(env.TURN_URL || '').trim()
  if (turn) {
    const entry = { urls: turn }
    if (env.TURN_USER) entry.username = String(env.TURN_USER)
    if (env.TURN_CREDENTIAL) entry.credential = String(env.TURN_CREDENTIAL)
    servers.push(entry)
  }
  return servers
}

export function createCallHub(env = {}) {
  const calls = new Map()
  const guestIndex = new Map()
  const userStreams = new Map() // actorId -> Set<res>
  const guestStreams = new Map() // guestToken -> Set<res>
  const keepalives = new Set()
  const iceServers = iceServersFromEnv(env)

  function sweep() {
    const now = Date.now()
    for (const [id, call] of calls.entries()) {
      if (now - call.updatedAt > CALL_TTL || (call.endedAt && now - call.endedAt > 120000)) {
        calls.delete(id)
        guestIndex.delete(call.guestToken)
        guestStreams.delete(call.guestToken)
      }
    }
  }

  function writeSse(res, event, data) {
    try {
      res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`)
    } catch {}
  }

  function notifyUser(actorId, event, data) {
    const set = userStreams.get(actorId)
    if (!set) return
    for (const res of set) writeSse(res, event, data)
  }

  function notifyGuest(guestToken, event, data) {
    const set = guestStreams.get(guestToken)
    if (!set) return
    for (const res of set) writeSse(res, event, data)
  }

  function broadcastCall(call, senderKey, event, data) {
    for (const uid of call.participants) {
      if (uid !== senderKey) notifyUser(uid, event, data)
    }
    if (senderKey !== 'guest') {
      notifyGuest(call.guestToken, event, data)
    }
  }

  function attachUserStream(actorId, res) {
    res.set({
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-store',
      Connection: 'keep-alive',
    })
    res.flushHeaders?.()
    if (!userStreams.has(actorId)) userStreams.set(actorId, new Set())
    userStreams.get(actorId).add(res)
    writeSse(res, 'ready', { ok: true, iceServers })
    const keepalive = setInterval(() => {
      try {
        res.write(': ping\n\n')
      } catch {}
    }, 25000)
    keepalive.unref?.()
    keepalives.add(keepalive)
    res.on('close', () => {
      clearInterval(keepalive)
      keepalives.delete(keepalive)
      userStreams.get(actorId)?.delete(res)
    })
  }

  function attachGuestStream(guestToken, res) {
    sweep()
    const callId = guestIndex.get(guestToken)
    const call = callId ? calls.get(callId) : null
    check(call && !call.endedAt, 'Call link expired or ended.')
    res.set({
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-store',
      Connection: 'keep-alive',
    })
    res.flushHeaders?.()
    if (!guestStreams.has(guestToken)) guestStreams.set(guestToken, new Set())
    guestStreams.get(guestToken).add(res)
    writeSse(res, 'ready', {
      ok: true,
      callId: call.id,
      callerName: call.callerName,
      mode: call.mode,
      iceServers,
    })
    // Replay any queued signals targeted for the guest (e.g., initial WebRTC offer)
    for (const item of call.pendingForGuest) {
      writeSse(res, 'call:signal', item)
    }
    call.pendingForGuest = []
    const keepalive = setInterval(() => {
      try {
        res.write(': ping\n\n')
      } catch {}
    }, 25000)
    keepalive.unref?.()
    keepalives.add(keepalive)
    res.on('close', () => {
      clearInterval(keepalive)
      keepalives.delete(keepalive)
      guestStreams.get(guestToken)?.delete(res)
    })
  }

  function startCall({ callerId, callerName, homeId, threadId, targetIds = [], targetName = '', mode = 'video', origin }) {
    sweep()
    check(ALLOWED_MODES.has(mode), 'Unsupported call mode.')
    const id = 'call_' + randomBytes(9).toString('base64url')
    const guestToken = randomBytes(18).toString('base64url')
    const participants = new Set([callerId, ...targetIds.filter(Boolean)])
    const call = {
      id,
      guestToken,
      callerId,
      callerName: String(callerName || 'Resident').slice(0, 80),
      targetName: String(targetName || 'Flatmate').slice(0, 80),
      homeId: homeId || '',
      threadId: threadId || '',
      mode,
      participants,
      joined: new Set([callerId]),
      pendingForGuest: [],
      createdAt: Date.now(),
      updatedAt: Date.now(),
      endedAt: null,
    }
    calls.set(id, call)
    guestIndex.set(guestToken, id)
    const guestUrl = `${origin.replace(/\/$/, '')}/call/${guestToken}`
    const payload = {
      callId: id,
      callerId,
      callerName: call.callerName,
      targetName: call.targetName,
      homeId: call.homeId,
      threadId: call.threadId,
      mode,
      guestUrl,
      createdAt: call.createdAt,
    }
    for (const uid of participants) {
      if (uid !== callerId) notifyUser(uid, 'call:ring', payload)
    }
    return { ...payload, guestToken, iceServers }
  }

  function joinCall(callId, actorId, actorName) {
    sweep()
    const call = calls.get(callId)
    check(call && !call.endedAt, 'Call is no longer active.')
    check(call.participants.has(actorId), 'You are not a participant in this call.')
    call.joined.add(actorId)
    call.updatedAt = Date.now()
    const evt = { callId, peerId: actorId, peerName: String(actorName || 'Resident').slice(0, 80), mode: call.mode }
    broadcastCall(call, actorId, 'call:joined', evt)
    return { ok: true, callId, mode: call.mode, iceServers }
  }

  function relaySignal(callId, senderKey, senderName, body) {
    sweep()
    const call = calls.get(callId)
    check(call && !call.endedAt, 'Call is no longer active.')
    if (senderKey !== 'guest') check(call.participants.has(senderKey), 'Not authorized for this call.')
    const type = String(body?.type || '')
    check(ALLOWED_SIGNALS.has(type), 'Invalid WebRTC signal type.')
    call.updatedAt = Date.now()
    const msg = {
      callId,
      from: senderKey,
      fromName: String(senderName || 'Participant').slice(0, 80),
      type,
      data: body.data ?? null,
    }
    broadcastCall(call, senderKey, 'call:signal', msg)
    if (senderKey !== 'guest' && (!guestStreams.get(call.guestToken) || guestStreams.get(call.guestToken).size === 0)) {
      if (call.pendingForGuest.length < 32) call.pendingForGuest.push(msg)
    }
    return { ok: true }
  }

  function endCall(callId, senderKey, reason = 'ended') {
    sweep()
    const call = calls.get(callId)
    if (!call) return { ok: true }
    if (senderKey !== 'guest') check(call.participants.has(senderKey), 'Not authorized for this call.')
    call.endedAt = Date.now()
    call.updatedAt = call.endedAt
    broadcastCall(call, senderKey, 'call:ended', { callId, by: senderKey, reason })
    return { ok: true }
  }

  function activeForUser(actorId) {
    sweep()
    const out = []
    for (const call of calls.values()) {
      if (!call.endedAt && call.participants.has(actorId)) {
        out.push({
          callId: call.id,
          callerId: call.callerId,
          callerName: call.callerName,
          targetName: call.targetName,
          homeId: call.homeId,
          threadId: call.threadId,
          mode: call.mode,
          joined: call.joined.has(actorId),
          createdAt: call.createdAt,
        })
      }
    }
    return out
  }

  function guestInfo(guestToken) {
    sweep()
    const callId = guestIndex.get(guestToken)
    const call = callId ? calls.get(callId) : null
    check(call && !call.endedAt, 'Call link expired or ended.')
    return {
      callId: call.id,
      callerName: call.callerName,
      targetName: call.targetName,
      mode: call.mode,
      iceServers,
    }
  }

  function guestAction(guestToken, body) {
    sweep()
    const callId = guestIndex.get(guestToken)
    const call = callId ? calls.get(callId) : null
    check(call && !call.endedAt, 'Call link expired or ended.')
    const guestName = String(body?.name || call.targetName || 'Guest').slice(0, 80)
    if (body?.action === 'join') {
      call.joined.add('guest')
      call.updatedAt = Date.now()
      broadcastCall(call, 'guest', 'call:joined', { callId: call.id, peerId: 'guest', peerName: guestName, mode: call.mode })
      return { ok: true, callId: call.id, mode: call.mode, iceServers }
    }
    if (body?.action === 'end') return endCall(call.id, 'guest', 'hangup')
    return relaySignal(call.id, 'guest', guestName, body)
  }

  function closeAll() {
    for (const t of keepalives) clearInterval(t)
    keepalives.clear()
    for (const set of userStreams.values()) {
      for (const res of set) {
        try {
          res.end()
        } catch {}
      }
    }
    for (const set of guestStreams.values()) {
      for (const res of set) {
        try {
          res.end()
        } catch {}
      }
    }
    userStreams.clear()
    guestStreams.clear()
  }

  return {
    iceServers,
    attachUserStream,
    attachGuestStream,
    startCall,
    joinCall,
    relaySignal,
    endCall,
    activeForUser,
    guestInfo,
    guestAction,
    closeAll,
  }
}
