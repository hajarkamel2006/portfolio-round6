import { MAX_CV_CHARS, requestProfileFromGemini } from '../../../../../lib/ai/gemini.js'

export const runtime = 'nodejs'

// POST { text } -> { profile } built by Gemini strictly from the CV text.
// Without GEMINI_API_KEY the route reports "not configured" and the client
// falls back to its built-in CV parser, so the app works key-free.
export async function POST(request) {
  let text
  try {
    const input = await request.json()
    text = typeof input?.text === 'string' ? input.text.trim() : ''
  } catch {
    return Response.json({ error: 'Send the CV text as JSON: { "text": "..." }' }, { status: 400 })
  }
  if (text.length < 30)
    return Response.json({ error: 'The CV text is too short to build a portfolio from.' }, { status: 400 })
  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey) return Response.json({ error: 'ai_not_configured' }, { status: 503 })
  try {
    const profile = await requestProfileFromGemini(text.slice(0, MAX_CV_CHARS), { apiKey })
    return Response.json({ profile })
  } catch (failure) {
    console.error('AI ERROR:', failure?.message)
    const status = failure?.code === 'quota' ? 429 : 502
    return Response.json({ error: failure?.message || 'The AI could not read this CV.' }, { status })
  }
}
