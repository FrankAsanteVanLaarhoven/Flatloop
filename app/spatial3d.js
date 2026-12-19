import {
  WebGLRenderer,
  Scene,
  PerspectiveCamera,
  AmbientLight,
  DirectionalLight,
  PointLight,
  TorusGeometry,
  TorusKnotGeometry,
  IcosahedronGeometry,
  OctahedronGeometry,
  SphereGeometry,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  Mesh,
  Group,
  Color,
  MathUtils,
} from 'three'

let bgRenderer = null
let bgScene = null
let bgCamera = null
let bgRaf = 0
let bgRoot = null
let bgNodes = []
let primaryMat = null
let accentMat = null
let crystalMat = null
let rimLight = null
let fillLight = null
let keyLight = null
let targetX = 0
let targetY = 0
let currentX = 0
let currentY = 0
let transitionImpulse = 0
let reducedMotion = false

let voiceOrbDestroy = null

function safeHex(hex, fallback = '#4f46e5') {
  return /^#[0-9a-fA-F]{6}$/.test(String(hex || '')) ? hex : fallback
}

function getWebGL2Context(canvas) {
  try {
    return (
      canvas.getContext('webgl2', {
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      }) || null
    )
  } catch {
    return null
  }
}

export function syncSpatialTheme(mode, accentHex) {
  if (!bgScene || !primaryMat || !accentMat || !crystalMat) return
  const dark =
    mode === 'dark' ||
    (mode === 'system' && window.matchMedia?.('(prefers-color-scheme: dark)').matches)
  const accent = new Color(safeHex(accentHex, dark ? '#818cf8' : '#4f46e5'))
  const companion = accent.clone().offsetHSL(0.06, 0.05, dark ? 0.12 : 0.06)

  primaryMat.color.set(dark ? '#e0e7ff' : '#ffffff')
  primaryMat.emissive.copy(accent).multiplyScalar(dark ? 0.22 : 0.08)
  primaryMat.opacity = dark ? 0.92 : 0.86

  accentMat.color.copy(accent)
  accentMat.emissive.copy(accent).multiplyScalar(dark ? 0.42 : 0.18)
  accentMat.opacity = dark ? 0.88 : 0.78

  crystalMat.color.copy(companion)
  crystalMat.emissive.copy(accent).multiplyScalar(dark ? 0.24 : 0.07)
  crystalMat.opacity = dark ? 0.52 : 0.36

  if (rimLight) {
    rimLight.color.copy(accent)
    rimLight.intensity = dark ? 4.2 : 2.6
  }
  if (fillLight) {
    fillLight.color.copy(companion)
    fillLight.intensity = dark ? 3.2 : 2.2
  }
  if (keyLight) {
    keyLight.intensity = dark ? 2.4 : 2.9
  }
  if (bgRenderer && bgScene && bgCamera && reducedMotion) {
    bgRenderer.render(bgScene, bgCamera)
  }
}

export function pulseSpatialTransition(strength = 1) {
  if (reducedMotion) return
  transitionImpulse = Math.min(1.6, transitionImpulse + strength)
}

export function initSpatialScene(getThemeState) {
  const canvas = document.getElementById('spatial3dCanvas')
  if (!canvas || bgRenderer) return
  reducedMotion = !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

  const gl = getWebGL2Context(canvas)
  if (!gl) return
  try {
    bgRenderer = new WebGLRenderer({
      canvas,
      context: gl,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    })
  } catch {
    bgRenderer = null
    return
  }

  bgRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
  bgRenderer.setSize(window.innerWidth, window.innerHeight, false)

  bgScene = new Scene()
  bgCamera = new PerspectiveCamera(42, window.innerWidth / Math.max(1, window.innerHeight), 0.1, 100)
  bgCamera.position.set(0, 0, 12.5)

  const amb = new AmbientLight('#c7d2fe', 1.15)
  bgScene.add(amb)

  keyLight = new DirectionalLight('#ffffff', 2.6)
  keyLight.position.set(6, 9, 10)
  bgScene.add(keyLight)

  rimLight = new PointLight('#6366f1', 3.8, 36)
  rimLight.position.set(-7, 4, 6)
  bgScene.add(rimLight)

  fillLight = new PointLight('#38bdf8', 2.8, 34)
  fillLight.position.set(7, -5, 5)
  bgScene.add(fillLight)

  primaryMat = new MeshPhysicalMaterial({
    color: '#ffffff',
    emissive: '#4f46e5',
    emissiveIntensity: 0.18,
    metalness: 0.18,
    roughness: 0.16,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
    transparent: true,
    opacity: 0.88,
  })

  accentMat = new MeshPhysicalMaterial({
    color: '#6366f1',
    emissive: '#4338ca',
    emissiveIntensity: 0.32,
    metalness: 0.25,
    roughness: 0.14,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
    transparent: true,
    opacity: 0.84,
  })

  crystalMat = new MeshStandardMaterial({
    color: '#818cf8',
    emissive: '#4f46e5',
    emissiveIntensity: 0.22,
    metalness: 0.32,
    roughness: 0.22,
    transparent: true,
    opacity: 0.44,
  })

  bgRoot = new Group()
  bgScene.add(bgRoot)

  // Signature 3D Interlocking Flatloop Centerpiece (subtle depth behind translucent glass panes)
  const emblem = new Group()
  const loopA = new Mesh(new TorusGeometry(1.75, 0.42, 28, 72), primaryMat)
  loopA.position.set(-0.92, -0.25, 0)
  loopA.rotation.set(0.32, 0.42, -0.35)

  const loopB = new Mesh(new TorusGeometry(1.75, 0.42, 28, 72), accentMat)
  loopB.position.set(0.92, 0.28, -0.15)
  loopB.rotation.set(-0.28, -0.46, 0.35)

  emblem.add(loopA, loopB)
  emblem.position.set(3.2, 1.5, -2.8)
  emblem.scale.setScalar(0.95)
  bgRoot.add(emblem)

  // Floating 3D architectural glass crystals & spheres at screen corners for depth across every page
  const specs = [
    { geo: new IcosahedronGeometry(0.95, 0), pos: [-5.4, 3.2, -3.5], speed: 0.35 },
    { geo: new OctahedronGeometry(0.85, 0), pos: [-4.8, -3.1, -2.6], speed: -0.42 },
    { geo: new SphereGeometry(0.62, 28, 28), pos: [5.5, -2.9, -2.2], speed: 0.28 },
    { geo: new TorusGeometry(0.82, 0.22, 18, 48), pos: [0.4, -3.9, -4.2], speed: 0.38 },
    { geo: new IcosahedronGeometry(0.55, 1), pos: [5.8, 3.6, -4.6], speed: -0.32 },
    { geo: new OctahedronGeometry(0.62, 0), pos: [-1.4, 4.1, -4.8], speed: 0.26 },
  ]
  bgNodes = specs.map((s, idx) => {
    const m = new Mesh(s.geo, idx % 2 === 0 ? crystalMat : accentMat)
    m.position.set(...s.pos)
    m.userData = { baseY: s.pos[1], speed: s.speed, phase: idx * 1.15 }
    bgRoot.add(m)
    return m
  })

  const st = getThemeState?.() || { mode: 'system', accent: '#4f46e5' }
  syncSpatialTheme(st.mode, st.accent)

  const onResize = () => {
    if (!bgRenderer || !bgCamera) return
    const w = window.innerWidth
    const h = Math.max(1, window.innerHeight)
    bgCamera.aspect = w / h
    bgCamera.updateProjectionMatrix()
    bgRenderer.setSize(w, h, false)
    if (reducedMotion) bgRenderer.render(bgScene, bgCamera)
  }
  window.addEventListener('resize', onResize, { passive: true })

  window.addEventListener(
    'pointermove',
    (ev) => {
      targetX = (ev.clientX / Math.max(1, window.innerWidth) - 0.5) * 1.4
      targetY = (ev.clientY / Math.max(1, window.innerHeight) - 0.5) * 1.0
    },
    { passive: true },
  )

  window.addEventListener(
    'deviceorientation',
    (ev) => {
      if (typeof ev.gamma === 'number' && typeof ev.beta === 'number') {
        targetX = MathUtils.clamp(ev.gamma / 32, -1, 1) * 0.9
        targetY = MathUtils.clamp((ev.beta - 45) / 40, -1, 1) * 0.7
      }
    },
    { passive: true },
  )

  let t = 0
  const tick = () => {
    bgRaf = requestAnimationFrame(tick)
    if (document.hidden || !bgRenderer) return
    transitionImpulse *= 0.92
    if (transitionImpulse < 0.005) transitionImpulse = 0
    t += 0.008 + transitionImpulse * 0.032
    currentX += (targetX - currentX) * 0.05
    currentY += (targetY - currentY) * 0.05

    emblem.rotation.y = t * 0.55 + currentX * 0.45
    emblem.rotation.x = Math.sin(t * 0.6) * 0.22 + currentY * 0.35
    emblem.position.y = 1.5 + Math.sin(t * 0.9) * 0.24
    emblem.scale.setScalar(0.95 + transitionImpulse * 0.09)
    if (rimLight) rimLight.intensity = (primaryMat.opacity > 0.89 ? 4.2 : 2.6) + transitionImpulse * 3.5

    for (const node of bgNodes) {
      const { baseY, speed, phase } = node.userData
      node.rotation.x += (0.004 + transitionImpulse * 0.02) * speed
      node.rotation.y += (0.006 + transitionImpulse * 0.025) * speed
      node.position.y = baseY + Math.sin(t * 1.1 + phase) * 0.28
    }

    bgCamera.position.x = currentX * 0.75
    bgCamera.position.y = -currentY * 0.55
    bgCamera.lookAt(0, 0, -2)
    bgRenderer.render(bgScene, bgCamera)
  }

  if (reducedMotion) {
    bgRenderer.render(bgScene, bgCamera)
  } else {
    tick()
  }
}

export function unmountVoiceOrb3D() {
  try {
    voiceOrbDestroy?.()
  } catch {}
  voiceOrbDestroy = null
}

export function mountVoiceOrb3D(container, getVoiceStatus, getAccentHex) {
  unmountVoiceOrb3D()
  if (!container) return
  const orbCanvas = document.createElement('canvas')
  const gl = getWebGL2Context(orbCanvas)
  if (!gl) return
  let renderer
  try {
    renderer = new WebGLRenderer({
      canvas: orbCanvas,
      context: gl,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    })
  } catch {
    return
  }
  const size = 148
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
  renderer.setSize(size, size)
  renderer.domElement.className = 'voiceOrbCanvas'
  renderer.domElement.setAttribute('aria-hidden', 'true')
  container.prepend(renderer.domElement)

  const scene = new Scene()
  const cam = new PerspectiveCamera(40, 1, 0.1, 40)
  cam.position.z = 5.4

  const accent = new Color(safeHex(getAccentHex?.(), '#6366f1'))
  scene.add(new AmbientLight('#e0e7ff', 1.2))
  const l1 = new PointLight(accent, 5.0, 20)
  l1.position.set(3, 3, 4)
  scene.add(l1)
  const l2 = new PointLight('#38bdf8', 3.4, 20)
  l2.position.set(-3, -2, 3)
  scene.add(l2)

  const coreMat = new MeshPhysicalMaterial({
    color: '#ffffff',
    emissive: accent,
    emissiveIntensity: 0.45,
    metalness: 0.28,
    roughness: 0.12,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05,
  })
  const cageMat = new MeshStandardMaterial({
    color: '#93c5fd',
    emissive: accent,
    emissiveIntensity: 0.35,
    wireframe: true,
    transparent: true,
    opacity: 0.42,
  })

  const core = new Mesh(new TorusKnotGeometry(0.95, 0.31, 96, 20, 2, 3), coreMat)
  const cage = new Mesh(new IcosahedronGeometry(1.62, 1), cageMat)
  scene.add(core, cage)

  let raf = 0
  let dead = false
  let t = 0
  const loop = () => {
    if (dead) return
    raf = requestAnimationFrame(loop)
    if (document.hidden) return
    const st = getVoiceStatus?.() || 'idle'
    const speed = st === 'speaking' ? 0.045 : st === 'listening' || st === 'thinking' ? 0.032 : 0.011
    t += speed
    core.rotation.x = t * 0.9
    core.rotation.y = t * 1.25
    cage.rotation.y = -t * 0.55
    cage.rotation.z = t * 0.35
    const pulse = st === 'speaking' ? 1 + Math.sin(t * 4.5) * 0.11 : st === 'listening' ? 1 + Math.sin(t * 3) * 0.07 : 1
    core.scale.setScalar(pulse)
    renderer.render(scene, cam)
  }
  if (reducedMotion) renderer.render(scene, cam)
  else loop()

  voiceOrbDestroy = () => {
    dead = true
    if (raf) cancelAnimationFrame(raf)
    core.geometry.dispose()
    cage.geometry.dispose()
    coreMat.dispose()
    cageMat.dispose()
    renderer.dispose()
    renderer.domElement.remove()
  }
}

export function initSpatialTilt() {
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
  if (window.matchMedia?.('(pointer: coarse)').matches) return

  const selector = '.metricCard, .hero, .row, .triageBtn, .welcomeBox'
  let activeEl = null

  document.addEventListener(
    'pointermove',
    (ev) => {
      const el = ev.target?.closest?.(selector)
      if (activeEl && activeEl !== el) {
        activeEl.style.removeProperty('--rx')
        activeEl.style.removeProperty('--ry')
        activeEl.style.removeProperty('--mx')
        activeEl.style.removeProperty('--my')
        activeEl = null
      }
      if (!el) return
      activeEl = el
      const rect = el.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      const px = (ev.clientX - rect.left) / rect.width
      const py = (ev.clientY - rect.top) / rect.height
      const rx = ((0.5 - py) * 7.5).toFixed(2)
      const ry = ((px - 0.5) * 7.5).toFixed(2)
      el.style.setProperty('--rx', `${rx}deg`)
      el.style.setProperty('--ry', `${ry}deg`)
      el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`)
      el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`)
    },
    { passive: true },
  )

  document.addEventListener(
    'pointerleave',
    () => {
      if (!activeEl) return
      activeEl.style.removeProperty('--rx')
      activeEl.style.removeProperty('--ry')
      activeEl.style.removeProperty('--mx')
      activeEl.style.removeProperty('--my')
      activeEl = null
    },
    true,
  )
}
