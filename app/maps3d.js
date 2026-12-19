// Flatloop 3D Spatial Maps, Satellite Globe, Street View, Navigation, Transport & Live Meetup Finder
// 100% Open-Source stack (no proprietary API keys required):
//   - MapLibre GL JS v5 (BSD-3) with real 3D WebGL Globe projection & 3D extruded buildings
//   - Esri World Imagery (Satellite) + OpenFreeMap Liberty (3D Buildings) + OpenStreetMap + OpenTopoMap
//   - KartaView Open-Source Street-Level Imagery + Native Look Around / Street View handoff
//   - OSRM (router.project-osrm.org) turn-by-turn walking / cycling / driving navigation
//   - OpenStreetMap Overpass & Nominatim for transport, supermarkets, shops, pharmacies & universities
//   - Privacy-first Live Location Beacon & Shareable Meetup Finder (/meet/:token)

import { Map as MapLibreMap, Marker, NavigationControl, LngLatBounds, setWorkerUrl } from 'maplibre-gl'
import { escapeHtml, openURL, shareText } from './platform.js'

let workerConfigured = false
function ensureMapWorker() {
  if (workerConfigured || typeof window === 'undefined') return
  workerConfigured = true
  try {
    if (location.protocol === 'file:') {
      const blob = new Blob(['self.onmessage=function(){}'], { type: 'text/javascript' })
      setWorkerUrl(URL.createObjectURL(blob))
    } else {
      setWorkerUrl(new URL('./maplibre-gl-worker.mjs', location.href).href)
    }
  } catch {}
}

const DEFAULT_HOME = {
  lat: 54.9698,
  lng: -1.6177,
  label: "Burgess House • St James' Blvd, NE1 4BW",
}

// Accurate Newcastle NE1 fallback facilities so maps & transport work instantaneously even offline
const BUILTIN_POIS = {
  transport: [
    { name: 'St James Metro Station', kind: 'Metro', lat: 54.9743, lng: -1.6213, address: 'Strawberry Pl, NE1 4ST' },
    { name: 'Newcastle Central Station (Rail & Metro)', kind: 'Rail / Metro', lat: 54.9685, lng: -1.6171, address: 'Neville St, NE1 5DL' },
    { name: 'Monument Metro Station', kind: 'Metro', lat: 54.9739, lng: -1.6132, address: 'Grey St, NE1 6EE' },
    { name: "St James' Boulevard Bus Hub", kind: 'Bus', lat: 54.9704, lng: -1.6184, address: "St James' Blvd, NE1 4BW" },
    { name: 'Eldon Square Bus Concourse', kind: 'Bus Station', lat: 54.9756, lng: -1.6152, address: 'Percy St, NE1 7JB' },
  ],
  shops: [
    { name: 'Tesco Express (Central)', kind: 'Supermarket', lat: 54.9696, lng: -1.6151, address: 'Neville St, NE1 5EN' },
    { name: "Sainsbury's Local", kind: 'Supermarket', lat: 54.9721, lng: -1.6143, address: 'Newgate St, NE1 5RE' },
    { name: 'Grainger Market', kind: 'Market & Fresh Food', lat: 54.9731, lng: -1.6157, address: 'Grainger St, NE1 5QQ' },
    { name: 'Co-op Food (Westgate)', kind: 'Supermarket', lat: 54.9708, lng: -1.6209, address: 'Westgate Rd, NE1 4AG' },
    { name: 'Eldon Square Shopping Centre', kind: 'Shopping', lat: 54.9746, lng: -1.6148, address: 'Percy St, NE1 7JB' },
  ],
  study: [
    { name: 'Newcastle University (Main Campus)', kind: 'University', lat: 54.9794, lng: -1.6151, address: 'King’s Rd, NE1 7RU' },
    { name: 'Newcastle Helix / Urban Sciences', kind: 'Campus', lat: 54.9734, lng: -1.6251, address: '1 Science Sq, NE4 5TG' },
    { name: 'Philip Robinson Library', kind: 'Library', lat: 54.9797, lng: -1.6122, address: 'Jesmond Rd W, NE2 4HQ' },
    { name: 'Northumbria University City Campus', kind: 'University', lat: 54.9776, lng: -1.6075, address: 'Sutherland Bldg, NE1 8ST' },
    { name: 'Newcastle City Library', kind: 'Public Library', lat: 54.9753, lng: -1.6105, address: '33 New Bridge St W, NE1 8AX' },
  ],
  health: [
    { name: 'Royal Victoria Infirmary (RVI A&E)', kind: 'Hospital A&E', lat: 54.9792, lng: -1.6194, address: 'Queen Victoria Rd, NE1 4LP' },
    { name: 'Boots Pharmacy (Eldon Square)', kind: 'Pharmacy', lat: 54.9745, lng: -1.6142, address: 'Eldon Sq, NE1 7JB' },
    { name: 'Saville Medical Group (Student GP)', kind: 'GP Clinic', lat: 54.9758, lng: -1.6109, address: '7 Saville Pl, NE1 8DQ' },
    { name: 'Forth Banks Police Station', kind: 'Police', lat: 54.9672, lng: -1.6212, address: 'Forth Banks, NE1 3PH' },
  ],
  food: [
    { name: 'Chinatown (Stowell Street)', kind: 'Restaurants', lat: 54.9729, lng: -1.6197, address: 'Stowell St, NE1 4YB' },
    { name: 'The Gate Leisure & Dining', kind: 'Dining', lat: 54.9735, lng: -1.6184, address: 'Newgate St, NE1 5TG' },
    { name: 'Pink Lane Coffee', kind: 'Cafe', lat: 54.9693, lng: -1.6169, address: '1 Pink Ln, NE1 5DW' },
    { name: 'Greggs (Central Station)', kind: 'Bakery', lat: 54.9691, lng: -1.6163, address: 'Neville St, NE1 5DL' },
  ],
}

export const mapState = {
  style: 'globe', // globe | buildings | street | terrain
  category: 'transport',
  routeMode: 'foot', // foot | bike | car
  center: { ...DEFAULT_HOME },
  myPos: null, // { lat, lng, accuracy, updatedAt }
  sharing: false,
  shareExpiresAt: 0,
  shareDuration: 60,
  shareNote: 'Walking back to flat',
  watchId: null,
  selectedPlace: null,
  pois: [...BUILTIN_POIS.transport],
  route: null, // { distanceM, durationS, steps, geometry, destName }
  streetView: null, // { lat, lng, imgUrl, heading, capturedAt, address, loading, fallback }
  beacons: [],
  meetups: [],
  searchQuery: '',
  statusText: '3D Globe Satellite ready',
}

let mapInstance = null
let mapMarkers = []
let mapCallbacks = null
let syncTimer = null

function hasWebGL2() {
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

export function haversineMeters(aLat, aLng, bLat, bLng) {
  const R = 6371000
  const dLat = ((bLat - aLat) * Math.PI) / 180
  const dLng = ((bLng - aLng) * Math.PI) / 180
  const x =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((aLat * Math.PI) / 180) * Math.cos((bLat * Math.PI) / 180) * Math.sin(dLng / 2) ** 2
  return Math.round(2 * R * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x)))
}

export function formatDistance(m) {
  const n = Math.round(Number(m) || 0)
  return n >= 1000 ? (n / 1000).toFixed(2) + ' km' : n + ' m'
}

export function formatDuration(sec) {
  const mins = Math.max(1, Math.round((Number(sec) || 0) / 60))
  if (mins < 60) return mins + ' min'
  const h = Math.floor(mins / 60)
  const r = mins % 60
  return r ? `${h}h ${r}m` : `${h}h`
}

function buildRasterStyle(kind) {
  if (kind === 'buildings') return 'https://tiles.openfreemap.org/styles/liberty'
  if (kind === 'terrain') {
    return {
      version: 8,
      projection: { type: 'globe' },
      sources: {
        topo: {
          type: 'raster',
          tiles: ['https://a.tile.opentopomap.org/{z}/{x}/{y}.png', 'https://b.tile.opentopomap.org/{z}/{x}/{y}.png'],
          tileSize: 256,
          attribution: '© OpenTopoMap / OpenStreetMap',
        },
      },
      layers: [{ id: 'topo-layer', type: 'raster', source: 'topo' }],
    }
  }
  if (kind === 'street') {
    return {
      version: 8,
      projection: { type: 'globe' },
      sources: {
        osm: {
          type: 'raster',
          tiles: ['https://tile.openstreetmap.org/{z}/{x}/{y}.png'],
          tileSize: 256,
          attribution: '© OpenStreetMap contributors',
        },
      },
      layers: [{ id: 'osm-layer', type: 'raster', source: 'osm' }],
    }
  }
  // Default: Cesium-style 3D Globe Satellite + crisp hybrid road labels
  return {
    version: 8,
    projection: { type: 'globe' },
    sky: {
      'sky-color': '#0b1026',
      'horizon-color': '#312e81',
      'fog-color': '#1e1b4b',
      'atmosphere-blend': 0.85,
    },
    sources: {
      sat: {
        type: 'raster',
        tiles: ['https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'],
        tileSize: 256,
        maxzoom: 19,
        attribution: 'Imagery © Esri • Data © OpenStreetMap',
      },
      labels: {
        type: 'raster',
        tiles: [
          'https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}',
        ],
        tileSize: 256,
        maxzoom: 19,
      },
    },
    layers: [
      { id: 'sat-layer', type: 'raster', source: 'sat' },
      { id: 'sat-labels', type: 'raster', source: 'labels', paint: { 'raster-opacity': 0.88 } },
    ],
  }
}

export function destroySpatialMap() {
  clearInterval(syncTimer)
  syncTimer = null
  for (const mk of mapMarkers) {
    try {
      mk.remove()
    } catch {}
  }
  mapMarkers = []
  if (mapInstance) {
    try {
      mapInstance.remove()
    } catch {}
    mapInstance = null
  }
}

function clearMarkers() {
  for (const mk of mapMarkers) {
    try {
      mk.remove()
    } catch {}
  }
  mapMarkers = []
}

function makePinEl(kind, label) {
  const el = document.createElement('button')
  el.type = 'button'
  el.className = 'flMapPin ' + kind
  el.title = label || ''
  el.setAttribute('aria-label', label || 'Map marker')
  el.innerHTML = `<span class="flPinCore"></span>`
  return el
}

function renderRouteLayer() {
  if (!mapInstance || !mapInstance.isStyleLoaded()) return
  const srcId = 'fl-route-src'
  const glowId = 'fl-route-glow'
  const lineId = 'fl-route-line'
  if (mapInstance.getLayer(lineId)) mapInstance.removeLayer(lineId)
  if (mapInstance.getLayer(glowId)) mapInstance.removeLayer(glowId)
  if (mapInstance.getSource(srcId)) mapInstance.removeSource(srcId)
  if (!mapState.route?.geometry) return
  mapInstance.addSource(srcId, {
    type: 'geojson',
    data: {
      type: 'Feature',
      geometry: mapState.route.geometry,
      properties: {},
    },
  })
  mapInstance.addLayer({
    id: glowId,
    type: 'line',
    source: srcId,
    paint: {
      'line-color': '#60a5fa',
      'line-width': 12,
      'line-opacity': 0.34,
      'line-blur': 6,
    },
  })
  mapInstance.addLayer({
    id: lineId,
    type: 'line',
    source: srcId,
    layout: { 'line-cap': 'round', 'line-join': 'round' },
    paint: {
      'line-color': '#4f46e5',
      'line-width': 5,
      'line-opacity': 0.96,
    },
  })
}

export function refreshMapMarkers() {
  if (!mapInstance) return
  clearMarkers()

  // Residence home pin
  const homeEl = makePinEl('home', mapState.center.label)
  homeEl.addEventListener('click', (ev) => {
    ev.stopPropagation()
    selectMapPoint({ ...mapState.center, name: mapState.center.label, kind: 'Residence' })
  })
  mapMarkers.push(new Marker({ element: homeEl }).setLngLat([mapState.center.lng, mapState.center.lat]).addTo(mapInstance))

  // User live GPS pin
  if (mapState.myPos) {
    const meEl = makePinEl('me', 'Your live location')
    mapMarkers.push(
      new Marker({ element: meEl }).setLngLat([mapState.myPos.lng, mapState.myPos.lat]).addTo(mapInstance),
    )
  }

  // Nearby POIs
  for (const p of mapState.pois || []) {
    const el = makePinEl('poi', `${p.name} (${p.kind})`)
    el.addEventListener('click', (ev) => {
      ev.stopPropagation()
      selectMapPoint(p)
    })
    mapMarkers.push(new Marker({ element: el }).setLngLat([p.lng, p.lat]).addTo(mapInstance))
  }

  // Live People Beacons
  for (const b of mapState.beacons || []) {
    const el = makePinEl('person', `${b.name} • ${b.note || 'Live location'}`)
    el.addEventListener('click', (ev) => {
      ev.stopPropagation()
      selectMapPoint({ name: b.name, kind: 'Live Person', lat: b.lat, lng: b.lng, address: b.note || 'Sharing live location' })
    })
    mapMarkers.push(new Marker({ element: el }).setLngLat([b.lng, b.lat]).addTo(mapInstance))
  }

  // Meetup Pins
  for (const m of mapState.meetups || []) {
    const el = makePinEl('meetup', `Meetup: ${m.title}`)
    el.addEventListener('click', (ev) => {
      ev.stopPropagation()
      selectMapPoint({ name: m.title, kind: 'Meetup Point', lat: m.lat, lng: m.lng, address: m.address || m.when })
    })
    mapMarkers.push(new Marker({ element: el }).setLngLat([m.lng, m.lat]).addTo(mapInstance))
  }

  renderRouteLayer()
}

export function selectMapPoint(point) {
  mapState.selectedPlace = point
  if (mapInstance && Number.isFinite(point?.lat) && Number.isFinite(point?.lng)) {
    mapInstance.flyTo({ center: [point.lng, point.lat], zoom: Math.max(mapInstance.getZoom(), 15.8), pitch: 58, duration: 900 })
  }
  mapCallbacks?.onUpdate?.()
}

export function mountSpatialMap(container, callbacks = {}) {
  mapCallbacks = callbacks
  destroySpatialMap()
  if (!container) return
  if (!hasWebGL2()) {
    container.innerHTML = `<div class="mapFallback"><strong>3D Globe & Satellite Canvas</strong><p class="muted">WebGL2 is disabled in this headless renderer. All navigation, nearby transport, street-view links, and live location meetups remain active below.</p></div>`
    return
  }
  ensureMapWorker()
  try {
    mapInstance = new MapLibreMap({
      container,
      style: buildRasterStyle(mapState.style),
      center: [mapState.center.lng, mapState.center.lat],
      zoom: 15.2,
      pitch: 56,
      bearing: -18,
      antialias: true,
      attributionControl: false,
    })
    mapInstance.addControl(new NavigationControl({ visualizePitch: true }), 'top-right')
    mapInstance.on('error', () => {})
    mapInstance.on('style.load', () => {
      try {
        mapInstance.setProjection({ type: 'globe' })
      } catch {}
      refreshMapMarkers()
    })
    mapInstance.on('load', () => {
      refreshMapMarkers()
    })
    mapInstance.on('click', (ev) => {
      const { lng, lat } = ev.lngLat
      selectMapPoint({
        name: `Pinned spot (${lat.toFixed(4)}, ${lng.toFixed(4)})`,
        kind: 'Custom Pin',
        lat: Number(lat.toFixed(6)),
        lng: Number(lng.toFixed(6)),
        address: `${lat.toFixed(5)}, ${lng.toFixed(5)}`,
      })
    })
  } catch {
    container.innerHTML = `<div class="mapFallback"><strong>Spatial Map Ready</strong><p class="muted">Use the controls below for routes, nearby facilities, Street View, and live meetups.</p></div>`
  }

  if (callbacks.fetchLiveLocations) {
    callbacks.fetchLiveLocations().catch(() => {})
    syncTimer = setInterval(() => callbacks.fetchLiveLocations().catch(() => {}), 12000)
  }
}

export function setMapStyleMode(style) {
  mapState.style = style
  mapState.statusText =
    style === 'globe'
      ? '3D Globe Satellite + Hybrid Labels'
      : style === 'buildings'
        ? '3D Extruded City Buildings (OpenFreeMap)'
        : style === 'terrain'
          ? '3D Topographic Terrain'
          : 'OpenStreetMap Crisp Street'
  if (mapInstance) {
    mapInstance.setStyle(buildRasterStyle(style))
  }
  mapCallbacks?.onUpdate?.()
}

export function flyToSpaceOrbit() {
  if (!mapInstance) return
  mapState.statusText = 'Orbital 3D Earth View (Cesium-style Globe)'
  mapInstance.flyTo({ center: [mapState.center.lng, mapState.center.lat], zoom: 1.85, pitch: 18, bearing: 0, duration: 1500 })
  mapCallbacks?.onUpdate?.()
}

export function flyToHomeResidence() {
  if (!mapInstance) return
  mapState.statusText = 'Centred on ' + mapState.center.label
  mapInstance.flyTo({ center: [mapState.center.lng, mapState.center.lat], zoom: 16.0, pitch: 58, bearing: -18, duration: 1200 })
  mapCallbacks?.onUpdate?.()
}

export async function searchPlaces(query) {
  const q = String(query || '').trim()
  if (!q) return
  mapState.searchQuery = q
  mapState.statusText = `Searching "${q}" on OpenStreetMap…`
  mapCallbacks?.onUpdate?.()
  try {
    const viewbox = `${(mapState.center.lng - 0.12).toFixed(4)},${(mapState.center.lat + 0.08).toFixed(4)},${(mapState.center.lng + 0.12).toFixed(4)},${(mapState.center.lat - 0.08).toFixed(4)}`
    const r = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&limit=6&viewbox=${viewbox}&q=${encodeURIComponent(q)}`,
      { signal: AbortSignal.timeout(9000) },
    )
    const rows = await r.json()
    if (Array.isArray(rows) && rows.length) {
      mapState.pois = rows.map((row) => ({
        name: (row.display_name || q).split(',')[0],
        kind: row.type ? row.type.replace(/_/g, ' ') : 'Place',
        lat: Number(row.lat),
        lng: Number(row.lon),
        address: (row.display_name || '').split(',').slice(1, 3).join(', ').trim(),
      }))
      mapState.statusText = `Found ${mapState.pois.length} places for "${q}"`
      selectMapPoint(mapState.pois[0])
      refreshMapMarkers()
      return
    }
    mapState.statusText = `No results for "${q}"`
  } catch {
    mapState.statusText = 'Search offline — showing local landmarks'
  }
  mapCallbacks?.onUpdate?.()
}

export async function loadNearbyCategory(category) {
  mapState.category = category
  const origin = mapState.myPos || mapState.center
  mapState.pois = [...(BUILTIN_POIS[category] || BUILTIN_POIS.transport)]
  mapState.statusText = `Loading nearby ${category} from OpenStreetMap…`
  refreshMapMarkers()
  mapCallbacks?.onUpdate?.()

  const queryMap = {
    transport: 'node["public_transport"~"station|stop_position"](around:1200,LAT,LNG);node["railway"~"station|subway_entrance"](around:1400,LAT,LNG);',
    shops: 'node["shop"~"supermarket|convenience|bakery|department_store"](around:1100,LAT,LNG);',
    study: 'node["amenity"~"university|library|college"](around:1800,LAT,LNG);',
    health: 'node["amenity"~"hospital|clinic|doctors|pharmacy|police"](around:1800,LAT,LNG);',
    food: 'node["amenity"~"cafe|restaurant|fast_food"](around:900,LAT,LNG);',
  }
  const body = `[out:json][timeout:8];(${(queryMap[category] || queryMap.transport)
    .replaceAll('LAT', origin.lat.toFixed(5))
    .replaceAll('LNG', origin.lng.toFixed(5))});out body 12;`

  try {
    const r = await fetch('https://overpass-api.de/api/interpreter', {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain' },
      body,
      signal: AbortSignal.timeout(7000),
    })
    if (r.ok) {
      const json = await r.json()
      const live = (json.elements || [])
        .filter((el) => el.lat && el.lon && el.tags?.name)
        .slice(0, 10)
        .map((el) => ({
          name: el.tags.name,
          kind: (el.tags.shop || el.tags.amenity || el.tags.railway || el.tags.public_transport || category).replace(/_/g, ' '),
          lat: Number(el.lat),
          lng: Number(el.lon),
          address: [el.tags['addr:street'], el.tags['addr:postcode']].filter(Boolean).join(', ') || 'OpenStreetMap',
        }))
      if (live.length) {
        mapState.pois = live
        mapState.statusText = `Showing ${live.length} live ${category} near you`
        refreshMapMarkers()
        mapCallbacks?.onUpdate?.()
        return
      }
    }
  } catch {}
  mapState.statusText = `Showing ${mapState.pois.length} verified ${category} near residence`
  mapCallbacks?.onUpdate?.()
}

export async function calculateRoute(dest, mode = mapState.routeMode) {
  if (!dest || !Number.isFinite(dest.lat) || !Number.isFinite(dest.lng)) return
  mapState.routeMode = mode
  const start = mapState.myPos || mapState.center
  const profile = mode === 'car' ? 'driving' : mode === 'bike' ? 'cycling' : 'foot'
  mapState.statusText = `Calculating ${mode} route to ${dest.name}…`
  mapCallbacks?.onUpdate?.()

  try {
    const url = `https://router.project-osrm.org/route/v1/${profile}/${start.lng.toFixed(6)},${start.lat.toFixed(6)};${dest.lng.toFixed(6)},${dest.lat.toFixed(6)}?overview=full&geometries=geojson&steps=true`
    const r = await fetch(url, { signal: AbortSignal.timeout(9000) })
    const json = await r.json()
    const rt = json?.routes?.[0]
    if (rt) {
      const steps = (rt.legs?.[0]?.steps || [])
        .slice(0, 12)
        .map((s) => {
          const mod = s.maneuver?.modifier ? ' ' + s.maneuver.modifier : ''
          const typ = (s.maneuver?.type || 'continue').replace(/_/g, ' ')
          const road = s.name ? ' onto ' + s.name : ''
          return `${typ}${mod}${road} (${formatDistance(s.distance)})`
        })
      mapState.route = {
        destName: dest.name,
        mode,
        distanceM: Math.round(rt.distance),
        durationS: Math.round(rt.duration),
        geometry: rt.geometry,
        steps,
      }
      mapState.statusText = `${formatDuration(rt.duration)} (${formatDistance(rt.distance)}) to ${dest.name}`
      renderRouteLayer()
      if (mapInstance && rt.geometry?.coordinates?.length) {
        const bounds = new LngLatBounds()
        for (const c of rt.geometry.coordinates) bounds.extend(c)
        mapInstance.fitBounds(bounds, { padding: 54, pitch: 52, duration: 950 })
      }
      mapCallbacks?.onUpdate?.()
      return
    }
  } catch {}

  // Offline geodesic fallback
  const distM = haversineMeters(start.lat, start.lng, dest.lat, dest.lng)
  const speedMs = mode === 'car' ? 9.5 : mode === 'bike' ? 4.2 : 1.35
  mapState.route = {
    destName: dest.name,
    mode,
    distanceM: distM,
    durationS: Math.round(distM / speedMs),
    geometry: {
      type: 'LineString',
      coordinates: [
        [start.lng, start.lat],
        [dest.lng, dest.lat],
      ],
    },
    steps: [`Head directly toward ${dest.name} (${formatDistance(distM)} straight-line estimate — connect online for turn-by-turn roads).`],
  }
  mapState.statusText = `Estimated ${formatDuration(mapState.route.durationS)} (${formatDistance(distM)}) to ${dest.name}`
  renderRouteLayer()
  mapCallbacks?.onUpdate?.()
}

export async function openStreetViewAt(point) {
  const target = point || mapState.selectedPlace || mapState.myPos || mapState.center
  mapState.streetView = {
    lat: target.lat,
    lng: target.lng,
    name: target.name || target.label || 'Selected Street',
    imgUrl: '',
    heading: 0,
    loading: true,
    fallback: false,
  }
  mapCallbacks?.onUpdate?.()

  try {
    const r = await fetch(
      `https://api.openstreetcam.org/2.0/photo/?lat=${target.lat.toFixed(6)}&lng=${target.lng.toFixed(6)}&radius=180&itemsPerPage=4`,
      { signal: AbortSignal.timeout(7000) },
    )
    if (r.ok) {
      const json = await r.json()
      const items = json?.result?.data || []
      const first = items.find((it) => it.fileurlLTh || it.fileurlProc || it.lth_name)
      if (first) {
        const rawUrl = first.fileurlLTh || first.fileurlProc || (first.lth_name ? 'https://storage.googleapis.com/kartaview/' + first.lth_name : '')
        mapState.streetView = {
          lat: Number(first.lat || target.lat),
          lng: Number(first.lng || target.lng),
          name: target.name || target.label || 'Street Level Panorama',
          imgUrl: rawUrl,
          heading: Math.round(Number(first.heading || 0)),
          capturedAt: first.shotDate || '',
          loading: false,
          fallback: !rawUrl,
        }
        mapCallbacks?.onUpdate?.()
        return
      }
    }
  } catch {}

  mapState.streetView = {
    lat: target.lat,
    lng: target.lng,
    name: target.name || target.label || 'Street View',
    imgUrl: '',
    heading: 0,
    loading: false,
    fallback: true,
  }
  mapCallbacks?.onUpdate?.()
}

export function launchNativeStreetView(lat, lng, provider = 'google') {
  if (provider === 'apple') {
    openURL(`https://maps.apple.com/?ll=${lat.toFixed(6)},${lng.toFixed(6)}&t=k&z=19`)
    return
  }
  openURL(`https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${lat.toFixed(6)},${lng.toFixed(6)}`)
}

export function startLiveLocationShare(durationMinutes, note, onPublish) {
  mapState.shareDuration = Number(durationMinutes) || 60
  mapState.shareNote = String(note || 'Sharing live location').slice(0, 120)
  mapState.sharing = true
  mapState.shareExpiresAt = Date.now() + mapState.shareDuration * 60000
  mapState.statusText = `Live location sharing active (${mapState.shareDuration}m)`

  const handlePos = (lat, lng, accuracy = 15, heading = null) => {
    mapState.myPos = { lat: Number(lat.toFixed(6)), lng: Number(lng.toFixed(6)), accuracy: Math.round(accuracy), heading, updatedAt: Date.now() }
    refreshMapMarkers()
    onPublish?.(mapState.myPos, mapState.shareDuration, mapState.shareNote)
    mapCallbacks?.onUpdate?.()
  }

  if (typeof navigator !== 'undefined' && navigator.geolocation) {
    if (mapState.watchId !== null) navigator.geolocation.clearWatch(mapState.watchId)
    mapState.watchId = navigator.geolocation.watchPosition(
      (pos) => handlePos(pos.coords.latitude, pos.coords.longitude, pos.coords.accuracy, pos.coords.heading),
      () => {
        // Fallback to residence coordinates if GPS denied/unavailable on desktop
        handlePos(mapState.center.lat, mapState.center.lng, 35, null)
      },
      { enableHighAccuracy: true, maximumAge: 5000, timeout: 10000 },
    )
  } else {
    handlePos(mapState.center.lat, mapState.center.lng, 35, null)
  }
  mapCallbacks?.onUpdate?.()
}

export function stopLiveLocationShare(onStop) {
  if (mapState.watchId !== null && typeof navigator !== 'undefined' && navigator.geolocation) {
    navigator.geolocation.clearWatch(mapState.watchId)
  }
  mapState.watchId = null
  mapState.sharing = false
  mapState.shareExpiresAt = 0
  mapState.statusText = 'Live location sharing stopped'
  onStop?.()
  mapCallbacks?.onUpdate?.()
}

export function setResidenceCoords(flat) {
  const txt = [flat?.building, flat?.postcode, flat?.name].filter(Boolean).join(' • ')
  mapState.center = {
    lat: Number(flat?.lat) || DEFAULT_HOME.lat,
    lng: Number(flat?.lng) || DEFAULT_HOME.lng,
    label: txt || DEFAULT_HOME.label,
  }
}

export function renderSpatialMapSheet(flat, meName) {
  setResidenceCoords(flat)
  const origin = mapState.myPos || mapState.center
  const sel = mapState.selectedPlace || mapState.center
  const selDist = haversineMeters(origin.lat, origin.lng, sel.lat, sel.lng)
  const minsLeft = mapState.sharing ? Math.max(1, Math.ceil((mapState.shareExpiresAt - Date.now()) / 60000)) : 0

  const styleButtons = [
    ['globe', '3D Globe Satellite'],
    ['buildings', '3D Buildings'],
    ['street', 'Street'],
    ['terrain', 'Terrain'],
  ]
    .map(
      ([id, lbl]) =>
        `<button type="button" class="chipBtn${mapState.style === id ? ' active' : ' subtle'}" data-do="mapStyle" data-val="${id}">${lbl}</button>`,
    )
    .join('')

  const catButtons = [
    ['transport', 'Transport'],
    ['shops', 'Shops'],
    ['study', 'Uni & Study'],
    ['health', 'Health'],
    ['food', 'Food & Cafes'],
  ]
    .map(
      ([id, lbl]) =>
        `<button type="button" class="chipBtn${mapState.category === id ? ' active' : ' subtle'}" data-do="mapCat" data-val="${id}">${lbl}</button>`,
    )
    .join('')

  const routeModeBtns = [
    ['foot', 'Walk'],
    ['bike', 'Cycle'],
    ['car', 'Drive'],
  ]
    .map(
      ([id, lbl]) =>
        `<button type="button" class="chipBtn${mapState.routeMode === id ? ' active' : ' subtle'}" data-do="mapRouteMode" data-val="${id}">${lbl}</button>`,
    )
    .join('')

  const streetViewBlock = mapState.streetView
    ? `<div class="cardBlock" style="margin-top:10px">
        <div class="splitline">
          <strong>Street View • ${escapeHtml(mapState.streetView.name)}</strong>
          <button type="button" class="chipBtn subtle" data-do="mapCloseStreet">Close</button>
        </div>
        ${
          mapState.streetView.loading
            ? '<p class="muted">Loading open-source KartaView street-level imagery…</p>'
            : mapState.streetView.imgUrl
              ? `<img src="${escapeHtml(mapState.streetView.imgUrl)}" alt="Street level view of ${escapeHtml(mapState.streetView.name)}" style="width:100%;max-height:210px;object-fit:cover;border-radius:14px;margin:8px 0" />
                 <small class="muted">KartaView Open Street Imagery • Heading ${mapState.streetView.heading}° ${escapeHtml(mapState.streetView.capturedAt || '')}</small>`
              : `<p class="muted">No crowdsourced KartaView street photo right at this exact coordinate (${mapState.streetView.lat.toFixed(5)}, ${mapState.streetView.lng.toFixed(5)}). Open full 360° interactive Street View below:</p>`
        }
        <div class="pair" style="margin-top:8px">
          <button type="button" class="chipBtn active" data-do="mapOpen360" data-val="google">Open 360° Street View</button>
          <button type="button" class="chipBtn subtle" data-do="mapOpen360" data-val="apple">Apple Maps 3D / Look Around</button>
        </div>
      </div>`
    : ''

  const routeBlock = mapState.route
    ? `<div class="cardBlock" style="margin-top:10px">
        <div class="splitline">
          <strong>Route to ${escapeHtml(mapState.route.destName)}</strong>
          <span class="pill">${escapeHtml(formatDuration(mapState.route.durationS))} • ${escapeHtml(formatDistance(mapState.route.distanceM))}</span>
        </div>
        <div class="pair" style="margin:8px 0">
          ${routeModeBtns}
          <button type="button" class="chipBtn active" data-do="mapSpeakRoute">Speak Directions</button>
          <button type="button" class="chipBtn subtle" data-do="mapClearRoute">Clear</button>
        </div>
        <ol class="muted" style="margin:6px 0 0;padding-left:18px;font-size:12.5px;display:flex;flex-direction:column;gap:4px">
          ${mapState.route.steps.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}
        </ol>
      </div>`
    : ''

  const poiCards = (mapState.pois || [])
    .slice(0, 8)
    .map((p, idx) => {
      const dist = haversineMeters(origin.lat, origin.lng, p.lat, p.lng)
      return `<div class="choreRow">
        <div style="min-width:0;flex:1">
          <strong>${escapeHtml(p.name)}</strong>
          <small class="muted" style="display:block">${escapeHtml(p.kind)} • ${escapeHtml(formatDistance(dist))}${p.address ? ' • ' + escapeHtml(p.address) : ''}</small>
        </div>
        <div class="pair">
          <button type="button" class="chipBtn active" data-do="mapNavPoi" data-val="${idx}">Navigate</button>
          <button type="button" class="chipBtn subtle" data-do="mapStreetPoi" data-val="${idx}">Street</button>
          <button type="button" class="chipBtn subtle" data-do="mapMeetPoi" data-val="${idx}">Meet</button>
        </div>
      </div>`
    })
    .join('')

  const peopleList = (mapState.beacons || []).length
    ? mapState.beacons
        .map((b) => {
          const d = haversineMeters(origin.lat, origin.lng, b.lat, b.lng)
          return `<div class="choreRow">
            <div><strong>${escapeHtml(b.name)}</strong><small class="muted" style="display:block">${escapeHtml(b.note || 'Live beacon')} • ${escapeHtml(formatDistance(d))} away</small></div>
            <button type="button" class="chipBtn active" data-do="mapFlyCoords" data-val="${b.lat},${b.lng},${escapeHtml(b.name)}">Locate</button>
          </div>`
        })
        .join('')
    : '<p class="muted" style="margin:6px 0">No flatmates sharing a live pin right now. Turn on your live beacon or create a Meetup Link below.</p>'

  const meetupList = (mapState.meetups || []).length
    ? mapState.meetups
        .map(
          (m) => `<div class="choreRow">
            <div style="min-width:0;flex:1">
              <strong>${escapeHtml(m.title)}</strong>
              <small class="muted" style="display:block">${escapeHtml(m.when || 'Now')} • ${escapeHtml(m.address || `${m.lat.toFixed(4)}, ${m.lng.toFixed(4)}`)} • ${(m.guestPins?.length || 0)} checked in</small>
            </div>
            <div class="pair">
              <button type="button" class="chipBtn active" data-do="mapNavCoords" data-val="${m.lat},${m.lng},${escapeHtml(m.title)}">Go</button>
              <button type="button" class="chipBtn subtle" data-do="mapShareMeetup" data-val="${escapeHtml(m.shareUrl || '')}">Share Link</button>
            </div>
          </div>`,
        )
        .join('')
    : ''

  return `
    <div class="mapToolbar">
      <div class="pair" style="flex-wrap:wrap">${styleButtons}</div>
      <div class="pair" style="margin-top:6px">
        <button type="button" class="chipBtn subtle" data-do="mapOrbit">3D Earth Orbit</button>
        <button type="button" class="chipBtn subtle" data-do="mapHome">Fly to Flat</button>
        <button type="button" class="chipBtn active" data-do="mapStreetNow">Street View Here</button>
        <button type="button" class="chipBtn subtle" data-do="mapLocateMe">My GPS</button>
      </div>
    </div>

    <div id="spatialMapCanvas" class="spatialMapCanvas" aria-label="Interactive 3D Globe and Satellite Map"></div>
    <small class="muted" style="display:block;margin:6px 0 10px">${escapeHtml(mapState.statusText)} • Selected: <strong>${escapeHtml(sel.name || sel.label)}</strong> (${escapeHtml(formatDistance(selDist))})</small>

    <form id="mapSearchForm" style="margin-bottom:10px">
      <div class="finder" style="padding:4px 6px 4px 14px">
        <input name="q" value="${escapeHtml(mapState.searchQuery)}" placeholder="Search street, shop, Metro station, postcode or meetup spot…" />
        <button type="submit" class="chipBtn active">Search</button>
      </div>
    </form>

    <div class="cardBlock" style="margin-bottom:10px">
      <div class="splitline">
        <div>
          <strong>Live Location Beacon & People Finder</strong>
          <small class="muted" style="display:block">${mapState.sharing ? `Live sharing ON • ${minsLeft}m remaining` : 'Private by default — share only when you choose to meet up'}</small>
        </div>
        ${
          mapState.sharing
            ? '<button type="button" class="dangerBtn" data-do="mapStopShare">Stop Sharing</button>'
            : '<button type="button" class="primary" data-do="mapStartShare">Share Live Pin</button>'
        }
      </div>
      <div class="pair" style="margin-top:8px">
        <button type="button" class="chipBtn${mapState.shareDuration === 15 ? ' active' : ' subtle'}" data-do="mapShareDur" data-val="15">15 min</button>
        <button type="button" class="chipBtn${mapState.shareDuration === 60 ? ' active' : ' subtle'}" data-do="mapShareDur" data-val="60">1 hour</button>
        <button type="button" class="chipBtn${mapState.shareDuration === 480 ? ' active' : ' subtle'}" data-do="mapShareDur" data-val="480">8 hours</button>
        <button type="button" class="chipBtn subtle" data-do="mapPostPinChat">Post Pin to Flat Chat</button>
      </div>
      <div style="margin-top:8px">${peopleList}</div>
    </div>

    <div class="cardBlock" style="margin-bottom:10px">
      <strong>Create Live Meetup Point (Shareable Tracker Link)</strong>
      <small class="muted" style="display:block;margin-bottom:8px">Drop a pin on the map above or use the selected spot (${escapeHtml(sel.name || sel.label)}). Friends can open the link to see where you are and share theirs to meet.</small>
      <form id="meetupForm" style="display:flex;flex-direction:column;gap:8px">
        <input name="title" value="Meet at ${escapeHtml(sel.name || sel.label)}" required maxlength="80" placeholder="Meetup place title" />
        <div class="pair">
          <input name="when" value="In 15 mins" maxlength="60" placeholder="When? e.g. 18:30" style="flex:1" />
          <input name="note" value="Meet ${escapeHtml(meName || 'me')} here" maxlength="140" placeholder="Short note" style="flex:1" />
        </div>
        <button type="submit" class="primary wide">Create Meetup Pin & Shareable Link</button>
      </form>
      ${meetupList ? `<div style="margin-top:10px">${meetupList}</div>` : ''}
    </div>

    ${streetViewBlock}
    ${routeBlock}

    <div class="cardBlock" style="margin-top:10px">
      <strong>Transport & Nearby Facilities (OpenStreetMap)</strong>
      <div class="pair" style="flex-wrap:wrap;margin:8px 0">${catButtons}</div>
      <div style="display:flex;flex-direction:column;gap:8px">${poiCards}</div>
    </div>
  `
}

export async function shareMeetupUrl(url, title) {
  const full = url.startsWith('http') ? url : (location.origin !== 'null' ? location.origin : '') + url
  return shareText(`Flatloop Live Meetup — ${title || 'Meet here'}: ${full}`)
}
