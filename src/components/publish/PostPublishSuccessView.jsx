'use client'
import { useEffect, useState } from 'react'
import { shareURL } from '../../lib/portfolio/experience.js'
import Icon from '../shared/Icon.jsx'
import { Badge, buttonClass, secondaryClass } from '../shared/ui.jsx'

export default function PostPublishSuccessView({ record, onView, onEdit, navigate }) {
  const [url, setURL] = useState('')
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState('')
  const [guide, setGuide] = useState(null)
  useEffect(() => {
    try {
      setURL(shareURL(record, window.location.origin))
    } catch (failure) {
      setError(failure.message)
    }
  }, [record])
  useEffect(() => {
    if (copied) {
      const timer = setTimeout(() => setCopied(false), 2500)
      return () => clearTimeout(timer)
    }
  }, [copied])
  async function copy() {
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setError('')
    } catch {
      setError('Clipboard access is blocked. Select the link below and copy it manually.')
    }
  }
  return (
    <section data-reveal-group className="mx-auto max-w-2xl px-5 py-12 text-center animate-reveal">
      <div className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50 text-emerald-500">
        <span className="absolute -inset-2 rounded-full border border-emerald-200/70" />
        <Icon name="check" size={34} />
        <span className="absolute -top-2 -right-4 text-violet-400">
          <Icon name="sparkle" size={23} />
        </span>
      </div>
      <div className="mt-7">
        <Badge green>HELLO, NEXT CHAPTER.</Badge>
      </div>
      <h1 className="mt-4 text-4xl font-bold tracking-tight text-[#172748]">
        You’re ready to be seen.
      </h1>
      <p className="mx-auto mt-4 max-w-sm text-[15px] leading-7 text-slate-500">
        Your work. Your words. Your very own portfolio.
        <br />
        Here’s to whatever comes next.
      </p>
      <div className="mt-7 rounded-xl border border-slate-200/80 bg-white/85 p-5 text-left shadow-sm">
        <label
          htmlFor="share-link"
          className="text-[11px] font-semibold tracking-widest text-slate-400"
        >
          YOUR WORKING SHARE LINK · /{record.data.slug}
        </label>
        <div className="mt-3 flex gap-2">
          <input
            id="share-link"
            readOnly
            value={url}
            onFocus={(event) => event.target.select()}
            className="min-w-0 flex-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-3 text-[13px] text-slate-500"
          />
          <button onClick={copy} disabled={!url} className={buttonClass}>
            <Icon name={copied ? 'check' : 'layers'} size={14} />
            {copied ? 'Copied!' : 'Copy link'}
          </button>
        </div>
        {error && (
          <p role="alert" className="mt-3 text-[13px] leading-6 text-amber-600">
            {error}
          </p>
        )}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={() => onView(record)}
            className="flex items-center gap-2 text-[13px] font-semibold text-violet-500"
          >
            Open your portfolio
            <Icon name="external" size={12} />
          </button>
          <a
            href={url || undefined}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex items-center gap-2 text-[12px] text-slate-400 hover:text-violet-600 ${!url ? 'pointer-events-none opacity-50' : ''}`}
          >
            Open in a new tab
            <Icon name="external" size={11} />
          </a>
        </div>
      </div>
      <p className="mt-5 flex items-center justify-center gap-2 text-[12px] font-medium text-emerald-600">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
        Auto-Sync Active · live views in this browser
      </p>
      <p className="mx-auto mt-2 max-w-md text-[11px] leading-6 text-slate-400">
        Copied links are portable snapshots. They work on other devices, but won’t receive later
        edits automatically. Copy a new link after updating.
      </p>
      <h2 className="mt-8 text-[15px] font-semibold tracking-normal">Let good work open new doors.</h2>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <button
          onClick={() => setGuide(guide === 'resume' ? null : 'resume')}
          className={`${secondaryClass} flex-col bg-white/70 py-5`}
        >
          <Icon name="file" size={20} />
          Add to your resume
        </button>
        <button
          onClick={() => setGuide(guide === 'linkedin' ? null : 'linkedin')}
          className={`${secondaryClass} flex-col bg-white/70 py-5`}
        >
          <span className="flex h-5 w-5 items-center justify-center rounded bg-[#0a66c2] text-[13px] font-bold text-white">
            in
          </span>
          Share on LinkedIn
        </button>
      </div>
      {guide && (
        <div className="mt-3 rounded-xl border border-violet-100 bg-white/70 p-5 text-left text-[13px] leading-7 text-slate-500 animate-reveal">
          {guide === 'resume' ? (
            <>
              <h3 className="font-semibold text-slate-700">A small link. A big introduction.</h3>
              <p className="mt-2">
                Add “View my portfolio” next to your email in your resume. Select that text and
                insert your copied link as a hyperlink, then export your resume as a PDF. This keeps
                long snapshot links tidy.
              </p>
              <button onClick={copy} className="mt-3 font-semibold text-violet-500">
                {copied ? 'Copied!' : 'Copy portfolio link'}
              </button>
            </>
          ) : (
            <>
              <h3 className="font-semibold text-slate-700">
                Give your work a place on your profile.
              </h3>
              <p className="mt-2">
                Open LinkedIn → Add profile section → Recommended → Add featured → Add a link. Paste
                your snapshot link and add a short introduction.
              </p>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-2 font-semibold text-violet-500"
              >
                Share a post instead
                <Icon name="external" size={12} />
              </a>
              <p className="mt-2 text-[11px] text-slate-400">
                Snapshot links can be long. LinkedIn may limit link length; a hosted short-link
                service is needed for a permanent short address.
              </p>
            </>
          )}
        </div>
      )}
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <a
          className={secondaryClass}
          href={`mailto:?subject=${encodeURIComponent(`${record.data.name} — my portfolio`)}&body=${encodeURIComponent(`Here is my work and a little about me: ${url}`)}`}
        >
          <Icon name="mail" size={14} />
          Share by email
        </a>
        <button onClick={onEdit} className={secondaryClass}>
          Keep making it yours
          <Icon name="arrow" size={14} />
        </button>
        <button
          onClick={() => navigate('history')}
          className="text-[13px] font-medium text-violet-500"
        >
          See my History
        </button>
      </div>
    </section>
  )
}
