// Standard RFC 5545 (.ics) import & export for Outlook, Apple Calendar, Google Calendar,
// and UK University timetable feeds. Runs 100% locally.

function parseIcsDate(raw) {
  const s = String(raw || '').trim()
  const m = s.match(/^(\d{4})(\d{2})(\d{2})(?:T(\d{2})(\d{2})(\d{2})?(Z)?)?$/)
  if (!m) return null
  const [, y, mo, d, h = '09', mi = '00', sec = '00', z] = m
  const iso = `${y}-${mo}-${d}T${h}:${mi}:${sec}${z ? 'Z' : ''}`
  const ts = Date.parse(iso)
  return Number.isFinite(ts) ? ts : null
}

function toIcsUtc(ts) {
  return new Date(ts).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z')
}

function escIcs(text) {
  return String(text || '')
    .replace(/\\/g, '\\\\')
    .replace(/\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;')
}

export function parseICS(icsText) {
  const unfolded = String(icsText || '').replace(/\r\n[ \t]/g, '').replace(/\n[ \t]/g, '')
  const blocks = unfolded.split(/BEGIN:VEVENT/i).slice(1)
  const events = []
  for (const block of blocks) {
    const body = block.split(/END:VEVENT/i)[0] || ''
    const getProp = (name) => {
      const m = body.match(new RegExp('^' + name + '(?:;[^:\\r\\n]*)?:([^\\r\\n]+)', 'im'))
      return m ? m[1].replace(/\\n/g, ' ').replace(/\\,/g, ',').replace(/\\;/g, ';').trim() : ''
    }
    const title = getProp('SUMMARY')
    const start = parseIcsDate(getProp('DTSTART'))
    if (!title || !start) continue
    const end = parseIcsDate(getProp('DTEND')) || start + 3600000
    events.push({
      title: title.slice(0, 80),
      start,
      end,
      location: getProp('LOCATION').slice(0, 80),
      notes: getProp('DESCRIPTION').slice(0, 240),
      category: 'uni',
      source: 'ics',
    })
    if (events.length >= 80) break
  }
  return events
}

export function exportICS(flat, extraEvents = []) {
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Flatloop//Residence Calendar//EN',
    'CALSCALE:GREGORIAN',
    'X-WR-CALNAME:' + escIcs((flat.name || 'Flatloop') + ' Residence Schedule'),
  ]
  const all = [...(flat.calendar || []), ...extraEvents]
  for (const ev of all) {
    if (!ev.start) continue
    const start = Number(ev.start)
    const end = Number(ev.end || start + 3600000)
    lines.push(
      'BEGIN:VEVENT',
      'UID:' + (ev.id || 'fl-' + start) + '@flatloop.local',
      'DTSTAMP:' + toIcsUtc(Date.now()),
      'DTSTART:' + toIcsUtc(start),
      'DTEND:' + toIcsUtc(end),
      'SUMMARY:' + escIcs(ev.title),
      ...(ev.location ? ['LOCATION:' + escIcs(ev.location)] : []),
      ...(ev.notes ? ['DESCRIPTION:' + escIcs(ev.notes)] : []),
      'END:VEVENT',
    )
  }
  lines.push('END:VCALENDAR')
  return lines.join('\r\n')
}
