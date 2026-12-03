'use client'
import { useEffect, useState } from 'react'
import Icon from '../shared/Icon.jsx'
import { Spinner } from '../shared/ui.jsx'

const milestones = [
  'Reading source data…',
  'Discovering skills, experience & education…',
  'Ranking top projects…',
  'Checking portfolio completeness…',
]
export default function AnalysisLoadingScreen({ source, onComplete, pending = false }) {
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    const timer = setInterval(() => setProgress((value) => Math.min(value + 4, pending ? 90 : 100)), 90)
    return () => clearInterval(timer)
  }, [pending])
  useEffect(() => {
    if (progress < 100) return
    const timer = setTimeout(onComplete, 400)
    return () => clearTimeout(timer)
  }, [progress, onComplete])
  return (
    <div className="mx-auto max-w-md py-12 text-center animate-reveal">
      <span className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-violet-100 text-violet-500">
        <span className="absolute inset-0 animate-ping rounded-3xl bg-violet-100 opacity-30" />
        <Icon name="sparkle" size={33} />
      </span>
      <h1 className="mt-8 text-3xl font-bold tracking-tight">Finding the magic in your story.</h1>
      <p className="mt-3 text-[15px] leading-7 text-slate-500">
        A little structure for everything you bring to the table.
      </p>
      <p className="mt-3 truncate text-[13px] text-violet-500">
        {source.file?.name || (source.username ? `@${source.username}` : 'Your example profile')}
      </p>
      <div
        className="mt-8 h-1.5 overflow-hidden rounded-full bg-slate-100"
        role="progressbar"
        aria-label="Reading your source"
        aria-valuenow={progress}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="h-full rounded-full bg-violet-500 transition-all duration-200"
          style={{ width: `${progress}%` }}
        />
      </div>
      <div className="mt-6 grid gap-4 text-left">
        {milestones.map((label, index) => (
          <div
            className={`flex items-center gap-3 text-[13px] transition-colors ${progress >= (index + 1) * 25 ? 'text-slate-600' : 'text-slate-300'}`}
            key={label}
          >
            {progress >= (index + 1) * 25 ? (
              <span className="text-emerald-500">
                <Icon name="check" size={16} />
              </span>
            ) : Math.floor(progress / 25) === index ? (
              <span className="text-violet-400">
                <Spinner small />
              </span>
            ) : (
              <span className="h-4 w-4 rounded-full border border-slate-200" />
            )}
            {label}
          </div>
        ))}
      </div>
      <p className="mt-8 text-[12px] leading-5 text-slate-400">
        We only use what is in your CV or public GitHub profile.
        <br />
        Nothing is added that you did not provide.
      </p>
    </div>
  )
}
