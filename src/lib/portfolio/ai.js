// Client side of the Gemini CV builder: usage allowance, API call, and a
// final safety pass over whatever the server returns before it becomes a draft.
import { blankProfile } from './extract.js'
import { slugify } from './text.js'
import { safeURL } from './validation.js'

export const AI_USES_LIMIT = 3
export const AI_USES_KEY = 'portfoliogenie.aiUses.v1'

// The allowance lives in this browser's localStorage (no accounts in this demo),
// so it is a friendly cap, not a hard paywall: clearing site data resets it.
function readUses(storage) {
  try {
    const value = Number(storage.getItem(AI_USES_KEY))
    return Number.isFinite(value) && value >= 0 ? Math.min(value, AI_USES_LIMIT) : 0
  } catch {
    return 0
  }
}
export function aiUsesLeft(storage = window.localStorage) {
  return Math.max(0, AI_USES_LIMIT - readUses(storage))
}
export function consumeAiUse(storage = window.localStorage) {
  try {
    storage.setItem(AI_USES_KEY, String(readUses(storage) + 1))
  } catch {
    // Storage blocked: the session still works, the cap just cannot persist.
  }
}

const str = (value, max) => (typeof value === 'string' ? value.trim().slice(0, max) : '')

// Never trust the model's output blindly: keep only fields the profile knows,
// cap every length, drop junk projects, and validate URLs.
export function sanitizeAiProfile(raw) {
  const profile = blankProfile()
  if (!raw || typeof raw !== 'object') return null
  for (const key of [
    'name', 'title', 'email', 'about', 'skills', 'experience', 'education',
    'university', 'location', 'phone', 'website', 'linkedin', 'github', 'languages',
  ])
    profile[key] = str(raw[key], key === 'about' || key === 'experience' ? 3000 : 1000)
  profile.projects = (Array.isArray(raw.projects) ? raw.projects : [])
    .slice(0, 8)
    .map((project) => ({
      name: str(project?.name, 140),
      description: str(project?.description, 2000),
      technology: str(project?.technology, 200),
      demo: safeURL(str(project?.demo, 1000)),
      featured: true,
      visual: false,
    }))
    .filter((project) => project.name)
  if (!profile.name) return null
  profile.slug = slugify(profile.name) || 'my-portfolio'
  return profile
}

// Returns a profile on success; throws Error with .code describing the failure:
// 'unavailable' (no key configured / AI off) or 'failed' (any other problem).
export async function buildProfileFromCvWithAi(text, fetchImpl = fetch) {
  let response
  try {
    response = await fetchImpl('/api/ai/cv', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: text.slice(0, 20000) }),
    })
  } catch {
    throw Object.assign(new Error('The AI service could not be reached.'), { code: 'failed' })
  }
  if (response.status === 503)
    throw Object.assign(new Error('AI is not set up on this site yet.'), { code: 'unavailable' })
  if (!response.ok)
    throw Object.assign(new Error('The AI could not read this CV.'), { code: 'failed' })
  const payload = await response.json().catch(() => null)
  const profile = sanitizeAiProfile(payload?.profile)
  if (!profile) throw Object.assign(new Error('The AI reply was incomplete.'), { code: 'failed' })
  return profile
}
