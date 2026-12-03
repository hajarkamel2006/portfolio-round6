import test from 'node:test'
import assert from 'node:assert/strict'
import {
  buildPrompt,
  parseGeminiJson,
  requestProfileFromGemini,
  sanitizeAiProfile as sanitizeServer,
} from '../src/lib/ai/gemini.js'
import {
  AI_USES_LIMIT,
  aiUsesLeft,
  buildProfileFromCvWithAi,
  consumeAiUse,
  sanitizeAiProfile as sanitizeClient,
} from '../src/lib/portfolio/ai.js'

const sampleCv = `Malak Mohamed
Frontend Developer
malak@example.com
Cairo, Egypt

Summary
Frontend developer who builds portfolio sites.

Skills
JavaScript, React, Next.js, Tailwind

Experience
Freelance frontend developer 2024-2026

Education
BSc Computer Science
Fayoum University

Projects
PortfolioGenie
A portfolio builder. React, Next.js
https://example.com
`

const geminiReply = (profile) => ({
  ok: true,
  status: 200,
  json: async () => ({
    candidates: [{ content: { parts: [{ text: JSON.stringify(profile) }] } }],
  }),
})

const cleanProfile = {
  name: 'Malak Mohamed',
  title: 'Frontend Developer',
  about: 'Frontend developer who builds portfolio sites.',
  skills: 'JavaScript, React, Next.js, Tailwind',
  experience: 'Freelance frontend developer 2024-2026',
  education: 'BSc Computer Science',
  university: 'Fayoum University',
  location: 'Cairo, Egypt',
  email: 'malak@example.com',
  projects: [
    {
      name: 'PortfolioGenie',
      description: 'A portfolio builder.',
      technology: 'React, Next.js',
      demo: 'https://example.com',
    },
  ],
}

test('the prompt forbids inventing information and caps the CV length', () => {
  const prompt = buildPrompt(sampleCv)
  assert.match(prompt, /ONLY facts present in the CV/i)
  assert.match(prompt, /Never invent/i)
  assert.match(prompt, /empty string/)
  assert.ok(prompt.includes(sampleCv))
})

test('parseGeminiJson accepts fenced and padded replies', () => {
  const raw = 'Here you go:\n```json\n{"name":"A","projects":[]}\n```'
  assert.deepEqual(parseGeminiJson(raw), { name: 'A', projects: [] })
  assert.throws(() => parseGeminiJson('no json here'))
})

test('server sanitizer keeps only known fields and drops junk', () => {
  const out = sanitizeServer({
    ...cleanProfile,
    slug: 'evil',
    template: 'Hacker',
    secret: 'drop me',
    name: ` ${'x'.repeat(200)}`,
    projects: [{ name: '' }, ...cleanProfile.projects],
  })
  assert.equal(out.slug, undefined)
  assert.equal(out.secret, undefined)
  assert.equal(out.template, undefined)
  assert.equal(out.name.length, 100)
  assert.equal(out.projects.length, 1)
  assert.throws(() => sanitizeServer({ title: 'no name' }))
})

test('requestProfileFromGemini sends the key in a header, not the URL', async () => {
  let seen
  const profile = await requestProfileFromGemini(sampleCv, {
    apiKey: 'test-key',
    fetchImpl: async (url, options) => {
      seen = { url, options }
      return geminiReply(cleanProfile)
    },
  })
  assert.ok(!seen.url.includes('test-key'), 'key must not appear in the URL')
  assert.equal(seen.options.headers['x-goog-api-key'], 'test-key')
  assert.match(seen.url, /models\/gemini-.*:generateContent$/)
  const body = JSON.parse(seen.options.body)
  assert.equal(body.generationConfig.responseMimeType, 'application/json')
  assert.equal(profile.name, 'Malak Mohamed')
  assert.equal(profile.projects[0].demo, 'https://example.com')
})

test('requestProfileFromGemini maps 429 to a quota error', async () => {
  await assert.rejects(
    requestProfileFromGemini(sampleCv, {
      apiKey: 'k',
      fetchImpl: async () => ({ ok: false, status: 429 }),
    }),
    (error) => error.code === 'quota',
  )
})

test('client sanitizer validates URLs and slugifies the name', () => {
  const profile = sanitizeClient({
    ...cleanProfile,
    projects: [{ name: 'X', description: 'Y', technology: '', demo: 'javascript:alert(1)' }],
  })
  assert.equal(profile.projects[0].demo, '')
  assert.equal(profile.slug, 'malak-mohamed')
  assert.equal(profile.sections.about, true)
  assert.equal(sanitizeClient({ about: 'no name' }), null)
})

function fakeStorage() {
  const map = new Map()
  return {
    getItem: (key) => (map.has(key) ? map.get(key) : null),
    setItem: (key, value) => map.set(key, String(value)),
  }
}

test('the 3-build allowance counts down and never goes below zero', () => {
  const storage = fakeStorage()
  assert.equal(aiUsesLeft(storage), AI_USES_LIMIT)
  consumeAiUse(storage)
  consumeAiUse(storage)
  assert.equal(aiUsesLeft(storage), 1)
  consumeAiUse(storage)
  assert.equal(aiUsesLeft(storage), 0)
  consumeAiUse(storage)
  consumeAiUse(storage)
  assert.equal(aiUsesLeft(storage), 0)
})

test('client builder: 503 means AI unavailable, success yields a clean profile', async () => {
  await assert.rejects(
    buildProfileFromCvWithAi(sampleCv, async () => ({
      status: 503,
      ok: false,
      json: async () => ({ error: 'ai_not_configured' }),
    })),
    (error) => error.code === 'unavailable',
  )
  const profile = await buildProfileFromCvWithAi(sampleCv, async () => ({
    status: 200,
    ok: true,
    json: async () => ({ profile: cleanProfile }),
  }))
  assert.equal(profile.name, 'Malak Mohamed')
  assert.equal(profile.slug, 'malak-mohamed')
})

test('API route: 503 without a key, 200 with a mocked Gemini', async () => {
  const { POST } = await import('../src/app/(frontend)/api/ai/cv/route.js')
  const post = (body) =>
    POST(new Request('http://localhost/api/ai/cv', { method: 'POST', body: JSON.stringify(body) }))

  delete process.env.GEMINI_API_KEY
  const noKey = await post({ text: sampleCv })
  assert.equal(noKey.status, 503)

  assert.equal((await post({ text: 'short' })).status, 400)

  process.env.GEMINI_API_KEY = 'test-key'
  const originalFetch = globalThis.fetch
  globalThis.fetch = async () => geminiReply(cleanProfile)
  try {
    const ok = await post({ text: sampleCv })
    assert.equal(ok.status, 200)
    const payload = await ok.json()
    assert.equal(payload.profile.name, 'Malak Mohamed')
  } finally {
    globalThis.fetch = originalFetch
    delete process.env.GEMINI_API_KEY
  }
})
