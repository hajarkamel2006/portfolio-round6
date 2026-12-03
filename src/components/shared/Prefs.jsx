'use client'
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { arabic, direction } from '../../lib/i18n.js'
import Icon from './Icon.jsx'

const PREFS_KEY = 'portfoliogenie.prefs.v1'
const PrefsContext = createContext({
  lang: 'en',
  dark: false,
  toggleLang: () => {},
  toggleDark: () => {},
})
export const usePrefs = () => useContext(PrefsContext)

const norm = (value) =>
  value
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201c\u201d]/g, '"')
    .replace(/\s+/g, ' ')
    .trim()
const table = new Map(Object.entries(arabic).map(([key, value]) => [norm(key), value]))
// Keys with {placeholders} (e.g. "{count} skills") become patterns.
const patterns = [...table.entries()]
  .filter(([key]) => key.includes('{'))
  .map(([key, value]) => {
    const names = []
    const source = key
      .split(/(\{\w+\})/)
      .map((part) => {
        const m = part.match(/^\{(\w+)\}$/)
        if (m) {
          names.push(m[1])
          return '(.+?)'
        }
        return part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
      })
      .join('')
    return { regex: new RegExp(`^${source}$`), names, value }
  })
function fromPattern(core) {
  for (const { regex, names, value } of patterns) {
    const m = core.match(regex)
    if (m) return value.replace(/\{(\w+)\}/g, (_, n) => m[names.indexOf(n) + 1] ?? '')
  }
  return undefined
}
function translateText(text) {
  const core = norm(text)
  if (!core) return text
  const hit = table.get(core) ?? fromPattern(core)
  if (hit === undefined) return text
  const lead = text.match(/^\s*/)[0]
  const trail = text.match(/\s*$/)[0]
  return `${lead}${hit}${trail}`
}

const attributes = ['placeholder', 'aria-label', 'title']
// Walks the page and swaps known English strings for Arabic (and back). The
// original string is remembered per node so switching back is lossless.
function createTranslator(getLang) {
  const texts = new WeakMap()
  const attrs = new WeakMap()
  function text(node) {
    const parent = node.parentElement
    if (!parent || ['SCRIPT', 'STYLE', 'TEXTAREA'].includes(parent.tagName)) return
    if (parent.closest('[data-nolang]')) return
    let record = texts.get(node)
    if (!record || node.nodeValue !== record.out) record = { src: node.nodeValue, out: '' }
    record.out = getLang() === 'ar' ? translateText(record.src) : record.src
    texts.set(node, record)
    if (node.nodeValue !== record.out) node.nodeValue = record.out
  }
  function element(el) {
    if (el.closest('[data-nolang]')) return
    for (const name of attributes) {
      const current = el.getAttribute(name)
      if (current === null) continue
      let record = attrs.get(el)?.[name]
      if (!record || current !== record.out) record = { src: current, out: '' }
      record.out = getLang() === 'ar' ? translateText(record.src) : record.src
      attrs.set(el, { ...(attrs.get(el) || {}), [name]: record })
      if (current !== record.out) el.setAttribute(name, record.out)
    }
  }
  return function run(root) {
    if (root.nodeType === 3) return text(root)
    if (root.nodeType !== 1) return
    element(root)
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT)
    let node = walker.nextNode()
    while (node) {
      if (node.nodeType === 3) text(node)
      else element(node)
      node = walker.nextNode()
    }
  }
}

export function PrefsProvider({ children }) {
  const [lang, setLang] = useState('en')
  const [dark, setDark] = useState(false)
  const [ready, setReady] = useState(false)
  const langRef = useRef('en')
  const runRef = useRef(null)
  langRef.current = lang
  if (!runRef.current && typeof window !== 'undefined') runRef.current = createTranslator(() => langRef.current)
  useEffect(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem(PREFS_KEY) || '{}')
      if (saved.lang === 'ar') setLang('ar')
      if (saved.dark === true) setDark(true)
    } catch {}
    setReady(true)
  }, [])
  useEffect(() => {
    if (!ready) return
    try {
      window.localStorage.setItem(PREFS_KEY, JSON.stringify({ lang, dark }))
    } catch {}
  }, [lang, dark, ready])
  useEffect(() => {
    const html = document.documentElement
    html.lang = lang
    html.dir = direction(lang)
    html.classList.toggle('dark', dark)
    html.style.colorScheme = dark ? 'dark' : 'light'
  }, [lang, dark])
  useEffect(() => {
    if (!ready) return
    // One translator for the whole session so original English text is
    // remembered and switching back and forth works without a reload.
    const run = runRef.current
    run(document.body)
    let frame = 0
    const observer = new MutationObserver(() => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => run(document.body))
    })
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: attributes,
    })
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [lang, ready])
  const toggleLang = useCallback(() => setLang((value) => (value === 'ar' ? 'en' : 'ar')), [])
  const toggleDark = useCallback(() => setDark((value) => !value), [])
  const value = useMemo(
    () => ({ lang, dark, toggleLang, toggleDark }),
    [lang, dark, toggleLang, toggleDark],
  )
  return <PrefsContext.Provider value={value}>{children}</PrefsContext.Provider>
}

const buttonStyle =
  'flex h-10 min-w-10 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white/70 px-2.5 text-[12px] font-medium text-slate-500 transition hover:border-violet-300 hover:text-violet-600'

export function PrefsButtons({ className = '' }) {
  const { lang, dark, toggleLang, toggleDark } = usePrefs()
  return (
    <div className={`flex items-center gap-1.5 sm:gap-2 ${className}`}>
      <button
        type="button"
        onClick={toggleLang}
        aria-label={lang === 'ar' ? 'Switch to English' : 'Switch to Arabic'}
        title={lang === 'ar' ? 'Switch to English' : 'Switch to Arabic'}
        data-testid="lang-toggle"
        className={buttonStyle}
      >
        <Icon name="globe" size={16} />
        <span lang={lang === 'ar' ? 'en' : 'ar'} translate="no">
          {lang === 'ar' ? 'English' : 'العربية'}
        </span>
      </button>
      <button
        type="button"
        onClick={toggleDark}
        aria-pressed={dark}
        aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
        title={dark ? 'Switch to light mode' : 'Switch to dark mode'}
        data-testid="dark-toggle"
        className={buttonStyle}
      >
        <Icon name={dark ? 'sun' : 'moon'} size={16} />
      </button>
    </div>
  )
}
