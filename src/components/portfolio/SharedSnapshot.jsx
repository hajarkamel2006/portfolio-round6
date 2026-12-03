'use client'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { decodeShare, readHistory, shareURL } from '@/lib/portfolio/experience'
import LivePortfolioRenderer from './LivePortfolioRenderer.jsx'
import Icon from '../shared/Icon.jsx'
import { Brand, buttonClass, secondaryClass } from '../shared/ui.jsx'
import useScrollReveal from '../../hooks/useScrollReveal.js'
import { PrefsButtons } from '../shared/Prefs.jsx'
import WorkspaceBackground from '../layout/WorkspaceBackground.jsx'

export default function SharedSnapshot() {
  const [portfolio, setPortfolio] = useState(null)
  const [error, setError] = useState('')
  const [feedback, setFeedback] = useState('')
  const motionRoot = useRef(null)
  useScrollReveal(motionRoot)
  useEffect(() => {
    function load() {
      try {
        const snapshot = decodeShare(
          new URLSearchParams(window.location.hash.slice(1)).get('portfolio'),
        )
        let record = null
        try {
          record = readHistory(window.localStorage).find(
            (item) => item.id === snapshot.id && item.status === 'published',
          )
        } catch {}
        setPortfolio(record || snapshot)
        setError('')
      } catch (failure) {
        setError(failure.message)
      }
    }
    load()
    window.addEventListener('hashchange', load)
    window.addEventListener('storage', load)
    return () => {
      window.removeEventListener('hashchange', load)
      window.removeEventListener('storage', load)
    }
  }, [])
  async function copy() {
    try {
      await navigator.clipboard.writeText(shareURL(portfolio, window.location.origin))
      setFeedback('Current snapshot copied.')
    } catch {
      setFeedback('Clipboard access is blocked. Copy this page’s address from your browser.')
    }
  }
  return (
    <div ref={motionRoot} className="motion-app relative isolate min-h-screen">
      <WorkspaceBackground theme={portfolio?.data.canvas || 'aurora'} />
      <header className="navbar-arrive no-print border-b border-slate-200/70 bg-white/80">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-5">
          <Brand dark />
          <div className="flex flex-wrap gap-2">
            <PrefsButtons />
            <button onClick={() => window.print()} className={secondaryClass}>
              <Icon name="file" size={14} />
              <span className="hidden sm:inline">Print / Save PDF</span>
            </button>
            {portfolio && (
              <button onClick={copy} className={secondaryClass}>
                <Icon name="layers" size={14} />
                Copy link
              </button>
            )}
            <Link href="/studio" className={buttonClass}>
              Create your own
              <Icon name="arrow" size={14} />
            </Link>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-3 py-8 sm:px-6 sm:py-12">
        {error ? (
          <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
            <h1 className="text-2xl font-semibold tracking-tight">
              This chapter is missing a page.
            </h1>
            <p role="alert" className="mt-4 text-[13px] leading-7 text-slate-400">
              {error}
            </p>
            <Link href="/" className="mt-6 inline-flex text-[13px] font-semibold text-violet-500">
              Back to PortfolioGenie →
            </Link>
          </div>
        ) : portfolio ? (
          <>
            <p className="no-print mb-5 text-center text-[11px] tracking-widest text-slate-400">
              A LITTLE ABOUT {portfolio.data.name.toUpperCase()}
            </p>
            <div className="public-paper overflow-hidden rounded-xl border border-slate-200/70 bg-white shadow-xl shadow-slate-200/30 animate-reveal">
              <LivePortfolioRenderer data={portfolio.data} />
            </div>
          </>
        ) : (
          <p className="py-16 text-center text-[15px] text-slate-400">Opening your next chapter…</p>
        )}
        {feedback && (
          <p role="status" className="no-print mt-5 text-center text-[13px] text-violet-500">
            {feedback}
          </p>
        )}
        <footer className="no-print mt-7 text-center text-[12px] leading-6 text-slate-400">
          Made with PortfolioGenie · Shareable snapshot
          <br />
          <Link href="/" className="text-violet-500 hover:underline">
            Your next chapter starts here.
          </Link>
        </footer>
      </main>
    </div>
  )
}
