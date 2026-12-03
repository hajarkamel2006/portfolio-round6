'use client'
import { tones } from '../../lib/portfolio/demo.js'
import Icon from '../shared/Icon.jsx'
import { Spinner } from '../shared/ui.jsx'

// Both bio rewriting and project improvements use this one tone/action control.
export default function AiRewriteToolbar({
  tone,
  onToneChange,
  onRewrite,
  busy = false,
  disabled = false,
  project = false,
}) {
  // Disabled: writing suggestions are not allowed to add facts the user did not provide.
  return null
  // eslint-disable-next-line no-unreachable
  if (project)
    return (
      <div className="flex flex-wrap items-center gap-3">
        <select
          aria-label="Project writing style"
          value={tone}
          onChange={(event) => onToneChange(event.target.value)}
          className="max-w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-violet-600"
        >
          {tones.map((style) => (
            <option key={style} value={style}>
              {style}
            </option>
          ))}
        </select>
        <button
          type="button"
          disabled={disabled}
          onClick={onRewrite}
          className="flex items-center gap-2 text-[13px] font-semibold text-violet-600 disabled:opacity-50"
        >
          {busy ? <Spinner small /> : <Icon name="sparkle" size={14} />}
          {busy ? 'Polishing your description…' : 'Improve description'}
        </button>
        <span className="text-[10px] text-slate-400">DEMO AI</span>
      </div>
    )

  return (
    <div className="rounded-lg border border-violet-100 bg-violet-50/50 p-4">
      <div className="flex items-center gap-2 text-[13px] font-semibold text-violet-700">
        <Icon name="sparkle" size={16} />
        Find your voice
        <span className="ml-auto rounded bg-white px-2 py-1 text-[10px] font-normal text-violet-400">
          DEMO AI
        </span>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {tones.map((style) => (
          <button
            type="button"
            key={style}
            aria-pressed={tone === style}
            onClick={() => onToneChange(style)}
            className={`rounded-md border px-3 py-2 text-[12px] transition ${tone === style ? 'border-violet-400 bg-white text-violet-700' : 'border-transparent text-slate-500 hover:bg-white'}`}
          >
            {style}
          </button>
        ))}
      </div>
      <button
        type="button"
        disabled={disabled}
        onClick={onRewrite}
        className="mt-3 flex items-center gap-2 text-[13px] font-semibold text-violet-600 disabled:opacity-50"
      >
        {busy ? <Spinner small /> : <Icon name="sparkle" size={14} />}
        {busy ? 'Finding the right words…' : 'Rewrite my bio'}
      </button>
      <p className="mt-3 text-[12px] leading-5 text-violet-700/60">
        Uses local sample writing, tailored to your name, title, and skills. No external AI service
        or data sharing.
      </p>
    </div>
  )
}
