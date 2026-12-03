// The same allowlist protects API submissions and direct collection writes.
import { templates, colors, resolveMotion } from '../../data/themesAndBackgrounds.js'
export { templates, colors } from '../../data/themesAndBackgrounds.js'
export const sectionNames = ['about', 'skills', 'projects', 'experience', 'education']
export const validSlug = (value) =>
  typeof value === 'string' &&
  /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value) &&
  value.length >= 3 &&
  value.length <= 48

function text(value, max, fallback = '') {
  return typeof value === 'string' ? value.trim().slice(0, max) : fallback
}
export function cleanPortfolio(input) {
  if (!input || typeof input !== 'object') throw new Error('Please check your portfolio details.')
  const name = text(input.name, 100)
  const title = text(input.title, 120)
  if (!name || !title) throw new Error('Add your name and professional title before publishing.')
  if (!validSlug(input.slug))
    throw new Error('Use 3–48 lowercase letters, numbers, or single hyphens for your link.')
  if (['admin', 'api', 'new', 'example', 'settings'].includes(input.slug))
    throw new Error('This link name is reserved. Please choose another.')
  const email = text(input.email, 180)
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    throw new Error('Please enter a valid contact email.')
  return {
    name,
    title,
    email,
    slug: input.slug,
    about: text(input.about, 3000),
    skills: text(input.skills, 1000),
    experience: text(input.experience, 3000),
    education: text(input.education, 300),
    university: text(input.university, 300),
    location: text(input.location, 120),
    phone: text(input.phone, 40),
    website: text(input.website, 300),
    linkedin: text(input.linkedin, 300),
    github: text(input.github, 300),
    languages: text(input.languages, 200),
    template: templates.includes(input.template) ? input.template : 'Modern',
    motion: resolveMotion(templates.includes(input.template) ? input.template : 'Modern', input.motion),
    color: colors.includes(input.color) ? input.color : 'violet',
    sections: Object.fromEntries(sectionNames.map((key) => [key, input.sections?.[key] !== false])),
    projects: (Array.isArray(input.projects) ? input.projects : []).slice(0, 12).map((project) => ({
      name: text(project.name, 140, 'Untitled project'),
      description: text(project.description, 2000),
      technology: text(project.technology, 200),
      demo: safeURL(project.demo),
      featured: project.featured !== false,
      visual: project.visual === true,
    })),
  }
}
export function safeURL(value) {
  if (!value) return ''
  try {
    const url = new URL(value)
    return ['https:', 'http:'].includes(url.protocol) ? url.href.slice(0, 1000) : ''
  } catch {
    return ''
  }
}
