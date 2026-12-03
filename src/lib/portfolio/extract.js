// Real source reading: CV text (PDF/DOCX) and public GitHub data.
// Nothing here invents content. Anything we cannot find stays empty.
import { slugify } from './text.js'
import { safeURL } from './validation.js'

export function blankProfile() {
  return {
    name: '',
    title: '',
    email: '',
    slug: 'my-portfolio',
    about: '',
    skills: '',
    experience: '',
    education: '',
    university: '',
    location: '',
    phone: '',
    website: '',
    linkedin: '',
    github: '',
    languages: '',
    template: 'Modern',
    color: 'violet',
    canvas: 'cream',
    sections: { about: true, skills: true, projects: true, experience: true, education: true },
    projects: [],
  }
}

// ---------- reading files ----------
export async function readFileText(file) {
  const name = (file.name || '').toLowerCase()
  const buffer = new Uint8Array(await file.arrayBuffer())
  if (name.endsWith('.pdf')) {
    const { getDocumentProxy, extractText } = await import('unpdf')
    const pdf = await getDocumentProxy(buffer)
    const { text } = await extractText(pdf, { mergePages: false })
    return (Array.isArray(text) ? text : [text]).join('\n')
  }
  if (name.endsWith('.docx')) {
    const { unzipSync, strFromU8 } = await import('fflate')
    const files = unzipSync(buffer, { filter: (entry) => entry.name === 'word/document.xml' })
    const xml = files['word/document.xml']
    if (!xml) throw new Error('This DOCX file could not be read.')
    return docxXmlToText(strFromU8(xml))
  }
  throw new Error('Old .doc files cannot be read. Save your CV as PDF or DOCX and try again.')
}

const decodeEntities = (value) =>
  value
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&amp;/g, '&')
export function docxXmlToText(xml) {
  return decodeEntities(
    xml
      .replace(/<w:tab\/>/g, '\t')
      .replace(/<w:br[^>]*\/>/g, '\n')
      .replace(/<\/w:p>/g, '\n')
      .replace(/<[^>]+>/g, ''),
  )
}

// ---------- parsing CV text ----------
const HEADINGS = {
  about: /^(about( me)?|summary|profile|professional summary|objective|career objective|bio|نبذة( عني| شخصية)?|الملخص( المهني)?|الهدف( الوظيفي)?|عني)$/i,
  skills: /^(skills|technical skills|core skills|key skills|technologies|tech stack|tools|المهارات( التقنية)?|مهارات)$/i,
  experience: /^(experience|work experience|professional experience|employment( history)?|work history|internships?|الخبرات?( العملية)?|الخبرة( العملية)?|خبرات)$/i,
  education: /^(education|academic( background)?|qualifications|التعليم|المؤهلات( العلمية)?|الدراسة)$/i,
  projects: /^(projects|selected projects|personal projects|academic projects|portfolio|المشاريع|مشاريع|الأعمال)$/i,
  languages: /^(languages|اللغات)$/i,
  other: /^(certifications?|certificates|courses|awards|achievements|activities|volunteering|volunteer|interests|hobbies|references|training|الشهادات|الدورات|الجوائز|الأنشطة|التطوع|الاهتمامات|المراجع)$/i,
}
const cleanHeading = (line) => line.replace(/[:：\-–—_|•·*#]+$/g, '').replace(/^[•·*#\-–—\s]+/, '').trim()
function headingOf(line) {
  const text = cleanHeading(line)
  if (!text || text.length > 40) return null
  for (const [key, pattern] of Object.entries(HEADINGS)) if (pattern.test(text)) return key
  return null
}

export function parseCv(rawText) {
  const text = rawText.replace(/\r/g, '').replace(/\u00a0/g, ' ')
  const lines = text.split('\n').map((line) => line.replace(/[ \t]+/g, ' ').trim())
  const profile = blankProfile()

  const email = text.match(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/)
  if (email) profile.email = email[0]
  const linkedin = text.match(/(?:https?:\/\/)?(?:[a-z]{2,3}\.)?linkedin\.com\/[^\s,;|)]+/i)
  if (linkedin) profile.linkedin = linkedin[0].replace(/[.,;]+$/, '')
  const github = text.match(/(?:https?:\/\/)?(?:www\.)?github\.com\/[A-Za-z0-9-]+(?![\w/-])/i)
  if (github) profile.github = github[0]
  const phone = text.match(/(?:\+|00)?\d[\d ()-]{8,16}\d/)
  if (phone && !/^\d{4}\s?[-–]\s?\d{4}$/.test(phone[0]) && phone[0].replace(/\D/g, '').length >= 9)
    profile.phone = phone[0].trim()

  // Sections
  const sections = {}
  let current = 'header'
  sections.header = []
  for (const line of lines) {
    const key = line ? headingOf(line) : null
    if (key) {
      current = key
      sections[current] = sections[current] || []
      continue
    }
    ;(sections[current] = sections[current] || []).push(line)
  }
  const trimBlock = (arr = []) =>
    arr.join('\n').replace(/\n{3,}/g, '\n\n').trim()

  // Name + title come from the top of the document, before any heading.
  const isContact = (line) =>
    /@|https?:|www\.|linkedin|github|\d{6,}|^\+?\d/.test(line) || /^(email|phone|tel|mobile)\b/i.test(line)
  const head = sections.header.filter((line) => line)
  const nameLine = head.find((line) => !isContact(line) && line.length <= 60)
  if (nameLine) {
    profile.name = nameLine
    const rest = head.slice(head.indexOf(nameLine) + 1).filter((line) => !isContact(line))
    const titleLine = rest.find((line) => line.length <= 90)
    if (titleLine) profile.title = titleLine
    const parts = head.flatMap((line) => line.split(/\s*[|•·]\s*/))
    const place = parts.find(
      (part) => part !== nameLine && part !== profile.title && !isContact(part) && part.length <= 60 && /,|،/.test(part),
    )
    if (place) profile.location = place
  }
  profile.about = trimBlock(sections.about)
  const skillsBlock = trimBlock(sections.skills)
  profile.skills = skillsBlock
    .split(/[,\n•·|;،]+/)
    .map((item) => item.replace(/^[-–—*\s]+/, '').trim())
    .filter((item) => item && item.length <= 40)
    .join(', ')
  profile.experience = trimBlock(sections.experience)
  const educationLines = (sections.education || []).filter(Boolean)
  if (educationLines.length) {
    profile.education = educationLines[0]
    profile.university = educationLines.slice(1).join(' · ')
  }
  profile.languages = trimBlock(sections.languages).replace(/\n+/g, ', ')

  // Projects: blocks separated by blank lines, or by bullet lines.
  const blocks = []
  let block = []
  for (const line of sections.projects || []) {
    if (!line) {
      if (block.length) blocks.push(block)
      block = []
    } else block.push(line)
  }
  if (block.length) blocks.push(block)
  const projects = []
  for (const lines2 of blocks) {
    const [first, ...rest] = lines2
    const url = lines2.join(' ').match(/https?:\/\/[^\s)]+/)
    const name = first.replace(/^[•·*\-–—\s]+/, '').replace(/https?:\/\/\S+/g, '').replace(/[|–—:-]\s*$/, '').trim()
    if (!name) continue
    projects.push({
      name: name.slice(0, 140),
      description: rest.map((line) => line.replace(/^[•·*\-–—\s]+/, '')).join(' ').replace(/https?:\/\/\S+/g, '').trim().slice(0, 2000),
      technology: '',
      demo: url ? safeURL(url[0].replace(/[.,;]+$/, '')) : '',
      featured: true,
      visual: false,
    })
  }
  profile.projects = projects.slice(0, 8)
  profile.slug = slugify(profile.name || 'my-portfolio')
  return profile
}

// ---------- GitHub ----------
export async function fetchGithub(username, fetchImpl = fetch) {
  const base = `https://api.github.com/users/${encodeURIComponent(username)}`
  const headers = { Accept: 'application/vnd.github+json' }
  const userRes = await fetchImpl(base, { headers })
  if (userRes.status === 404) throw new Error(`No GitHub user named "${username}" was found.`)
  if (userRes.status === 403 || userRes.status === 429)
    throw new Error('GitHub is limiting requests right now. Wait a few minutes and try again.')
  if (!userRes.ok) throw new Error('GitHub could not be reached. Check your connection and try again.')
  const user = await userRes.json()
  const repoRes = await fetchImpl(`${base}/repos?per_page=100&sort=updated&type=owner`, { headers })
  if (!repoRes.ok) throw new Error('GitHub repositories could not be loaded. Try again shortly.')
  const repos = await repoRes.json()
  return githubToProfile(user, repos)
}

export function githubToProfile(user, repos) {
  const profile = blankProfile()
  profile.name = user.name || user.login
  profile.about = user.bio || ''
  profile.location = user.location || ''
  profile.github = user.html_url || `https://github.com/${user.login}`
  profile.website = user.blog || ''
  profile.email = user.email || ''
  profile.slug = slugify(user.login)
  const own = (Array.isArray(repos) ? repos : []).filter((repo) => !repo.fork && !repo.archived)
  const counts = {}
  for (const repo of own) if (repo.language) counts[repo.language] = (counts[repo.language] || 0) + 1
  profile.skills = Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .map(([language]) => language)
    .join(', ')
  const ranked = [...own].sort(
    (a, b) =>
      b.stargazers_count - a.stargazers_count || new Date(b.pushed_at) - new Date(a.pushed_at),
  )
  profile.projects = ranked.slice(0, 8).map((repo, index) => ({
    name: repo.name,
    description: repo.description || '',
    technology: [repo.language, ...(repo.topics || []).slice(0, 3)].filter(Boolean).join(' · '),
    demo: safeURL(repo.homepage) || safeURL(repo.html_url),
    featured: index < 3,
    visual: false,
    stars: repo.stargazers_count || 0,
    fromGithub: true,
  }))
  return profile
}

// ---------- merging ----------
export function mergeProfiles(cv, gh) {
  if (!cv) return gh
  if (!gh) return cv
  const merged = { ...cv }
  for (const key of ['name', 'about', 'location', 'website', 'email', 'github']) merged[key] = cv[key] || gh[key]
  const skills = [...cv.skills.split(','), ...gh.skills.split(',')].map((s) => s.trim()).filter(Boolean)
  merged.skills = [...new Map(skills.map((s) => [s.toLowerCase(), s])).values()].join(', ')
  const seen = new Set(cv.projects.map((p) => p.name.toLowerCase()))
  merged.projects = [...cv.projects, ...gh.projects.filter((p) => !seen.has(p.name.toLowerCase())).map((p) => ({ ...p, featured: false }))]
  merged.slug = cv.name ? cv.slug : gh.slug
  return merged
}
