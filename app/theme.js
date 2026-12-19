// Dynamic Light/Dark/System + M3 Expressive Color Picker Theme Engine.
// Follows Modern Web Guidance: updates <meta name="color-scheme">, persists in localStorage,
// computes WCAG-safe tonal accent tokens for both light and dark modes with zero green default.

export const themePresets = [
  { id: 'indigo', name: 'Electric Indigo', hex: '#4f46e5' },
  { id: 'cobalt', name: 'Arc Cobalt', hex: '#2563eb' },
  { id: 'violet', name: 'Ultraviolet', hex: '#7c3aed' },
  { id: 'cyan', name: 'Titanium Cyan', hex: '#0284c7' },
  { id: 'crimson', name: 'Crimson Pulse', hex: '#e11d48' },
  { id: 'amber', name: 'Solar Amber', hex: '#d97706' },
  { id: 'slate', name: 'Graphite', hex: '#334155' },
]

const STORAGE_MODE = 'fl.color-scheme'
const STORAGE_ACCENT = 'fl.accent'
const STORAGE_FONT_SIZE = 'fl.font-size'
const STORAGE_BOLD = 'fl.bold-text'
const DEFAULT_ACCENT = '#4f46e5'

export const fontScaleOptions = [
  { id: 'sm', label: 'Compact', px: 13 },
  { id: 'md', label: 'Default', px: 14 },
  { id: 'lg', label: 'Large', px: 16 },
  { id: 'xl', label: 'Extra Large', px: 18 },
]

function hexToRgb(hex) {
  const clean = String(hex || DEFAULT_ACCENT).replace('#', '').trim()
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean
  if (!/^[0-9a-fA-F]{6}$/.test(full)) return { r: 79, g: 70, b: 229 }
  const n = parseInt(full, 16)
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 }
}

function rgbToHex(r, g, b) {
  return (
    '#' +
    [r, g, b]
      .map((v) =>
        Math.max(0, Math.min(255, Math.round(v)))
          .toString(16)
          .padStart(2, '0'),
      )
      .join('')
  )
}

function rgbToHsl(r, g, b) {
  r /= 255
  g /= 255
  b /= 255
  const max = Math.max(r, g, b),
    min = Math.min(r, g, b)
  let h = 0,
    s = 0
  const l = (max + min) / 2
  if (max !== min) {
    const d = max - min
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
    switch (max) {
      case r:
        h = (g - b) / d + (g < b ? 6 : 0)
        break
      case g:
        h = (b - r) / d + 2
        break
      case b:
        h = (r - g) / d + 4
        break
    }
    h /= 6
  }
  return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) }
}

function hslToHex(h, s, l) {
  h = ((h % 360) + 360) % 360
  s = Math.max(0, Math.min(100, s)) / 100
  l = Math.max(0, Math.min(100, l)) / 100
  const c = (1 - Math.abs(2 * l - 1)) * s
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1))
  const m = l - c / 2
  let r = 0,
    g = 0,
    b = 0
  if (h < 60) [r, g, b] = [c, x, 0]
  else if (h < 120) [r, g, b] = [x, c, 0]
  else if (h < 180) [r, g, b] = [0, c, x]
  else if (h < 240) [r, g, b] = [0, x, c]
  else if (h < 300) [r, g, b] = [x, 0, c]
  else [r, g, b] = [c, 0, x]
  return rgbToHex((r + m) * 255, (g + m) * 255, (b + m) * 255)
}

function relLuminance({ r, g, b }) {
  const f = (v) => {
    v /= 255
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
  }
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b)
}

export function getThemeState() {
  let mode = 'system'
  let accent = DEFAULT_ACCENT
  let fontSize = 'md'
  let boldText = false
  try {
    const storedMode = localStorage.getItem(STORAGE_MODE)
    if (storedMode === 'light' || storedMode === 'dark') mode = storedMode
    const storedAccent = localStorage.getItem(STORAGE_ACCENT)
    if (storedAccent && /^#[0-9a-fA-F]{6}$/.test(storedAccent)) accent = storedAccent
    const storedSize = localStorage.getItem(STORAGE_FONT_SIZE)
    if (['sm', 'md', 'lg', 'xl'].includes(storedSize)) fontSize = storedSize
    boldText = localStorage.getItem(STORAGE_BOLD) === '1'
  } catch {}
  return { mode, accent, fontSize, boldText }
}

export function resolvedScheme(mode = getThemeState().mode) {
  if (mode === 'light' || mode === 'dark') return mode
  return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function applyTheme({ mode, accent, fontSize, boldText } = getThemeState()) {
  const prev = getThemeState()
  const m = mode === 'light' || mode === 'dark' ? mode : mode === 'system' ? 'system' : prev.mode
  const hex = /^#[0-9a-fA-F]{6}$/.test(String(accent || '')) ? accent : prev.accent || DEFAULT_ACCENT
  const fSize = ['sm', 'md', 'lg', 'xl'].includes(fontSize) ? fontSize : prev.fontSize || 'md'
  const isBold = boldText !== undefined ? !!boldText : prev.boldText
  try {
    if (m === 'system') localStorage.removeItem(STORAGE_MODE)
    else localStorage.setItem(STORAGE_MODE, m)
    localStorage.setItem(STORAGE_ACCENT, hex)
    localStorage.setItem(STORAGE_FONT_SIZE, fSize)
    localStorage.setItem(STORAGE_BOLD, isBold ? '1' : '0')
  } catch {}

  const metaScheme = document.querySelector('meta[name="color-scheme"]')
  if (metaScheme) metaScheme.content = m === 'system' ? 'light dark' : m

  const rgb = hexToRgb(hex)
  const { h, s, l } = rgbToHsl(rgb.r, rgb.g, rgb.b)

  // Compute WCAG-safe light and dark tonal palettes from the chosen seed color
  const lightAccent = hslToHex(h, Math.max(s, 36), Math.min(Math.max(l, 34), 48))
  const lightAccentHover = hslToHex(h, Math.max(s, 40), Math.min(Math.max(l - 8, 26), 40))
  const lightSoft = hslToHex(h, Math.min(Math.max(s, 28), 75), 94)
  const lightSoftHover = hslToHex(h, Math.min(Math.max(s, 32), 78), 89)
  const lightBubble = hslToHex(h, Math.min(Math.max(s, 30), 82), 92)
  const lightBorder = hslToHex(h, Math.min(Math.max(s, 22), 55), 81)

  const darkAccent = hslToHex(h, Math.min(Math.max(s, 52), 92), Math.max(Math.min(l + 18, 74), 66))
  const darkAccentHover = hslToHex(h, Math.min(Math.max(s, 55), 94), Math.max(Math.min(l + 24, 82), 73))
  const darkSoft = hslToHex(h, Math.min(Math.max(s, 26), 55), 18)
  const darkSoftHover = hslToHex(h, Math.min(Math.max(s, 30), 58), 23)
  const darkBubble = hslToHex(h, Math.min(Math.max(s, 30), 62), 24)
  const darkBorder = hslToHex(h, Math.min(Math.max(s, 25), 50), 32)

  const onLightAccent = relLuminance(hexToRgb(lightAccent)) > 0.34 ? '#0b0e17' : '#ffffff'
  const onDarkAccent = relLuminance(hexToRgb(darkAccent)) > 0.26 ? '#090d16' : '#ffffff'

  const r = document.documentElement.style
  r.setProperty('--seed', hex)
  r.setProperty('--seed-h', String(h))
  r.setProperty('--accent-light', lightAccent)
  r.setProperty('--accent-hover-light', lightAccentHover)
  r.setProperty('--accent-on-light', onLightAccent)
  r.setProperty('--accent-soft-light', lightSoft)
  r.setProperty('--accent-soft-hover-light', lightSoftHover)
  r.setProperty('--accent-bubble-light', lightBubble)
  r.setProperty('--accent-border-light', lightBorder)

  r.setProperty('--accent-dark', darkAccent)
  r.setProperty('--accent-hover-dark', darkAccentHover)
  r.setProperty('--accent-on-dark', onDarkAccent)
  r.setProperty('--accent-soft-dark', darkSoft)
  r.setProperty('--accent-soft-hover-dark', darkSoftHover)
  r.setProperty('--accent-bubble-dark', darkBubble)
  r.setProperty('--accent-border-dark', darkBorder)

  r.setProperty('--hud-ring-light', `hsla(${h}, ${Math.max(s, 55)}%, 52%, 0.28)`)
  r.setProperty('--hud-ring-dark', `hsla(${h}, ${Math.min(Math.max(s, 65), 95)}%, 68%, 0.36)`)

  const scaleObj = fontScaleOptions.find((x) => x.id === fSize) || fontScaleOptions[1]
  r.setProperty('--font-size-base', scaleObj.px + 'px')
  r.setProperty('--font-weight-base', isBold ? '680' : '520')
  document.documentElement.dataset.bold = isBold ? '1' : '0'

  const activeScheme = resolvedScheme(m)
  document.documentElement.dataset.theme = activeScheme
  const metaTheme = document.querySelector('meta[name="theme-color"]')
  if (metaTheme) metaTheme.content = activeScheme === 'dark' ? '#0b0f1a' : '#f6f7fb'

  const out = { mode: m, accent: hex, fontSize: fSize, boldText: isBold, resolved: activeScheme }
  try {
    window.dispatchEvent(new CustomEvent('fl:theme', { detail: out }))
  } catch {}
  return out
}

export function toggleLightDark() {
  const cur = getThemeState()
  const systemDark = matchMedia('(prefers-color-scheme: dark)').matches
  const rendered = resolvedScheme(cur.mode)
  const target = rendered === 'dark' ? 'light' : 'dark'
  // Follow Modern Web Guidance: revert to system when target matches system
  const nextMode = (target === 'dark') === systemDark ? 'system' : target
  return applyTheme({ mode: nextMode, accent: cur.accent })
}

export function initThemeListeners(onChange) {
  applyTheme()
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
    const state = applyTheme()
    onChange?.(state)
  })
  window.addEventListener('storage', (ev) => {
    if ([STORAGE_MODE, STORAGE_ACCENT, STORAGE_FONT_SIZE, STORAGE_BOLD].includes(ev.key)) {
      const state = applyTheme()
      onChange?.(state)
    }
  })
}
