import { randomBytes } from 'node:crypto'
import { check, clean } from '../shared/core.mjs'

function validCoord(lat, lng) {
  const la = Number(lat)
  const ln = Number(lng)
  check(Number.isFinite(la) && la >= -90 && la <= 90, 'Invalid latitude.')
  check(Number.isFinite(ln) && ln >= -180 && ln <= 180, 'Invalid longitude.')
  return { lat: Number(la.toFixed(6)), lng: Number(ln.toFixed(6)) }
}

export function createLocationHub() {
  const beacons = new Map() // userId -> beacon record
  const meetups = new Map() // meetupId -> meetup record
  const tokenToMeetup = new Map() // guestToken -> meetupId

  function prune() {
    const now = Date.now()
    for (const [uid, b] of beacons.entries()) {
      if (b.expiresAt <= now) beacons.delete(uid)
    }
    for (const [mid, m] of meetups.entries()) {
      if (m.expiresAt <= now) {
        meetups.delete(mid)
        if (m.guestToken) tokenToMeetup.delete(m.guestToken)
      } else if (m.guestPins) {
        for (const [gid, pin] of Object.entries(m.guestPins)) {
          if (pin.expiresAt <= now) delete m.guestPins[gid]
        }
      }
    }
  }

  function updateBeacon({ userId, name, homeId = '', lat, lng, accuracy = 0, heading = null, durationMinutes = 60, note = '' }) {
    prune()
    check(userId, 'User ID required.')
    const pos = validCoord(lat, lng)
    const mins = Math.max(5, Math.min(480, Number(durationMinutes) || 60))
    const now = Date.now()
    const existing = beacons.get(userId)
    const shareToken = existing?.shareToken || randomBytes(16).toString('base64url')
    const rec = {
      userId: String(userId),
      name: clean(name || 'Resident', 60),
      homeId: clean(homeId || '', 64, false),
      lat: pos.lat,
      lng: pos.lng,
      accuracy: Math.max(0, Math.min(5000, Number(accuracy) || 0)),
      heading: Number.isFinite(Number(heading)) ? Number(heading) : null,
      note: clean(note || '', 140, false),
      updatedAt: now,
      expiresAt: now + mins * 60000,
      shareToken,
    }
    beacons.set(userId, rec)
    return rec
  }

  function stopBeacon(userId) {
    beacons.delete(String(userId))
    return { ok: true, stopped: true }
  }

  function createMeetup({ userId, name, homeId = '', title, lat, lng, address = '', note = '', when = '', durationMinutes = 240, origin = '' }) {
    prune()
    check(userId, 'User ID required.')
    const pos = validCoord(lat, lng)
    const mins = Math.max(15, Math.min(1440, Number(durationMinutes) || 240))
    const now = Date.now()
    const id = 'meet_' + randomBytes(8).toString('hex')
    const guestToken = randomBytes(18).toString('base64url')
    const meetup = {
      id,
      homeId: clean(homeId || '', 64, false),
      createdBy: String(userId),
      createdByName: clean(name || 'Resident', 60),
      title: clean(title || 'Flatloop Meetup', 80),
      address: clean(address || '', 160, false),
      note: clean(note || '', 200, false),
      when: clean(when || 'Now', 60),
      lat: pos.lat,
      lng: pos.lng,
      createdAt: now,
      expiresAt: now + mins * 60000,
      guestToken,
      shareUrl: origin ? `${origin.replace(/\/$/, '')}/meet/${guestToken}` : `/meet/${guestToken}`,
      guestPins: {},
    }
    meetups.set(id, meetup)
    tokenToMeetup.set(guestToken, id)
    return meetup
  }

  function deleteMeetup(meetupId, userId) {
    const m = meetups.get(meetupId)
    if (!m) return { ok: true }
    check(m.createdBy === String(userId), 'Only the meetup creator can cancel it.')
    meetups.delete(meetupId)
    if (m.guestToken) tokenToMeetup.delete(m.guestToken)
    return { ok: true }
  }

  function snapshot(homeId = '') {
    prune()
    const filterHome = clean(homeId || '', 64, false)
    const liveBeacons = [...beacons.values()].filter((b) => !filterHome || !b.homeId || b.homeId === filterHome)
    const liveMeetups = [...meetups.values()]
      .filter((m) => !filterHome || !m.homeId || m.homeId === filterHome)
      .map((m) => ({
        ...m,
        guestPins: Object.values(m.guestPins || {}),
      }))
    return { beacons: liveBeacons, meetups: liveMeetups, serverTime: Date.now() }
  }

  function guestView(token) {
    prune()
    const mid = tokenToMeetup.get(String(token || ''))
    const m = mid ? meetups.get(mid) : null
    check(m, 'This live meetup link has expired or does not exist.')
    const creatorBeacon = beacons.get(m.createdBy) || null
    const people = []
    if (creatorBeacon) {
      people.push({
        id: 'host',
        name: creatorBeacon.name,
        lat: creatorBeacon.lat,
        lng: creatorBeacon.lng,
        note: creatorBeacon.note || 'Host live location',
        updatedAt: creatorBeacon.updatedAt,
      })
    }
    for (const gp of Object.values(m.guestPins || {})) {
      people.push(gp)
    }
    return {
      id: m.id,
      title: m.title,
      address: m.address,
      note: m.note,
      when: m.when,
      createdByName: m.createdByName,
      lat: m.lat,
      lng: m.lng,
      expiresAt: m.expiresAt,
      people,
    }
  }

  function guestCheckIn(token, { name, lat, lng, note = '' }) {
    prune()
    const mid = tokenToMeetup.get(String(token || ''))
    const m = mid ? meetups.get(mid) : null
    check(m, 'This live meetup link has expired or does not exist.')
    const pos = validCoord(lat, lng)
    const cleanName = clean(name || 'Friend', 50)
    const pinId = 'g_' + cleanName.toLowerCase().replace(/[^a-z0-9]+/g, '_').slice(0, 24)
    const now = Date.now()
    m.guestPins[pinId] = {
      id: pinId,
      name: cleanName,
      lat: pos.lat,
      lng: pos.lng,
      note: clean(note || 'On the way', 100),
      updatedAt: now,
      expiresAt: Math.min(m.expiresAt, now + 60 * 60000),
    }
    return guestView(token)
  }

  return { updateBeacon, stopBeacon, createMeetup, deleteMeetup, snapshot, guestView, guestCheckIn }
}
