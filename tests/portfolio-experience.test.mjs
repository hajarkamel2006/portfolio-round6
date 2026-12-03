import test from 'node:test'
import assert from 'node:assert/strict'
import {
  HISTORY_KEY,
  availableSlug,
  clone,
  completeness,
  decodeShare,
  encodeShare,
  exampleProfile,
  personaProfile,
  personas,
  readHistory,
  shareURL,
  uniqueSlug,
  validateSourceFile,
  workspaceThemes,
} from '../src/lib/portfolio/experience.js'
import { parseCv, githubToProfile } from '../src/lib/portfolio/extract.js'
import { mockRewrite, tones } from '../src/lib/portfolio/demo.js'

test('four distinct, complete examples have working HTTPS resource links', () => {
  assert.equal(personas.length, 4)
  assert.equal(workspaceThemes.length, 5)
  const names = new Set()
  for (const persona of personas) {
    const profile = exampleProfile(persona)
    names.add(profile.name)
    assert.ok(profile.about.length > 100)
    assert.ok(profile.experience && profile.education)
    assert.equal(profile.projects.length, 3)
    assert.ok(
      profile.projects.every(
        (project) =>
          project.featured &&
          project.description.length > 60 &&
          new URL(project.demo).protocol === 'https:',
      ),
    )
    assert.equal(completeness(profile), 100)
  }
  assert.equal(names.size, 4)
})

test('file types, empty files, and the exact 5 MB boundary are validated', () => {
  for (const extension of ['pdf', 'doc', 'docx', 'PDF'])
    assert.equal(validateSourceFile({ name: `resume.${extension}`, size: 5 * 1024 * 1024 }), '')
  assert.ok(validateSourceFile({ name: 'resume.exe', size: 100 }))
  assert.ok(validateSourceFile({ name: 'resume.pdf', size: 0 }))
  assert.ok(validateSourceFile({ name: 'resume.pdf', size: 5 * 1024 * 1024 + 1 }))
})

test('CV text is parsed into fields without inventing anything', () => {
  const cv = parseCv(`Omar Hassan
Backend Engineer
Alexandria, Egypt | omar@mail.com | +20 111 222 3333

Skills
Python, Django

Projects
Invoice API
REST API for invoices.
`)
  assert.equal(cv.name, 'Omar Hassan')
  assert.equal(cv.title, 'Backend Engineer')
  assert.equal(cv.email, 'omar@mail.com')
  assert.equal(cv.location, 'Alexandria, Egypt')
  assert.equal(cv.skills, 'Python, Django')
  assert.equal(cv.experience, '')
  assert.equal(cv.about, '')
  assert.equal(cv.projects.length, 1)
  assert.equal(cv.projects[0].name, 'Invoice API')
})

test('Arabic CV headings and text are read as written', () => {
  const cv = parseCv('ملك محمد\nمطورة واجهات\nالمهارات\nHTML, CSS\nالمشاريع\nموقع المكتبة\nموقع فيه بحث.')
  assert.equal(cv.name, 'ملك محمد')
  assert.equal(cv.skills, 'HTML, CSS')
  assert.equal(cv.projects[0].name, 'موقع المكتبة')
})

test('GitHub data keeps only real repositories and facts', () => {
  const profile = githubToProfile(
    { login: 'octo', name: null, bio: null, html_url: 'https://github.com/octo' },
    [
      { name: 'a', fork: false, language: 'Go', stargazers_count: 5, description: 'real', homepage: '', html_url: 'https://github.com/octo/a', pushed_at: '2026-01-01' },
      { name: 'b', fork: true, language: 'C', stargazers_count: 99, html_url: 'https://github.com/octo/b' },
    ],
  )
  assert.equal(profile.name, 'octo')
  assert.equal(profile.about, '')
  assert.deepEqual(profile.projects.map((p) => p.name), ['a'])
  assert.equal(profile.skills, 'Go')
})

test('inline cover and demo fixes increase completeness, but invalid links do not', () => {
  const data = personaProfile()
  data.projects[1].visual = false
  data.projects[1].demo = ''
  const before = completeness(data)
  data.projects[1].visual = true
  assert.ok(completeness(data) > before)
  const withCover = completeness(data)
  data.projects[1].demo = 'javascript:alert(1)'
  assert.equal(completeness(data), withCover)
  data.projects[1].demo = 'https://example.com/'
  assert.ok(completeness(data) > withCover)
})

test('all three writing styles visibly differ and avoid made-up metrics', () => {
  const data = personaProfile()
  assert.deepEqual(tones, ['Concise & Punchy', 'Impact & Metrics', 'Friendly & Story-driven'])
  assert.equal(new Set(tones.map((tone) => mockRewrite(data, tone))).size, 3)
  assert.equal(new Set(tones.map((tone) => mockRewrite(data, tone, data.projects[0]))).size, 3)
  assert.ok(mockRewrite(data, 'Impact & Metrics').includes('[add a verified outcome or metric]'))
})

test('slug availability excludes the current record and supports safe duplication', () => {
  const records = [{ id: 'one', data: personaProfile() }]
  assert.equal(availableSlug('sara-ahmed', records), false)
  assert.equal(availableSlug('sara-ahmed', records, 'one'), true)
  assert.equal(availableSlug('admin', records), false)
  assert.equal(availableSlug('invalid--slug', records), false)
  assert.equal(uniqueSlug('sara-ahmed', records), 'sara-ahmed-2')
})

test('history survives serialization, including drafts with temporarily blank fields', () => {
  const data = personaProfile()
  data.name = ''
  data.title = ''
  data.slug = 'half-'
  const records = [
    {
      id: 'draft-id',
      status: 'draft',
      source: 'CV',
      data,
      furthest: 3,
      createdAt: new Date().toISOString(),
    },
  ]
  const storage = { getItem: (key) => (key === HISTORY_KEY ? JSON.stringify(records) : null) }
  const restored = readHistory(storage)
  assert.equal(restored.length, 1)
  assert.equal(restored[0].data.name, '')
  assert.equal(restored[0].data.slug, 'half-')
  assert.equal(restored[0].data.projects[0].commits, data.projects[0].commits)
  assert.deepEqual(readHistory({ getItem: () => null }), [])
})

test('portable links round-trip Unicode and omit hidden sections and unfeatured work', () => {
  const data = clone(personaProfile('Designer'))
  data.name = 'لمياء أحمد'
  data.about = 'Private hidden draft'
  data.sections.about = false
  data.projects[2].description = 'Unfeatured private work'
  const record = { id: 'portable-id', data }
  const encoded = encodeShare(record)
  const decoded = decodeShare(encoded)
  assert.equal(decoded.data.name, 'لمياء أحمد')
  assert.equal(decoded.data.about, '')
  assert.equal(decoded.data.projects.length, 2)
  assert.ok(!JSON.stringify(decoded).includes('Unfeatured private work'))
  const url = new URL(shareURL(record, 'https://portfolio.example'))
  assert.equal(url.pathname, '/view')
  assert.equal(new URLSearchParams(url.hash.slice(1)).get('portfolio'), encoded)
  assert.throws(() => decodeShare('malformed'))
  assert.throws(() => decodeShare('x'.repeat(150001)))
})
