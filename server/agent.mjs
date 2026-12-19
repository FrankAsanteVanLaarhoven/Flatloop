import { z } from 'zod'
import { check, clean } from '../shared/core.mjs'

const ALLOWED_TOOLS = [
  'navigate_tab',
  'open_sheet',
  'set_theme',
  'set_typography',
  'create_todo',
  'complete_todo',
  'complete_chore',
  'rotate_chores',
  'log_rent_paid',
  'open_bill_split',
  'open_repair',
  'open_maps',
  'search_map',
  'navigate_map',
  'open_street_view',
  'share_live_location',
  'stop_live_location',
  'create_meetup',
  'start_wifi_call',
  'send_email_alert',
  'trigger_task_alert',
  'read_contract_summary',
  'export_dossier',
  'post_flat_chat',
]

const ALLOWED_BOTS = ['MasterBot', 'ConciergeBot', 'FinanceBot', 'LegalBot', 'OpsBot', 'CommsBot', 'GeoBot']

const stepSchema = z.object({
  bot: z.enum(ALLOWED_BOTS).optional(),
  tool: z.enum(ALLOWED_TOOLS),
  label: z.string().max(100),
  args: z.record(z.string(), z.any()).optional().default({}),
})

const planSchema = z.object({
  bot: z.enum(ALLOWED_BOTS).default('MasterBot'),
  reply: z.string().min(1).max(1200),
  steps: z.array(stepSchema).max(8).default([]),
  followUp: z.string().max(160).optional().default(''),
  endConversation: z.boolean().optional().default(false),
  runMasterSweep: z.boolean().optional().default(false),
})

export function agentProviderName(e) {
  if (e.GEMINI_API_KEY) return 'gemini'
  if (e.OPENAI_API_KEY) return 'openai'
  if (e.OLLAMA_URL) return 'ollama'
  return 'local'
}

function systemInstruction() {
  return [
    'You are MasterBot, the top-level supervisor and verification orchestrator of Flatloop, a hands-free voice conversational operating system for UK student housing.',
    'You delegate tasks to 6 specialist bots and verify every step before notifying the student: ConciergeBot (navigation/UI/theme), FinanceBot (rent/bills/deposit), LegalBot (contracts/council tax/ADR dossier), OpsBot (repairs/chores/calendar/to-dos), CommsBot (Wi-Fi calls/contacts/email alerts), GeoBot (3D Globe/Satellite/Street View/OSRM routing/nearby transport & shops/live meetups).',
    'Respond ONLY with strict JSON matching: {"bot":"MasterBot","reply":"<concise natural spoken reply in British English>","steps":[{"bot":"<SpecialistBot>","tool":"<tool_name>","label":"<short user-visible action>","args":{}}],"followUp":"<optional short follow-up prompt>","endConversation":false,"runMasterSweep":false}.',
    'Available tools: ' + ALLOWED_TOOLS.join(', ') + '.',
    'Never invent monetary amounts or call 999 automatically; for emergencies, open_sheet {"sheet":"emergency"} so the user can confirm.',
    'Keep spoken replies warm, clear, and concise (1-3 sentences) so TTS sounds natural like Alexa/Gemini/Dola.',
  ].join('\n')
}

export async function converseWithAgent({ utterance, history = [], context = {} }, e) {
  const text = clean(utterance, 600)
  const provider = agentProviderName(e)
  if (provider === 'local') {
    return { mode: 'local', provider: 'local', plan: null }
  }

  const trimmedHistory = (Array.isArray(history) ? history : [])
    .slice(-8)
    .map((m) => ({
      role: m.role === 'user' ? 'user' : 'assistant',
      text: String(m.text || '').slice(0, 350),
    }))

  const userPayload = JSON.stringify({
    utterance: text,
    residence: context.residence || {},
    recentHistory: trimmedHistory,
  })

  try {
    let rawJson = ''
    if (provider === 'gemini') {
      const model = e.GEMINI_MODEL || 'gemini-2.5-flash'
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(e.GEMINI_API_KEY)}`
      const r = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemInstruction() }] },
          contents: [{ role: 'user', parts: [{ text: userPayload }] }],
          generationConfig: { responseMimeType: 'application/json', temperature: 0.25 },
        }),
        signal: AbortSignal.timeout(16000),
      })
      check(r.ok, 'Gemini API request failed.')
      const json = await r.json()
      rawJson = json?.candidates?.[0]?.content?.parts?.[0]?.text || ''
    } else if (provider === 'openai') {
      const r = await fetch('https://api.openai.com/v1/responses', {
        method: 'POST',
        headers: { Authorization: 'Bearer ' + e.OPENAI_API_KEY, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: e.AGENT_MODEL || 'gpt-4.1-mini',
          store: false,
          instructions: systemInstruction(),
          input: userPayload,
        }),
        signal: AbortSignal.timeout(16000),
      })
      check(r.ok, 'OpenAI agent request failed.')
      const json = await r.json()
      rawJson = json.output?.flatMap((o) => o.content || []).find((c) => c.type === 'output_text')?.text || ''
    } else if (provider === 'ollama') {
      const base = e.OLLAMA_URL.replace(/\/$/, '')
      const r = await fetch(base + '/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: e.OLLAMA_MODEL || 'llama3.2',
          stream: false,
          format: 'json',
          messages: [
            { role: 'system', content: systemInstruction() },
            { role: 'user', content: userPayload },
          ],
        }),
        signal: AbortSignal.timeout(18000),
      })
      check(r.ok, 'Ollama agent request failed.')
      const json = await r.json()
      rawJson = json?.message?.content || ''
    }

    const match = rawJson.match(/\{[\s\S]*\}/)
    check(match, 'Agent returned non-JSON response.')
    const parsed = planSchema.parse(JSON.parse(match[0]))
    return { mode: 'llm', provider, plan: parsed }
  } catch {
    return { mode: 'local', provider: 'local', plan: null }
  }
}
