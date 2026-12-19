import { icon } from './art.js'
import { escapeHtml } from './platform.js'
import { hash } from '../shared/core.mjs'

let scanStream = null
let tesseractLoader = null

function loadTesseract() {
  if (window.Tesseract) return Promise.resolve(window.Tesseract)
  if (tesseractLoader) return tesseractLoader
  tesseractLoader = new Promise((resolve, reject) => {
    const s = document.createElement('script')
    s.src = 'https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js'
    s.async = true
    s.onload = () => (window.Tesseract ? resolve(window.Tesseract) : reject(new Error('OCR unavailable')))
    s.onerror = () => reject(new Error('Offline OCR library unavailable'))
    document.head.appendChild(s)
  })
  return tesseractLoader
}

export function parseScannedInvoiceText(text) {
  const clean = String(text || '').replace(/\s+/g, ' ').trim()
  if (!clean) return {}
  const providers = [
    ['Octopus Energy', /octopus/i],
    ['British Gas', /british\s*gas/i],
    ['EDF Energy', /\bedf\b/i],
    ['OVO Energy', /\bovo\b/i],
    ['Northumbrian Water', /northumbrian\s*water/i],
    ['Thames Water', /thames\s*water/i],
    ['United Utilities', /united\s*utilities/i],
    ['Severn Trent Water', /severn\s*trent/i],
    ['Virgin Media', /virgin\s*media/i],
    ['Hyperoptic Broadband', /hyperoptic/i],
    ['BT Broadband', /\bbt\b.*broadband|british\s*telecom/i],
    ['Council Tax Statement', /council\s*tax/i],
    ['StudentFM', /studentfm|student\s*facility/i],
  ]
  const foundProvider = providers.find(([, rx]) => rx.test(clean))?.[0] || ''
  const totalMatch =
    clean.match(/(?:total\s*(?:due|payable|amount)?|amount\s*due|balance\s*due)\s*[:£$]?\s*£?\s*(\d{1,4}(?:,\d{3})*(?:\.\d{2})?)/i) ||
    clean.match(/£\s*(\d{1,4}(?:,\d{3})*\.\d{2})/) ||
    clean.match(/\b(\d{1,4}\.\d{2})\b/)
  const amount = totalMatch ? totalMatch[1].replace(/,/g, '') : ''
  const refMatch = clean.match(/(?:account|invoice|ref(?:erence)?)\s*(?:no\.?|number|#|:)?\s*([A-Z0-9-]{4,20})/i)
  const dateMatch = clean.match(/(\d{1,2})[\/-](\d{1,2})[\/-](20\d{2})/)
  let dueIso = ''
  if (dateMatch) {
    const [, dd, mm, yyyy] = dateMatch
    dueIso = `${yyyy}-${mm.padStart(2, '0')}-${dd.padStart(2, '0')}T12:00`
  }
  const category = /water|sewer/i.test(clean)
    ? 'Water'
    : /broadband|fibre|virgin|hyperoptic|internet/i.test(clean)
      ? 'Internet'
      : /gas|electric|energy|octopus|edf|ovo/i.test(clean)
        ? 'Energy'
        : /council/i.test(clean)
          ? 'Council Tax'
          : 'Bill'
  return {
    title: foundProvider ? `${foundProvider} Invoice` : '',
    amount,
    dueIso,
    ref: refMatch ? refMatch[1] : '',
    category,
    preview: clean.slice(0, 220),
  }
}

export async function runOnDeviceOcr(imageSource, onProgress) {
  try {
    onProgress?.('Loading on-device OCR engine…')
    const T = await loadTesseract()
    const res = await T.recognize(imageSource, 'eng', {
      logger: (m) => {
        if (m?.status === 'recognizing text' && typeof m.progress === 'number') {
          onProgress?.(`Reading document on device (${Math.round(m.progress * 100)}%)…`)
        }
      },
    })
    return {
      ok: true,
      text: res?.data?.text || '',
      parsed: parseScannedInvoiceText(res?.data?.text || ''),
    }
  } catch {
    return { ok: false, text: '', parsed: {} }
  }
}

export function stopCameraScanner() {
  try {
    scanStream?.getTracks().forEach((t) => t.stop())
  } catch {}
  scanStream = null
}

export async function startCameraScanner(videoEl) {
  stopCameraScanner()
  if (!navigator.mediaDevices?.getUserMedia) return false
  const withTimeout = (p, ms = 3500) =>
    Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms))])
  try {
    scanStream = await withTimeout(
      navigator.mediaDevices.getUserMedia({
        audio: false,
        video: { facingMode: 'environment', width: { ideal: 1920 }, height: { ideal: 1080 } },
      }),
    )
  } catch {
    try {
      scanStream = await withTimeout(navigator.mediaDevices.getUserMedia({ audio: false, video: true }), 2000)
    } catch {
      return false
    }
  }
  if (videoEl) {
    videoEl.srcObject = scanStream
    await videoEl.play().catch(() => {})
  }
  return true
}

export function captureScannerFrame(videoEl, enhanceContrast = true) {
  if (!videoEl || !videoEl.videoWidth) return null
  const c = document.createElement('canvas')
  const w = Math.min(1600, videoEl.videoWidth)
  const h = Math.round((w / videoEl.videoWidth) * videoEl.videoHeight)
  c.width = w
  c.height = h
  const ctx = c.getContext('2d')
  if (enhanceContrast) ctx.filter = 'contrast(1.22) brightness(1.04) saturate(0.85)'
  ctx.drawImage(videoEl, 0, 0, w, h)
  const dataUrl = c.toDataURL('image/jpeg', 0.88)
  const bytes = Uint8Array.from(atob(dataUrl.split(',')[1]), (ch) => ch.charCodeAt(0))
  return {
    dataUrl,
    sha256: hash(bytes),
    fileName: `Flatloop-Scan-${new Date().toISOString().slice(0, 10)}.jpg`,
  }
}

export function renderLiveDocScanner(target = 'bill', statusMsg = 'Point rear camera at invoice or document', enhanced = true) {
  return (
    `<div class="scannerWrap">` +
    `<div class="scannerViewfinder">` +
    `<video id="docScannerVideo" class="scannerVideo" autoplay playsinline muted></video>` +
    `<div class="scannerReticle" aria-hidden="true"><span></span><span></span><span></span><span></span></div>` +
    `<div class="scannerStatus" id="docScannerStatus">${escapeHtml(statusMsg)}</div>` +
    `</div>` +
    `<div class="pair">` +
    `<button type="button" class="primary" data-do="captureDocScan" data-val="${escapeHtml(target)}">${icon('Camera', 16)} Capture &amp; Read On-Device</button>` +
    `<button type="button" class="soft" data-do="${target === 'doc' ? 'pickDocUpload' : 'pickBillScan'}">${icon('Upload', 16)} Choose Photo / PDF</button>` +
    `</div>` +
    `<label class="checkRow"><input type="checkbox" id="scanEnhanceToggle" ${enhanced ? 'checked' : ''} /> <span>Auto-enhance document contrast for crisp OCR reading</span></label>` +
    `<p class="hubSub">All scanning and OCR text extraction run privately on this device. Every capture is sealed with a SHA-256 digest.</p>` +
    `</div>`
  )
}
