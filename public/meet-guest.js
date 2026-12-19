;(function () {
  const token = location.pathname.split('/').filter(Boolean).pop() || ''
  const titleEl = document.getElementById('meetTitle')
  const metaEl = document.getElementById('meetMeta')
  const frameEl = document.getElementById('meetFrame')
  const peopleEl = document.getElementById('meetPeople')
  const statusEl = document.getElementById('meetStatus')
  const navEl = document.getElementById('openDirections')
  const form = document.getElementById('checkInForm')
  const nameInput = document.getElementById('guestName')

  function esc(s) {
    return String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])
  }

  function haversineMeters(aLat, aLng, bLat, bLng) {
    const R = 6371000
    const dLat = ((bLat - aLat) * Math.PI) / 180
    const dLng = ((bLng - aLng) * Math.PI) / 180
    const x =
      Math.sin(dLat / 2) ** 2 +
      Math.cos((aLat * Math.PI) / 180) * Math.cos((bLat * Math.PI) / 180) * Math.sin(dLng / 2) ** 2
    return Math.round(2 * R * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x)))
  }

  function render(data) {
    titleEl.textContent = data.title || 'Flatloop Meetup'
    metaEl.textContent = [data.createdByName ? 'Host: ' + data.createdByName : '', data.when, data.address]
      .filter(Boolean)
      .join(' • ')
    const lat = Number(data.lat)
    const lng = Number(data.lng)
    const pad = 0.0045
    const bbox = `${(lng - pad).toFixed(5)},${(lat - pad).toFixed(5)},${(lng + pad).toFixed(5)},${(lat + pad).toFixed(5)}`
    const url = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat.toFixed(5)},${lng.toFixed(5)}`
    if (frameEl.dataset.src !== url) {
      frameEl.dataset.src = url
      frameEl.src = url
    }
    navEl.href = `https://www.openstreetmap.org/directions?engine=fossgis_osrm_foot&route=%3B${lat.toFixed(6)}%2C${lng.toFixed(6)}`
    const people = data.people || []
    peopleEl.innerHTML = people.length
      ? people
          .map((p) => {
            const dist = haversineMeters(p.lat, p.lng, lat, lng)
            const distTxt = dist >= 1000 ? (dist / 1000).toFixed(1) + ' km away' : dist + ' m away'
            return `<div class="meetPerson"><div><strong>${esc(p.name)}</strong><div class="muted" style="font-size:12px">${esc(p.note || 'Live pin')}</div></div><span>${esc(distTxt)}</span></div>`
          })
          .join('')
      : '<div class="meetPerson"><span class="muted">No live pins shared yet. Share yours below to meet up.</span></div>'
  }

  async function refresh() {
    try {
      const r = await fetch('/api/locations/meet/' + encodeURIComponent(token))
      const data = await r.json()
      if (!r.ok) throw Error(data.error || 'Meetup expired.')
      render(data)
    } catch (err) {
      titleEl.textContent = 'Meetup unavailable'
      metaEl.textContent = err.message
    }
  }

  form.addEventListener('submit', (ev) => {
    ev.preventDefault()
    const name = nameInput.value.trim()
    if (!name) return
    if (!navigator.geolocation) {
      statusEl.textContent = 'Location services are unavailable in this browser.'
      return
    }
    statusEl.textContent = 'Getting your live GPS coordinates…'
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const r = await fetch('/api/locations/meet/' + encodeURIComponent(token) + '/checkin', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              name,
              lat: pos.coords.latitude,
              lng: pos.coords.longitude,
              note: 'Heading to meetup',
            }),
          })
          const data = await r.json()
          if (!r.ok) throw Error(data.error || 'Could not check in.')
          render(data)
          statusEl.textContent = 'Live pin shared! Updates automatically for 60 minutes.'
        } catch (err) {
          statusEl.textContent = err.message
        }
      },
      (err) => {
        statusEl.textContent = 'Location permission denied: ' + (err.message || 'enable GPS to share.')
      },
      { enableHighAccuracy: true, timeout: 12000 },
    )
  })

  refresh()
  setInterval(refresh, 10000)
})()
