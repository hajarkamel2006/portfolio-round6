'use client'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import LivePortfolioRenderer from './LivePortfolioRenderer.jsx'
import Icon from '../shared/Icon.jsx'
import { Brand, buttonClass, secondaryClass } from '../shared/ui.jsx'
import useScrollReveal from '../../hooks/useScrollReveal.js'
import { PrefsButtons } from '../shared/Prefs.jsx'
import WorkspaceBackground from '../layout/WorkspaceBackground.jsx'

export default function PublicPortfolio({ data, example = false }) {
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState('')
  const motionRoot = useRef(null)
  useScrollReveal(motionRoot)
  useEffect(() => {
    if (copied) {
      const timer = setTimeout(() => setCopied(false), 2500)
      return () => clearTimeout(timer)
    }
  }, [copied])
  async function copy() {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setError('')
    } catch {
      setError('Clipboard access is blocked. You can copy the link from your address bar.')
    }
  }
  return (
    <div ref={motionRoot} className="motion-app relative isolate min-h-screen">
      <WorkspaceBackground theme="aurora" />
      <header className="navbar-arrive no-print border-b border-slate-200 bg-white">
        <div className="mx-auto flex min-h-20 max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-4">
          <Brand dark />
          <div className="flex flex-wrap items-center gap-3">
            <PrefsButtons />
            <button
              className="hidden text-[13px] text-slate-500 sm:block"
              onClick={() => window.print()}
            >
              Print / Save PDF
            </button>
            {!example && (
              <button className={secondaryClass} onClick={copy}>
                <Icon name={copied ? 'check' : 'layers'} size={14} />
                {copied ? 'Copied!' : 'Copy link'}
              </button>
            )}
            <Link className={buttonClass} href="/studio">
              {example ? 'Make one like this' : 'Create your own'}
              <Icon name="arrow" size={14} />
            </Link>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-3 py-8 sm:px-6 sm:py-12">
        {example && (
          <div className="no-print mb-6 text-center">
            <span className="text-[11px] font-semibold tracking-[.18em] text-violet-500">
              A LITTLE INSPIRATION FOR YOUR NEXT CHAPTER
            </span>
            <p className="mt-2 text-[13px] leading-6 text-slate-400">
              A sample of what you could create. Your story will make it yours.
            </p>
          </div>
        )}
        {error && (
          <p
            role="alert"
            className="no-print mb-4 rounded-lg bg-amber-50 p-3 text-[13px] text-amber-700"
          >
            {error}
          </p>
        )}
        <div className="public-paper overflow-hidden rounded-xl border border-slate-200/60 bg-white shadow-lg shadow-slate-200/60">
          <LivePortfolioRenderer data={data} />
        </div>
        <div className="no-print mt-6 flex flex-wrap items-center justify-center gap-4 text-[12px] text-slate-400">
          <span>Made with PortfolioGenie</span>
          <span>·</span>
          <button onClick={() => window.print()} className="hover:text-violet-600">
            Save as PDF
          </button>
          <span>·</span>
          <Link className="hover:text-violet-600" href="/">
            Your next chapter starts here.
          </Link>
        </div>
      </main>
    </div>
  )
}
