// Flatloop Active Conversational Voice Engine (Dola / Iron Man HUD style)
// Open-source neural TTS priority:
//   1. On-device Kokoro-82M (Apache-2.0, onnx-community/Kokoro-82M-ONNX via kokoro-js WebGPU/WASM)
//   2. Self-hosted Open-Source TTS endpoint (/api/voice/speak -> Kokoro-FastAPI / Piper / Speaches)
//   3. Zero-latency natural device human voice fallback (en-GB neural/enhanced speechSynthesis)

import { fmt, hubDueList, dueList, classify } from '../shared/core.mjs'
import { moveInDocs } from '../shared/uk_housing.mjs'
import { themePresets } from './theme.js'

export const kokoroVoices = [
  { id: 'bf_emma', label: 'Emma • British Warm (Kokoro-82M)' },
  { id: 'bm_george', label: 'George • British Calm (Kokoro-82M)' },
  { id: 'bf_isabella', label: 'Isabella • British Crisp (Kokoro-82M)' },
  { id: 'bm_lewis', label: 'Lewis • British Clear (Kokoro-82M)' },
  { id: 'af_heart', label: 'Heart • Natural Expressive (Kokoro-82M)' },
  { id: 'af_sky', label: 'Sky • Natural Bright (Kokoro-82M)' },
]

export const voiceState = {
  status: 'standby', // standby | listening | thinking | speaking | loading
  engine: 'device', // kokoro | server | device
  kokoroReady: false,
  kokoroProgress: '',
  selectedVoice: 'bf_emma',
  handsFree: true,
  wakeWordEnabled: false,
  wakeWordStatus: '',
  muted: false,
  interim: '',
  history: [],
}

let kokoroInstance = null
let recognition = null
let wakeRecognition = null
let wakeCallback = null
let activeAudio = null
let onUpdateCb = null

export function setVoiceListener(cb) {
  onUpdateCb = cb
}

function notify() {
  onUpdateCb?.({ ...voiceState })
}

function nativeVoice() {
  return typeof window !== 'undefined' ? window.Capacitor?.Plugins?.FlatloopNative || null : null
}
let nativeListenersBound = false
function ensureNativeVoiceListeners() {
  if (nativeListenersBound) return
  const p = nativeVoice()
  if (!p?.addListener) return
  nativeListenersBound = true
  try {
    p.addListener('speechPartial', (ev) => {
      if (voiceState.status === 'listening' && ev?.text) {
        voiceState.interim = String(ev.text)
        notify()
      }
    })
    p.addListener('wakeWordDetected', (ev) => {
      playWakeChime()
      wakeCallback?.(String(ev?.inlineCommand || '').trim())
    })
  } catch {}
}

export function stopSpeaking() {
  try {
    nativeVoice()?.stopNativeVoice?.().catch?.(() => {})
  } catch {}
  if (activeAudio) {
    try {
      activeAudio.pause()
      activeAudio.currentTime = 0
    } catch {}
    activeAudio = null
  }
  if (typeof speechSynthesis !== 'undefined') {
    try {
      speechSynthesis.cancel()
    } catch {}
  }
  if (voiceState.status === 'speaking') {
    voiceState.status = 'standby'
    notify()
  }
}

export function stopListening() {
  try {
    nativeVoice()?.stopNativeSpeech?.().catch?.(() => {})
  } catch {}
  if (recognition) {
    try {
      recognition.onend = null
      recognition.stop()
    } catch {}
    recognition = null
  }
  if (voiceState.status === 'listening') {
    voiceState.status = 'standby'
    voiceState.interim = ''
    notify()
  }
}

export function stopVoiceAll() {
  stopListening()
  stopSpeaking()
}

export async function loadKokoroEngine() {
  if (kokoroInstance) {
    voiceState.kokoroReady = true
    voiceState.engine = 'kokoro'
    voiceState.kokoroProgress = 'Kokoro-82M ready (cached on device)'
    notify()
    return true
  }
  voiceState.status = 'loading'
  voiceState.kokoroProgress = 'Loading Kokoro-82M open-source neural runtime…'
  notify()
  try {
    const cdnUrl = 'https://cdn.jsdelivr.net/npm/kokoro-js@1.2.1/+esm'
    const mod = await import(/* @vite-ignore */ cdnUrl)
    const device = typeof navigator !== 'undefined' && navigator.gpu ? 'webgpu' : 'wasm'
    voiceState.kokoroProgress = `Downloading Kokoro-82M q8 weights (${device.toUpperCase()})…`
    notify()
    kokoroInstance = await mod.KokoroTTS.from_pretrained('onnx-community/Kokoro-82M-ONNX', {
      dtype: 'q8',
      device,
      progress_callback: (p) => {
        if (p && typeof p.progress === 'number') {
          voiceState.kokoroProgress = `Caching Kokoro-82M (${Math.round(p.progress)}%)`
          notify()
        }
      },
    })
    voiceState.kokoroReady = true
    voiceState.engine = 'kokoro'
    voiceState.status = 'standby'
    voiceState.kokoroProgress = `Kokoro-82M active on ${device.toUpperCase()} (local & private)`
    notify()
    return true
  } catch {
    voiceState.status = 'standby'
    voiceState.engine = 'device'
    voiceState.kokoroProgress =
      'Kokoro-82M unavailable in offline/air-gap mode — using instant device human voice.'
    notify()
    return false
  }
}

function pickBestDeviceVoice() {
  if (typeof speechSynthesis === 'undefined') return null
  const list = speechSynthesis.getVoices() || []
  if (!list.length) return null
  const score = (v) => {
    let s = 0
    const name = (v.name || '').toLowerCase()
    const lang = (v.lang || '').toLowerCase()
    if (lang === 'en-gb') s += 40
    else if (lang.startsWith('en')) s += 20
    if (/natural|neural|premium|enhanced|studio|online/.test(name)) s += 35
    if (/serena|martha|daniel|arthur|libby|sonia|ryan|google uk|samantha|ava/.test(name)) s += 25
    if (v.localService) s += 5
    return s
  }
  return [...list].sort((a, b) => score(b) - score(a))[0] || null
}

function float32ToWavBlob(samples, sampleRate = 24000) {
  const buf = new ArrayBuffer(44 + samples.length * 2)
  const view = new DataView(buf)
  const writeStr = (off, str) => {
    for (let i = 0; i < str.length; i++) view.setUint8(off + i, str.charCodeAt(i))
  }
  writeStr(0, 'RIFF')
  view.setUint32(4, 36 + samples.length * 2, true)
  writeStr(8, 'WAVE')
  writeStr(12, 'fmt ')
  view.setUint32(16, 16, true)
  view.setUint16(20, 1, true)
  view.setUint16(22, 1, true)
  view.setUint32(24, sampleRate, true)
  view.setUint32(28, sampleRate * 2, true)
  view.setUint16(32, 2, true)
  view.setUint16(34, 16, true)
  writeStr(36, 'data')
  view.setUint32(40, samples.length * 2, true)
  let offset = 44
  for (let i = 0; i < samples.length; i++, offset += 2) {
    const s = Math.max(-1, Math.min(1, samples[i]))
    view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7fff, true)
  }
  return new Blob([buf], { type: 'audio/wav' })
}

export async function speakText(text, ctx = {}) {
  if (!text || voiceState.muted) return
  stopSpeaking()
  voiceState.status = 'speaking'
  notify()

  try {
    // 1. On-device Kokoro-82M neural human TTS
    if (voiceState.engine === 'kokoro' && kokoroInstance) {
      const out = await kokoroInstance.generate(text, { voice: voiceState.selectedVoice })
      const blob =
        typeof out.toBlob === 'function'
          ? out.toBlob()
          : float32ToWavBlob(out.audio, out.sampling_rate || 24000)
      await playAudioBlob(blob)
      return
    }
    // 2. Self-hosted open-source TTS server (/api/voice/speak)
    if (ctx.server && ctx.token && ctx.config?.tts) {
      const res = await fetch(ctx.server + '/api/voice/speak', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + ctx.token,
        },
        body: JSON.stringify({ text, voice: voiceState.selectedVoice }),
      })
      if (res.ok) {
        const blob = await res.blob()
        await playAudioBlob(blob)
        return
      }
    }
    // 3. Native iOS AVSpeechSynthesizer (plays clearly even if iPhone ringer switch is muted)
    const nv = nativeVoice()
    if (nv?.speakNativeVoice) {
      await nv.speakNativeVoice({ text })
      voiceState.status = 'standby'
      notify()
      return
    }
    // 4. Instant browser human voice fallback
    await speakViaWebSpeech(text)
  } catch {
    voiceState.status = 'standby'
    notify()
  }
}

function playAudioBlob(blob) {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(blob)
    const audio = new Audio(url)
    activeAudio = audio
    const done = () => {
      URL.revokeObjectURL(url)
      if (activeAudio === audio) activeAudio = null
      voiceState.status = 'standby'
      notify()
      resolve()
    }
    audio.onended = done
    audio.onerror = done
    audio.play().catch(done)
  })
}

function speakViaWebSpeech(text) {
  return new Promise((resolve) => {
    if (typeof speechSynthesis === 'undefined' || typeof SpeechSynthesisUtterance === 'undefined') {
      voiceState.status = 'standby'
      notify()
      resolve()
      return
    }
    const u = new SpeechSynthesisUtterance(text)
    u.lang = 'en-GB'
    u.rate = 1.02
    u.pitch = 1.0
    const best = pickBestDeviceVoice()
    if (best) u.voice = best
    const done = () => {
      voiceState.status = 'standby'
      notify()
      resolve()
    }
    u.onend = done
    u.onerror = done
    speechSynthesis.speak(u)
  })
}

export function speechRecognitionAvailable() {
  return (
    typeof window !== 'undefined' &&
    !!(window.SpeechRecognition || window.webkitSpeechRecognition || nativeVoice()?.startNativeSpeech)
  )
}

export function playWakeChime() {
  try {
    const AC = window.AudioContext || window.webkitAudioContext
    if (!AC) return
    const ctx = new AC()
    const now = ctx.currentTime
    const freqs = [587.33, 880]
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(f, now + idx * 0.08)
      gain.gain.setValueAtTime(0.0001, now + idx * 0.08)
      gain.gain.exponentialRampToValueAtTime(0.08, now + idx * 0.08 + 0.02)
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.08 + 0.19)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(now + idx * 0.08)
      osc.stop(now + idx * 0.08 + 0.21)
    })
    setTimeout(() => ctx.close().catch(() => {}), 600)
  } catch {}
}

export function stopWakeWordListener() {
  voiceState.wakeWordEnabled = false
  voiceState.wakeWordStatus = ''
  try {
    nativeVoice()?.stopNativeWakeWord?.().catch?.(() => {})
  } catch {}
  if (wakeRecognition) {
    try {
      wakeRecognition.onend = null
      wakeRecognition.stop()
    } catch {}
    wakeRecognition = null
  }
  notify()
}

export function startWakeWordListener(onWake) {
  wakeCallback = onWake
  const nv = nativeVoice()
  if (nv?.startNativeWakeWord) {
    ensureNativeVoiceListeners()
    voiceState.wakeWordEnabled = true
    voiceState.wakeWordStatus = 'iPhone on-device listener active for "Hey Flatloop"…'
    notify()
    nv.startNativeWakeWord().catch((err) => {
      voiceState.wakeWordEnabled = false
      voiceState.wakeWordStatus = err?.message || 'Allow Speech & Microphone permissions in iPhone Settings.'
      notify()
    })
    return true
  }
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition
  if (!SR) {
    voiceState.wakeWordEnabled = false
    voiceState.wakeWordStatus = 'Browser speech recognition unavailable — use Siri "Hey Siri, talk to Flatloop" on iPhone.'
    notify()
    return false
  }
  if (wakeRecognition) {
    try {
      wakeRecognition.onend = null
      wakeRecognition.stop()
    } catch {}
    wakeRecognition = null
  }
  voiceState.wakeWordEnabled = true
  voiceState.wakeWordStatus = 'Listening for "Hey Flatloop"…'
  notify()

  const launch = () => {
    if (!voiceState.wakeWordEnabled || voiceState.status === 'listening') return
    try {
      const rec = new SR()
      rec.lang = 'en-GB'
      rec.continuous = true
      rec.interimResults = true
      wakeRecognition = rec
      rec.onresult = (ev) => {
        for (let i = ev.resultIndex; i < ev.results.length; i++) {
          const phrase = String(ev.results[i][0]?.transcript || '').trim()
          const match = phrase.match(/\b(?:hey\s+|ok\s+|okay\s+|wake\s+)?flat\s*loop\b[,\s]*(.*)$/i)
          if (match) {
            const inlineCmd = (match[1] || '').trim()
            try {
              rec.onend = null
              rec.stop()
            } catch {}
            wakeRecognition = null
            playWakeChime()
            wakeCallback?.(inlineCmd)
            return
          }
        }
      }
      rec.onerror = (ev) => {
        if (ev.error === 'not-allowed' || ev.error === 'service-not-allowed') {
          voiceState.wakeWordEnabled = false
          voiceState.wakeWordStatus = 'Microphone permission needed for wake word.'
          notify()
        }
      }
      rec.onend = () => {
        wakeRecognition = null
        if (voiceState.wakeWordEnabled && voiceState.status === 'standby') {
          setTimeout(launch, 450)
        }
      }
      rec.start()
    } catch {
      wakeRecognition = null
    }
  }
  launch()
  return true
}

export function startListening(onTranscript, onError) {
  stopSpeaking()
  stopListening()
  if (wakeRecognition) {
    try {
      wakeRecognition.onend = null
      wakeRecognition.stop()
    } catch {}
    wakeRecognition = null
  }
  const nv = nativeVoice()
  if (nv?.startNativeSpeech) {
    ensureNativeVoiceListeners()
    voiceState.status = 'listening'
    voiceState.interim = ''
    notify()
    nv.startNativeSpeech()
      .then((res) => {
        const heard = String(res?.transcript || voiceState.interim || '').trim()
        voiceState.interim = ''
        voiceState.status = 'standby'
        notify()
        if (heard) onTranscript(heard)
      })
      .catch((err) => {
        voiceState.interim = ''
        voiceState.status = 'standby'
        notify()
        onError?.(err?.message || 'Allow Speech Recognition & Microphone access in iPhone Settings.')
      })
    return true
  }
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition
  if (!SR) {
    onError?.('Live microphone recognition is unavailable in this browser. Type your command below.')
    return false
  }
  const rec = new SR()
  rec.lang = 'en-GB'
  rec.interimResults = true
  rec.maxAlternatives = 1
  recognition = rec
  voiceState.status = 'listening'
  voiceState.interim = ''
  notify()

  let finalText = ''
  rec.onresult = (ev) => {
    let interim = ''
    for (let i = ev.resultIndex; i < ev.results.length; i++) {
      const chunk = ev.results[i][0].transcript
      if (ev.results[i].isFinal) finalText += chunk
      else interim += chunk
    }
    voiceState.interim = (finalText + ' ' + interim).trim()
    notify()
  }
  rec.onerror = (ev) => {
    voiceState.status = 'standby'
    voiceState.interim = ''
    notify()
    if (ev.error !== 'no-speech' && ev.error !== 'aborted') {
      onError?.('Microphone error (' + ev.error + '). Check browser permissions or type below.')
    }
  }
  rec.onend = () => {
    const heard = (finalText || voiceState.interim).trim()
    recognition = null
    voiceState.interim = ''
    voiceState.status = 'standby'
    notify()
    if (heard) onTranscript(heard)
  }
  try {
    rec.start()
    return true
  } catch {
    voiceState.status = 'standby'
    notify()
    return false
  }
}

// Conversational Intent Engine — turns spoken student commands into real Flatloop actions
export async function processVoiceTurn(utterance, ctx) {
  const raw = String(utterance || '').trim()
  if (!raw) return null
  const text = raw.toLowerCase()
  const { flat, me, person, group, command, actions } = ctx

  voiceState.history.push({ role: 'user', text: raw, at: Date.now() })
  voiceState.status = 'thinking'
  notify()

  let reply = ''
  let cta = null

  // 1. Theme, Font Size & Bold Accessibility Controls
  if (/\b(dark mode|dark theme|lights off|night mode)\b/.test(text)) {
    actions.setThemeMode('dark')
    reply = 'Switched Flatloop to dark mode.'
  } else if (/\b(light mode|light theme|day mode)\b/.test(text)) {
    actions.setThemeMode('light')
    reply = 'Switched Flatloop to light mode.'
  } else if (/\b(bold text|bold font|make text bold|bold on|bold off|unbold)\b/.test(text)) {
    const turnOff = /\b(off|disable|normal|regular|unbold)\b/.test(text)
    actions.setBoldText(!turnOff)
    reply = turnOff ? 'Switched typography back to regular weight.' : 'Enabled bold text across Flatloop for readability.'
  } else if (/\b(font size|text size|bigger text|larger text|larger font|smaller text|smaller font|extra large|compact text|reset font)\b/.test(text)) {
    const size = /\b(extra large|xl|biggest|maximum)\b/.test(text)
      ? 'xl'
      : /\b(larger|bigger|increase|large)\b/.test(text)
        ? 'lg'
        : /\b(smaller|compact|decrease|small)\b/.test(text)
          ? 'sm'
          : 'md'
    actions.setFontSize(size)
    const names = { sm: 'Compact', md: 'Default', lg: 'Large', xl: 'Extra Large' }
    reply = `Updated text size to ${names[size]}.`
  } else if (/\b(theme|accent|colour|color)\b/.test(text)) {
    const preset = themePresets.find(
      (p) => text.includes(p.id) || text.includes(p.name.toLowerCase().split(' ')[0]),
    )
    if (preset) {
      actions.setThemeAccent(preset.hex)
      reply = `Updated your accent palette to ${preset.name}.`
    } else {
      cta = { label: 'Open Theme Studio', do: 'theme', val: '' }
      reply = 'Opening the theme and accessibility studio.'
    }
  }
  // 1b. Full To-Do CRUD via Voice
  else if (/\b(to[- ]?do|task|remind me to)\b/.test(text)) {
    const todos = flat.todos || []
    if (/\b(delete|remove)\b/.test(text)) {
      const targetName = raw.replace(/^.*?(?:delete|remove)\s+(?:my\s+)?(?:to[- ]?do|task)\s*/i, '').trim().toLowerCase()
      const hit = todos.find((t) => targetName && t.title.toLowerCase().includes(targetName)) || todos[0]
      if (hit) {
        await command({ op: 'todo', action: 'delete', todoId: hit.id })
        reply = `Deleted to-do "${hit.title}".`
      } else {
        reply = 'No matching to-do item found to delete.'
      }
      cta = { label: 'Open To do', do: 'tab', val: 'To do' }
    } else if (/\b(edit|rename|change|update)\b/.test(text) && /\bto\b/i.test(raw)) {
      const m = raw.match(/(?:edit|rename|change|update)\s+(?:to[- ]?do|task)\s+(.+?)\s+to\s+(.+)/i)
      const oldQ = m?.[1]?.trim().toLowerCase() || ''
      const newTitle = m?.[2]?.trim() || ''
      const hit = todos.find((t) => oldQ && t.title.toLowerCase().includes(oldQ)) || todos[0]
      if (hit && newTitle) {
        await command({ op: 'todo', action: 'update', todoId: hit.id, title: newTitle })
        reply = `Updated to-do "${hit.title}" to "${newTitle}".`
      } else {
        reply = 'Tell me which to-do to rename, for example: "Edit to-do council tax to submit exemption form".'
      }
      cta = { label: 'Open To do', do: 'tab', val: 'To do' }
    } else if (/\b(complete|done|finish|check off|tick)\b/.test(text)) {
      const targetName = raw.replace(/^.*?(?:complete|done|finish|check off|tick)\s+(?:my\s+)?(?:to[- ]?do|task)\s*/i, '').trim().toLowerCase()
      const hit = todos.find((t) => !t.done && (!targetName || t.title.toLowerCase().includes(targetName)))
      if (hit) {
        await command({ op: 'todo', action: 'toggle', todoId: hit.id, done: true })
        reply = `Marked to-do "${hit.title}" complete.`
      } else {
        reply = 'All of your personal to-do items are already complete.'
      }
      cta = { label: 'Open To do', do: 'tab', val: 'To do' }
    } else if (/\b(add|create|new|remind me to)\b/.test(text)) {
      const title = raw
        .replace(/^(?:please\s+)?(?:add|create|new|remind me to)\s*(?:a\s+)?(?:to[- ]?do|task)?[:\s]*/i, '')
        .trim()
        .slice(0, 120)
      if (title) {
        await command({
          op: 'todo',
          action: 'create',
          title,
          priority: /\burgent|asap|important\b/i.test(raw) ? 'urgent' : 'normal',
          due: /\btomorrow\b/i.test(raw) ? Date.now() + 86400000 : Date.now() + 3600000 * 6,
        })
        reply = `Added "${title}" to your To-do list.`
      } else {
        reply = 'What would you like me to add to your To-do list?'
      }
      cta = { label: 'Open To do', do: 'tab', val: 'To do' }
    } else {
      const openTodos = todos.filter((t) => !t.done)
      reply = openTodos.length
        ? `You have ${openTodos.length} active to-do item${openTodos.length === 1 ? '' : 's'}: ${openTodos.slice(0, 4).map((t) => t.title).join(', ')}.`
        : 'Your personal to-do list is empty. Say "Add to-do: upload council tax letter" to create one.'
      cta = { label: 'Open To do', do: 'tab', val: 'To do' }
    }
  }
  // 1c. Bill Scanner & /documents Vault
  else if (/\b(scan bill|scan invoice|all bills|bill totals|documents|upload document|submission)\b/.test(text)) {
    const bills = (flat.threads || []).filter((t) => t.kind === 'bill')
    const total = bills.reduce((a, b) => a + (b.total || 0), 0)
    reply =
      /\b(document|submission)\b/.test(text)
        ? `You have ${(flat.documents || []).length} document${(flat.documents || []).length === 1 ? '' : 's'} stored in your submission vault.`
        : `You have ${bills.length} active flat bill${bills.length === 1 ? '' : 's'} totalling ${fmt(total)}. Opening the Bill Scanner and Totals hub.`
    cta = { label: /\b(document|submission)\b/.test(text) ? 'Open /documents' : 'Open Bill Scanner', do: 'billScanner', val: /\b(document|submission)\b/.test(text) ? 'docs' : 'bills' }
  }
  // 2. Send a message directly to the flat/building group chat
  else if (/^(tell|message|send to|post to)\s+(the\s+)?(flat|group|house|chat)[:,\s]+(.+)/i.test(raw)) {
    const m = raw.match(/^(?:tell|message|send to|post to)\s+(?:the\s+)?(?:flat|group|house|chat)[:,\s]+(.+)/i)
    const msg = m?.[1]?.trim()
    const grp = group()
    if (msg && grp) {
      await command({ op: 'message', id: grp.id, text: msg })
      reply = `Sent to ${flat.name} group chat: "${msg}".`
      cta = { label: 'Open flat chat', do: 'open', val: grp.id }
    } else {
      reply = 'I could not find an active flat group chat.'
    }
  }
  // 3. Chores (Who's on what, add chore, complete chore, rebalance)
  else if (/\b(chore|chores|bins|clean|cleaning|hoover|vacuum|dishes|rota)\b/.test(text)) {
    const chores = flat.chores || []
    if (/\b(add|create|new|assign)\b/.test(text)) {
      const freq = /\bdaily\b/.test(text) ? 'daily' : /\bmonthly\b/.test(text) ? 'monthly' : 'weekly'
      const title =
        raw
          .replace(/^(add|create|new|assign)\s+(a\s+)?(daily|weekly|monthly)?\s*(chore)?\s*(to|for)?\s*/i, '')
          .trim()
          .slice(0, 68) || 'Shared house chore'
      const matchedPerson = flat.people.find((p) => text.includes(p.name.split(' ')[0].toLowerCase()))
      await command({
        op: 'chore',
        action: 'create',
        title,
        zone: 'Shared',
        frequency: freq,
        assignee: matchedPerson?.id || me,
        postToChat: true,
      })
      const who = matchedPerson ? matchedPerson.name.split(' ')[0] : 'you'
      reply = `Added ${freq} chore "${title}", assigned to ${who}, and posted it to the flat chat.`
      cta = { label: 'Open Chores Rota', do: 'chores', val: '' }
    } else if (/\b(done|complete|finished|tick)\b/.test(text)) {
      const mine = chores.find((c) => c.assignee === me) || chores[0]
      if (mine) {
        await command({ op: 'chore', action: 'complete', choreId: mine.id, postToChat: true })
        reply = `Nice work! Marked "${mine.title}" complete and rotated it to the next flatmate.`
      } else {
        reply = 'There are no active chores to complete right now.'
      }
      cta = { label: 'Open Chores Rota', do: 'chores', val: '' }
    } else if (/\b(balance|rebalance|fair)\b/.test(text)) {
      await command({ op: 'chore', action: 'rebalance' })
      reply = 'Rebalanced all chores fairly across every flatmate.'
      cta = { label: 'Open Chores Rota', do: 'chores', val: '' }
    } else {
      const summary = chores
        .slice(0, 4)
        .map((c) => `${c.title} (${c.frequency}) is with ${person(c.assignee).name.split(' ')[0]}`)
        .join('. ')
      reply = chores.length
        ? `Here is the current chore rota: ${summary}.`
        : 'No chores are set up yet. Say "Add weekly chore take out bins" to start.'
      cta = { label: 'Open Chores Rota', do: 'chores', val: '' }
    }
  }
  // 4. Council Tax Auto-Filing & Move-In Checklist
  else if (/\b(council|tax|exemption|move[- ]?in|documents?|registry)\b/.test(text)) {
    const ct = flat.councilTax
    if (!ct) {
      reply = 'Council tax exemption is not set up yet. Opening the Council Tax Auto-Filer now.'
    } else {
      const missing = moveInDocs.filter((d) => d.critical && !ct.docs?.[d.id]).map((d) => d.label)
      reply =
        missing.length > 0
          ? `Your ${ct.councilName} student exemption is currently ${ct.status.replace(/_/g, ' ')}. You are missing ${missing.length} required item${missing.length === 1 ? '' : 's'}: ${missing.join(', ')}.`
          : `All required documents for ${ct.councilName} are checked off. Status is ${ct.status.replace(/_/g, ' ')}. You are ready to file your 100% Class N student exemption.`
    }
    cta = { label: 'Open Council Tax Filer', do: 'councilTax', val: '' }
  }
  // 5. Emergency & Lockout
  else if (/\b(lockout|locked out|lost key|lost my key|keycard|fire|emergency|999|no hot water|no heating)\b/.test(text)) {
    const desk = flat.emergencyDesk
    if (/\b(fire|smoke|gas leak|999)\b/.test(text)) {
      reply =
        'If there is immediate danger, evacuate safely and dial 999 now. Opening the Emergency Dispatch screen with one-tap 999 and on-site management calling.'
    } else if (/\b(lockout|locked out|lost key|keycard)\b/.test(text)) {
      reply =
        `Opening Lockout Rescue for ${desk?.name || flat.providerName || 'your property manager'}. ${desk?.lockoutCost || 'Under UK Tenant Fees Act rules, only evidenced replacement costs may be charged.'}`
    } else {
      reply = 'Opening Priority 1 Urgent Maintenance Triage so you can log and dispatch this issue in one tap.'
    }
    cta = { label: 'Open Emergency & Triage', do: 'emergency', val: '' }
  }
  // 5b. Calendar & Inspections
  else if (/\b(calendar|inspection|fix date|timetable|outlook|exam|lecture)\b/.test(text)) {
    const nextEv = (flat.calendar || []).find((e) => e.start >= Date.now())
    reply = nextEv
      ? `Your next scheduled event is ${nextEv.title} on ${new Date(nextEv.start).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })}.`
      : 'No inspections or calendar events are scheduled yet. You can import your Outlook or university .ics timetable in Calendar.'
    cta = { label: 'Open Calendar', do: 'calendar', val: '' }
  }
  // 5c. Digital Access Pass & Find My Key
  else if (/\b(key pass|access card|qr code|find my key|biometric)\b/.test(text)) {
    reply = 'Opening your biometric Digital Access Pass and Find-My-Key proximity guard.'
    cta = { label: 'Open Key Guard', do: 'accessPass', val: '' }
  }
  // 6. Contract Analysis (Plain English)
  else if (/\b(contract|tenancy|clause|red flag|explain|summarise|summarize|agreement)\b/.test(text)) {
    const latest = flat.contracts?.[0]
    if (latest) {
      const flags = latest.clauses.filter((c) => c.risk === 'flag')
      reply =
        `Plain-English summary for "${latest.title}": ${latest.summaryPlain || latest.summary8yo}` +
        (flags.length ? ` Top red flag: ${flags[0].plainEnglish || flags[0].simple8yo}` : '')
    } else {
      reply = 'No tenancy contract is imported yet. Open Contract Review to paste or upload your agreement.'
    }
    cta = { label: 'Open Contract Review', do: 'contracts', val: '' }
  }
  // 6. Deposit Protection & Refund Automation
  else if (/\b(deposit|refund|deduction|dps|tds|mydeposits)\b/.test(text)) {
    const dep = flat.deposit
    if (!dep) {
      reply = 'Your deposit tracker is not set up yet. Opening Deposit Shield so we can monitor the 30-day UK law deadline.'
    } else {
      reply = `Your ${fmt(dep.amount)} deposit is tracked with ${dep.scheme}, reference ${dep.certificateId || 'not yet entered'}. Status is ${dep.status.replace(/_/g, ' ')}. ${dep.prescribedInfoReceived ? 'Prescribed information is confirmed.' : 'Watch out: prescribed information is not marked received yet.'}`
    }
    cta = { label: 'Open Deposit Shield', do: 'deposit', val: '' }
  }
  // 7. Rent & Payment Reminders
  else if (/\b(rent|landlord payment)\b/.test(text)) {
    const r = flat.rent
    if (/\b(paid|mark paid|sent)\b/.test(text) && r) {
      await command({ op: 'rent', action: 'markPaid', note: 'Logged by voice assistant' })
      reply = `Logged your ${fmt(r.amount)} rent payment and scheduled the next reminder.`
    } else if (r) {
      const days = Math.max(0, Math.ceil((r.nextDue - Date.now()) / 86400000))
      reply = `Your ${r.frequency} rent of ${fmt(r.amount)} is due in ${days} day${days === 1 ? '' : 's'} (day ${r.dueDay}).`
    } else {
      reply = 'No rent reminder is configured yet. Opening Rent Reminders now.'
    }
    cta = { label: 'Open Rent Reminders', do: 'rent', val: '' }
  }
  // 7b. 3D Maps, Satellite, Street View, Transport, Shops & Live Location Meetup
  else if (/\b(map|maps|globe|cesium|satellite|street view|navigate|directions|transport|metro|bus|shops|supermarket|share.*location|where am i|meet\s*up|meetup|find.*people)\b/.test(text)) {
    const mode = /\b(street view|street)\b/.test(text)
      ? 'street'
      : /\b(shop|supermarket|grocery)\b/.test(text)
        ? 'shops'
        : /\b(transport|metro|bus|train|station)\b/.test(text)
          ? 'transport'
          : /\b(share.*location|live location|beacon|meet\s*up|meetup)\b/.test(text)
            ? 'share'
            : 'globe'
    actions.openMaps?.(mode)
    reply =
      mode === 'share'
        ? 'Opening Flatloop 3D Maps so you can share your live location beacon or create a meetup link.'
        : mode === 'shops'
          ? 'Opening 3D Maps and loading nearby supermarkets and shops around your residence.'
          : mode === 'transport'
            ? 'Opening 3D Maps with nearby Metro, rail, and bus stations.'
            : mode === 'street'
              ? 'Opening 3D Maps and Street View for your current area.'
              : 'Opening the 3D Satellite Globe, Street View, navigation, and live meetup finder.'
    cta = { label: 'Open 3D Maps', do: 'openMapsHub', val: '' }
  }
  // 7c. Notifications & Additional Email Alerts
  else if (/\b(email alert|email reminder|additional email|send email|notification|notifications|alert settings)\b/.test(text)) {
    actions.openNotifications?.()
    reply = 'Opening Notifications & Additional Emails so you can manage scheduled alerts and extra email recipients.'
    cta = { label: 'Open Notifications & Emails', do: 'notifications', val: '' }
  }
  // 8. Split a bill or log a repair directly
  else if (/\b(split|bill|electricity|gas|water|broadband|wifi|£\d+)\b/.test(text) && /\b(split|create|new|add|bill)\b/.test(text)) {
    const parsed = classify(raw)
    if (parsed.amount && flat.people.length >= 2) {
      actions.openPrefilledCase('bill', parsed)
      reply = `Prepared a £${parsed.amount} bill split for "${parsed.title}". Review the weights and tap Create split.`
    } else {
      actions.openPrefilledCase('bill', parsed)
      reply = 'Opening the bill splitter for you now.'
    }
  } else if (/\b(repair|leak|broken|damp|mould|mold|heating|boiler|tap|window)\b/.test(text)) {
    const parsed = classify(raw)
    actions.openPrefilledCase('repair', parsed)
    reply = `Prepared a repair case for "${parsed.title}". Add a photo and confirm to save it with a SHA-256 timestamp.`
  }
  // 9. Daily Housing Briefing / To-do summary
  else {
    const openRepairs = flat.threads.filter((t) => t.kind === 'repair' && t.state !== 'confirmed').length
    const owed = flat.threads
      .flatMap((t) => t.shares || [])
      .filter((s) => s.id === me && s.state === 'owed')
      .reduce((a, b) => a + b.amount, 0)
    const myChores = (flat.chores || []).filter((c) => c.assignee === me)
    const missingDocs = flat.councilTax
      ? moveInDocs.filter((d) => d.critical && !flat.councilTax.docs?.[d.id]).length
      : 0
    const dueCount = dueList(flat, me).length + hubDueList(flat, me).length
    reply = `Housing briefing for ${flat.name}: ${openRepairs} open repair${openRepairs === 1 ? '' : 's'}, ${fmt(owed)} owed in shared bills, ${myChores.length} chore${myChores.length === 1 ? '' : 's'} currently assigned to you${myChores[0] ? ` (${myChores[0].title})` : ''}, and ${missingDocs} missing council tax document${missingDocs === 1 ? '' : 's'}. You have ${dueCount} upcoming reminder${dueCount === 1 ? '' : 's'}.`
    cta = { label: 'View To do', do: 'alerts', val: '' }
  }

  voiceState.history.push({ role: 'assistant', text: reply, cta, at: Date.now() })
  if (voiceState.history.length > 24) voiceState.history = voiceState.history.slice(-24)
  voiceState.status = 'standby'
  notify()

  await speakText(reply, ctx)
  return { reply, cta }
}
