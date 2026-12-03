import { workspaceThemes } from '../../data/themesAndBackgrounds.js'
import { personas } from '../../data/samplePortfolios.js'
import { slugify } from './text.js'
import { cleanPortfolio, safeURL, validSlug } from './validation.js'

// Keep utility imports backwards-compatible; the preset data has one home in src/data.
export { personas, personaProfile, exampleProfile } from '../../data/samplePortfolios.js'
export { workspaceThemes } from '../../data/themesAndBackgrounds.js'
export { clone, slugify } from './text.js'

export function validateSourceFile(file) {
  if (!file || typeof file.name !== 'string' || !/\.(pdf|docx?)$/i.test(file.name))
    return 'Choose a PDF, DOC, or DOCX resume.'
  if (!file.size || file.size > 5 * 1024 * 1024) return 'Choose a non-empty file up to 5 MB.'
  return ''
}
export function completeness(data) {
  const checks = [
    !!data.name.trim(),
    !!data.title.trim(),
    data.about.trim().length >= 60,
    !!data.skills.trim(),
    !!data.experience.trim(),
    !!data.education.trim(),
  ]
  for (const project of data.projects.filter((item) => item.featured))
    checks.push(project.description.trim().length >= 60, !!project.visual, !!safeURL(project.demo))
  return Math.round((checks.filter(Boolean).length / checks.length) * 100)
}
export function availableSlug(slug, records, currentId) {
  return (
    validSlug(slug) &&
    !['admin', 'api', 'new', 'example', 'settings'].includes(slug) &&
    !records.some((record) => record.id !== currentId && record.data.slug === slug)
  )
}
export function uniqueSlug(base, records) {
  let value = slugify(base),
    index = 2
  while (!availableSlug(value, records)) value = `${slugify(base).slice(0, 38)}-${index++}`
  return value
}

export const HISTORY_KEY = 'portfoliogenie.history.v2'
export const THEME_KEY = 'portfoliogenie.workspace.v2'
export function readHistory(storage) {
  const raw = storage.getItem(HISTORY_KEY)
  if (!raw) return []
  const parsed = JSON.parse(raw)
  if (!Array.isArray(parsed)) throw new Error('Saved history could not be read.')
  return parsed
    .filter((item) => item && typeof item.id === 'string' && item.data)
    .map((item) => {
      // Drafts can have temporarily blank names or half-written slugs.
      const input = item.data
      const safe = cleanPortfolio({
        ...input,
        name: typeof input.name === 'string' && input.name.trim() ? input.name : 'Your name',
        title:
          typeof input.title === 'string' && input.title.trim()
            ? input.title
            : 'Your professional title',
        slug: availableSlug(input.slug, []) ? input.slug : 'my-portfolio',
      })
      return {
        ...item,
        data: {
          ...safe,
          name: typeof input.name === 'string' ? input.name.slice(0, 100) : safe.name,
          title: typeof input.title === 'string' ? input.title.slice(0, 120) : safe.title,
          slug: typeof input.slug === 'string' ? input.slug.slice(0, 48) : safe.slug,
          projects: safe.projects.map((project, index) => ({
            ...project,
            ...Object.fromEntries(
              ['score', 'stars', 'commits'].map((key) => [
                key,
                Math.max(0, Math.min(Number(input.projects?.[index]?.[key]) || 0, 1000000)),
              ]),
            ),
          })),
          persona: personas.includes(input.persona) ? input.persona : 'Developer',
          canvas: workspaceThemes.some((theme) => theme.id === input.canvas)
            ? input.canvas
            : 'cream',
        },
      }
    })
}

export function publicSnapshot(data) {
  const clean = cleanPortfolio(data)
  if (!clean.sections.about) clean.about = ''
  if (!clean.sections.skills) clean.skills = ''
  clean.projects = clean.sections.projects ? clean.projects.filter((item) => item.featured) : []
  if (!clean.sections.experience) clean.experience = ''
  if (!clean.sections.education) {
    clean.education = ''
    clean.university = ''
  }
  return {
    ...clean,
    canvas: workspaceThemes.some((theme) => theme.id === data.canvas) ? data.canvas : 'cream',
  }
}
export function encodeShare(record) {
  const bytes = new TextEncoder().encode(
    JSON.stringify({ version: 1, id: record.id, data: publicSnapshot(record.data) }),
  )
  let binary = ''
  for (const byte of bytes) binary += String.fromCharCode(byte)
  return btoa(binary).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '')
}
export function decodeShare(value) {
  if (!value || value.length > 150000)
    throw new Error('This portfolio link is incomplete or too large.')
  const binary = atob(value.replaceAll('-', '+').replaceAll('_', '/'))
  const parsed = JSON.parse(
    new TextDecoder().decode(Uint8Array.from(binary, (char) => char.charCodeAt(0))),
  )
  if (parsed.version !== 1 || typeof parsed.id !== 'string')
    throw new Error('This portfolio link is not supported.')
  return { id: parsed.id, data: publicSnapshot(parsed.data) }
}
export const shareURL = (record, origin) => `${origin}/view#portfolio=${encodeShare(record)}`
