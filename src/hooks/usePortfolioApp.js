'use client'
import { useCallback, useEffect, useRef, useState } from 'react'
import { allowedViews, journeySteps } from '../data/journeySteps.js'
import { getNavigationPlan } from '../lib/portfolio/navigation.js'
import { workspaceThemes } from '../data/themesAndBackgrounds.js'
import { personaProfile, exampleProfile } from '../data/samplePortfolios.js'
import {
  HISTORY_KEY,
  THEME_KEY,
  clone,
  readHistory,
  uniqueSlug,
} from '../lib/portfolio/experience.js'
import { blankProfile, fetchGithub, mergeProfiles, parseCv, readFileText } from '../lib/portfolio/extract.js'
import { aiUsesLeft, buildProfileFromCvWithAi, consumeAiUse } from '../lib/portfolio/ai.js'
import { preparePublication } from '../lib/portfolio/publication.js'

const initialSource = { path: 'resume', username: '', file: null }

// Owns journey state, local persistence, publishing, and browser back/forward navigation.
export default function usePortfolioApp(initialView) {
  const [view, setView] = useState(initialView)
  const [furthest, setFurthest] = useState(1)
  const [source, setSource] = useState(initialSource)
  const [data, setData] = useState(() => personaProfile())
  const [records, setRecords] = useState([])
  const [activeId, setActiveId] = useState(null)
  const [theme, setTheme] = useState('aurora')
  const [hydrated, setHydrated] = useState(false)
  const [storageError, setStorageError] = useState('')
  const [analyzing, setAnalyzing] = useState(false)
  const [pending, setPending] = useState(false)
  const [error, setError] = useState('')
  const [preview, setPreview] = useState(null)
  const [remove, setRemove] = useState(null)
  const [notice, setNotice] = useState(null)
  const [anchor, setAnchor] = useState(null)
  const main = useRef(null)
  const notify = (text) => setNotice({ text, id: Date.now() })

  useEffect(() => {
    try {
      const saved = readHistory(window.localStorage)
      setRecords(saved)
      const current = [...saved].sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))[0]
      if (current) {
        setData(current.data)
        setActiveId(current.id)
        setFurthest(current.status === 'published' ? 5 : current.furthest || 3)
        setSource({ ...initialSource, path: current.source === 'GitHub' ? 'github' : 'resume' })
      }
      const savedTheme = window.localStorage.getItem(THEME_KEY)
      if (workspaceThemes.some((item) => item.id === savedTheme)) setTheme(savedTheme)
    } catch {
      setStorageError(
        'Browser storage could not be read. Your current session still works, but refresh persistence may be unavailable.',
      )
    }
    setHydrated(true)
  }, [])
  useEffect(() => {
    if (!hydrated) return
    try {
      window.localStorage.setItem(HISTORY_KEY, JSON.stringify(records))
      window.localStorage.setItem(THEME_KEY, theme)
      setStorageError('')
    } catch {
      setStorageError(
        'Browser storage is full or blocked. Changes are available for this session only; copy a snapshot link to keep your work.',
      )
    }
  }, [records, theme, hydrated])
  useEffect(() => {
    if (!activeId) return
    setRecords((previous) => {
      const current = previous.find((item) => item.id === activeId)
      if (
        !current ||
        (JSON.stringify(current.data) === JSON.stringify(data) && current.furthest === furthest)
      )
        return previous
      return previous.map((item) =>
        item.id === activeId
          ? { ...item, data: clone(data), furthest, updatedAt: new Date().toISOString() }
          : item,
      )
    })
  }, [data, activeId, furthest])
  useEffect(() => {
    if (!hydrated) return
    function restoreView() {
      const key = window.location.hash.slice(1)
      if (allowedViews.includes(key) && key !== view) navigate(key, { updateHistory: false })
    }
    restoreView()
    window.addEventListener('hashchange', restoreView)
    return () => {
      window.removeEventListener('hashchange', restoreView)
    }
  }, [hydrated, view, activeId])
  useEffect(() => {
    main.current?.focus({ preventScroll: true })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [view])
  useEffect(() => {
    if (view === 'home' && anchor) {
      document.getElementById(anchor)?.scrollIntoView({ behavior: 'smooth' })
      setAnchor(null)
    }
  }, [view, anchor])
  useEffect(() => {
    if (notice) {
      const timeout = setTimeout(() => setNotice(null), 4000)
      return () => clearTimeout(timeout)
    }
  }, [notice])

  function navigate(next, { updateHistory = true } = {}) {
    const plan = getNavigationPlan(next, { hasRecord: !!activeId })
    if (!plan) return
    if (analyzing && next !== 'analysis') setAnalyzing(false)
    if (plan.needsExample) {
      createRecord(exampleProfile(data.persona), 'Example', plan.index, updateHistory)
      setAnalyzing(plan.runAnalysis)
      if (plan.runAnalysis) setSource({ ...initialSource })
      notify('Opened an editable example. Start with your own CV or GitHub whenever you like.')
      return
    }
    setView(next)
    setError('')
    if (plan.index >= 0) setFurthest((value) => Math.max(value, plan.index))
    if (updateHistory) window.history.pushState({ view: next }, '', `#${next}`)
  }
  function createRecord(profile, kind, step, updateHistory = true) {
    const next = { ...clone(profile), slug: uniqueSlug(profile.slug, records) }
    const now = new Date().toISOString()
    const record = {
      id: window.crypto.randomUUID(),
      source: kind,
      createdAt: now,
      updatedAt: now,
      status: 'draft',
      data: next,
      furthest: step,
    }
    setRecords((previous) => [...previous, record])
    setActiveId(record.id)
    setData(next)
    setFurthest(step)
    setView(journeySteps[step][0])
    if (updateHistory) window.history.pushState({}, '', `#${journeySteps[step][0]}`)
    return record
  }
  async function analyze(nextSource) {
    setSource(nextSource)
    setError('')
    setPending(true)
    setAnalyzing(true)
    setView('analysis')
    window.history.pushState({ view: 'analysis' }, '', '#analysis')
    try {
      let cv = null
      let gh = null
      let aiNote = ''
      if (nextSource.path === 'resume') {
        if (!nextSource.fileObject) throw new Error('Choose your CV file again, then continue.')
        const text = await readFileText(nextSource.fileObject)
        if (text.trim().length < 30)
          throw new Error('No readable text was found in this file. It may be a scanned image. Try a text-based PDF or DOCX.')
        if (aiUsesLeft() > 0) {
          try {
            cv = await buildProfileFromCvWithAi(text)
            consumeAiUse()
            aiNote = 'Gemini built your starting point from your CV. Check every detail and make it yours.'
          } catch (failure) {
            aiNote =
              failure?.code === 'unavailable'
                ? 'AI is not set up on this site yet, so your CV was read directly.'
                : 'The AI could not read this CV, so it was read directly instead.'
          }
        } else {
          aiNote = 'Your 3 AI builds are used up, so your CV was read directly.'
        }
        if (!cv) cv = parseCv(text)
      }
      if (nextSource.username) gh = await fetchGithub(nextSource.username)
      const profile = mergeProfiles(cv, gh) || blankProfile()
      setPending(false)
      createRecord(profile, nextSource.path === 'github' ? 'GitHub' : 'CV', 2)
      if (aiNote) notify(aiNote)
    } catch (failure) {
      setPending(false)
      setAnalyzing(false)
      setView('source')
      window.history.pushState({ view: 'source' }, '', '#source')
      setError(failure?.message || 'Something went wrong while reading your source.')
    }
  }
  const completeAnalysis = useCallback(() => setAnalyzing(false), [])
  function useExample(profile) {
    createRecord(profile, 'Example', 3)
    setPreview(null)
    notify('Your starting point is ready. Make it your own.')
  }
  function editRecord(record) {
    setData(clone(record.data))
    setActiveId(record.id)
    setFurthest(record.status === 'published' ? 5 : Math.max(record.furthest || 3, 3))
    setPreview(null)
    setView('content')
    window.history.pushState({}, '', '#content')
  }
  function publish() {
    try {
      const publication = preparePublication(records, activeId, data)
      setRecords(publication.records)
      setData(publication.record.data)
      setError('')
      setFurthest(5)
      setPreview(null)
      setView('share')
      window.history.pushState({}, '', '#share')
      notify('Published. Your next chapter is saved in History.')
    } catch (failure) {
      setError(failure.message)
    }
  }
  function duplicate(record) {
    const now = new Date().toISOString()
    setRecords((previous) => [
      ...previous,
      {
        ...clone(record),
        id: window.crypto.randomUUID(),
        data: { ...clone(record.data), slug: uniqueSlug(`${record.data.slug}-copy`, previous) },
        status: 'draft',
        furthest: 3,
        createdAt: now,
        updatedAt: now,
      },
    ])
    notify('A fresh copy is waiting in History.')
  }
  const closePreview = useCallback(() => setPreview(null), [])
  const closeRemove = useCallback(() => setRemove(null), [])
  const activeRecord = records.find((item) => item.id === activeId)

  function startSource(path) {
    setSource({ ...initialSource, path })
    navigate('source')
  }
  function openSample(profile) {
    setPreview({ data: exampleProfile(profile.persona), sample: true })
  }
  function openSection(id) {
    navigate('home')
    setAnchor(id)
  }
  function changeTheme(value) {
    setTheme(value)
    notify(`${workspaceThemes.find((item) => item.id === value)?.name} · a fresh perspective.`)
  }
  function confirmRemove() {
    if (!remove) return
    setRecords((previous) => previous.filter((item) => item.id !== remove.id))
    if (activeId === remove.id) {
      setActiveId(null)
      setData(personaProfile())
      setFurthest(1)
    }
    setRemove(null)
    notify('Removed from this browser’s History.')
  }
  return {
    view,
    furthest,
    source,
    setSource,
    data,
    setData,
    records,
    activeId,
    activeRecord,
    theme,
    storageError,
    analyzing,
    pending,
    error,
    main,
    preview,
    setPreview,
    remove,
    setRemove,
    notice,
    setNotice,
    navigate,
    analyze,
    completeAnalysis,
    useExample,
    editRecord,
    publish,
    duplicate,
    closePreview,
    closeRemove,
    startSource,
    openSample,
    openSection,
    changeTheme,
    confirmRemove,
  }
}
