// Gemini CV-to-portfolio extraction, server-side only.
// The API key never leaves the server: client code calls /api/ai/cv.
// The model is asked to EXTRACT and TIDY only. Anything not present in the CV
// must come back empty, and the client re-checks that rule before using the result.

export const AI_MODEL = process.env.GEMINI_MODEL || 'gemini-2.5-flash'
export const MAX_CV_CHARS = 20000

const PROFILE_FIELDS = [
  'name',
  'title',
  'email',
  'about',
  'skills',
  'experience',
  'education',
  'university',
  'location',
  'phone',
  'website',
  'linkedin',
  'github',
  'languages',
]

export function buildPrompt(cvText) {
  return `You turn raw CV / resume text into structured portfolio data.

STRICT RULES:
- Use ONLY facts present in the CV text below. Never invent, assume, or embellish anything: no made-up job titles, dates, metrics, skills, links, or projects.
- If a field is not in the CV, return an empty string (or an empty array for projects).
- You may lightly fix spelling, grammar, and formatting of the CV's own words, and shorten long blocks, but never add information.
- Keep the CV's original language for every value (Arabic stays Arabic, English stays English).
- "skills" is a comma-separated list. "about" is the person's own summary/objective, tidied, max 900 characters. "experience" and "education" keep their entries as short lines. "university" is the institution name(s) only.
- "projects": at most 8, from the CV's projects section only. Each has "name", "description" (the CV's own words, tidied, max 600 characters), "technology" (tools the CV lists for it), "demo" (only a URL that appears in the CV, else "").

Reply with JSON only, no markdown fences, matching exactly:
{
  "name": "", "title": "", "email": "", "about": "", "skills": "",
  "experience": "", "education": "", "university": "", "location": "",
  "phone": "", "website": "", "linkedin": "", "github": "", "languages": "",
  "projects": [{ "name": "", "description": "", "technology": "", "demo": "" }]
}

CV TEXT:
"""
${cvText}
"""`
}

// Pull the first complete JSON object out of a model reply, fences or not.
export function parseGeminiJson(text) {
  if (typeof text !== 'string' || !text.trim()) throw new Error('The AI returned an empty reply.')
  const cleaned = text.replace(/```(?:json)?/gi, '')
  const start = cleaned.indexOf('{')
  const end = cleaned.lastIndexOf('}')
  if (start === -1 || end <= start) throw new Error('The AI reply was not JSON.')
  return JSON.parse(cleaned.slice(start, end + 1))
}

const str = (value, max) => (typeof value === 'string' ? value.trim().slice(0, max) : '')
const MAX_FIELD = { name: 100, title: 120, email: 180, about: 3000, skills: 1000, experience: 3000, education: 300, university: 300, location: 120, phone: 40, website: 300, linkedin: 300, github: 300, languages: 200 }

// Server-side allowlist: only known string fields and clean projects survive.
export function sanitizeAiProfile(raw) {
  if (!raw || typeof raw !== 'object') throw new Error('The AI reply had no portfolio data.')
  const profile = {}
  for (const field of PROFILE_FIELDS) profile[field] = str(raw[field], MAX_FIELD[field])
  profile.projects = (Array.isArray(raw.projects) ? raw.projects : [])
    .slice(0, 8)
    .map((project) => ({
      name: str(project?.name, 140),
      description: str(project?.description, 2000),
      technology: str(project?.technology, 200),
      demo: str(project?.demo, 1000),
    }))
    .filter((project) => project.name)
  if (!profile.name) throw new Error('The AI could not find a name in this CV.')
  return profile
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))
const FALLBACK_MODELS = ['gemini-flash-lite-latest']

export async function requestProfileFromGemini(cvText, { apiKey, fetchImpl = fetch, model = AI_MODEL, retryDelayMs = 2500 } = {}) {
  if (!apiKey) throw new Error('GEMINI_API_KEY is not set.')
  const body = JSON.stringify({
    contents: [{ parts: [{ text: buildPrompt(cvText) }] }],
    generationConfig: { responseMimeType: 'application/json', temperature: 0.2 },
  })
  const models = [model, ...FALLBACK_MODELS.filter((name) => name !== model)]
  let lastStatus = 0
  // Gemini's free tier often answers 503 (overloaded) for a moment: retry, then try a lighter model.
  for (const name of models) {
    for (let attempt = 0; attempt < 3; attempt++) {
      const response = await fetchImpl(
        `https://generativelanguage.googleapis.com/v1beta/models/${name}:generateContent`,
        { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey }, body },
      )
      if (response.status === 429)
        throw Object.assign(new Error('The free AI quota is exhausted for now. Try again later.'), { code: 'quota' })
      if (response.ok) {
        const payload = await response.json()
        const text = payload?.candidates?.[0]?.content?.parts?.map((part) => part.text || '').join('') || ''
        return sanitizeAiProfile(parseGeminiJson(text))
      }
      lastStatus = response.status
      if (response.status !== 503 && response.status !== 500) break
      if (attempt < 2) await sleep(retryDelayMs)
    }
  }
  throw new Error(`Gemini request failed (${lastStatus}).`)
}
