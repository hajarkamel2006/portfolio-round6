'use client'
import { useEffect, useRef, useState } from 'react'
import { templates, templateNotes, motionsFor, motionLabels, resolveMotion, motionForTemplateSwitch, colors, colorClasses } from '../../data/themesAndBackgrounds.js'
import { availableSlug } from '../../lib/portfolio/experience.js'
import SectionVisibilityToggles from '../editor/SectionVisibilityToggles.jsx'
import BackgroundSwitcher from '../layout/BackgroundSwitcher.jsx'
import LivePortfolioRenderer from '../portfolio/LivePortfolioRenderer.jsx'
import Icon from '../shared/Icon.jsx'
import { Badge, Field, Spinner, buttonClass } from '../shared/ui.jsx'

function useLoop(ms) {
  const [tick, setTick] = useState(0)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = setInterval(() => setTick((value) => value + 1), ms)
    return () => clearInterval(timer)
  }, [ms])
  return tick
}

// Scales the whole portfolio page down so the card shows the complete design, not a crop.
function TemplateThumb({ data }) {
  const wrap = useRef(null)
  const inner = useRef(null)
  const [box, setBox] = useState({ scale: 0.4, left: 0, height: 280 })
  useEffect(() => {
    function measure() {
      if (!wrap.current || !inner.current) return
      const width = wrap.current.clientWidth
      const height = Math.round(width * 1.1)
      const full = inner.current.offsetHeight || 1
      const scale = Math.min(width / inner.current.offsetWidth, height / full)
      setBox({ scale, height, left: Math.max(0, (width - inner.current.offsetWidth * scale) / 2) })
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(wrap.current)
    observer.observe(inner.current)
    return () => observer.disconnect()
  }, [])
  return (
    <div ref={wrap} className="tthumb" style={{ height: box.height }} data-testid="template-thumb">
      <div
        ref={inner}
        className="tthumb-inner"
        style={{ transform: `scale(${box.scale})`, left: box.left }}
      >
        <LivePortfolioRenderer data={data} compact />
      </div>
    </div>
  )
}

function MotionPicker({ data, setData }) {
  const template = data.template || 'Modern'
  const current = resolveMotion(template, data.motion)
  const tick = useLoop(3600)
  return (
    <div className="rounded-xl border border-slate-200/80 bg-white/80 p-5" data-testid="motion-picker">
      <span className="paper-label-ui">MOTION</span>
      <h2 className="mt-2 text-[15px] font-semibold tracking-normal">How should it move?</h2>
      <p className="mt-1 text-[12px] text-slate-500">
        {`Each look has its own motion. Pick one for ${template}.`}
      </p>
      <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {motionsFor(template).map(({ id, note }) => (
          <button
            key={id}
            aria-pressed={current === id}
            data-testid={`motion-${id.toLowerCase()}`}
            onClick={() => setData({ ...data, motion: id })}
            className={`rounded-lg border bg-white p-3 text-left transition ${current === id ? 'border-violet-400 ring-1 ring-violet-200' : 'border-slate-200'}`}
          >
            <div
              key={`${template}-${id}-${tick}`}
              aria-hidden="true"
              className={`mdemo mt-${template} motion-${id.toLowerCase()}${id === 'Calm' ? '' : ' pg-m'}`}
            >
              <span className="deco deco-1" />
              <span className="deco deco-2" />
              <span className="deco deco-3" />
              <div className="paper-heading">
                <span className="avatar" />
                <h3 />
              </div>
              <div className="paper-divider" />
              <section>
                <span className="paper-label" />
              </section>
              <div className="skill-tags">
                <span />
                <span />
                <span />
                <span />
              </div>
              <div className="project-grid">
                <div className="mini-project" />
                <div className="mini-project" />
              </div>
            </div>
            <div className="mt-3 text-[13px] font-semibold">{motionLabels[id]}</div>
            <p className="mt-1 text-[13px] text-slate-500">{note}</p>
          </button>
        ))}
      </div>
    </div>
  )
}

export default function CustomizePublishView({
  data,
  setData,
  records,
  currentId,
  onPublish,
  error,
}) {
  const [checking, setChecking] = useState(false)
  const slugs = records
    .filter((record) => record.id !== currentId)
    .map((record) => record.data.slug)
    .join(',')
  useEffect(() => {
    setChecking(true)
    const timer = setTimeout(() => setChecking(false), 400)
    return () => clearTimeout(timer)
  }, [data.slug, slugs])
  const available = availableSlug(data.slug, records, currentId)
  return (
    <div data-reveal-group className="animate-reveal">
      <Badge>THE FINISHING TOUCHES</Badge>
      <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#172748]">
        A look that feels like you.
      </h1>
      <p className="mt-3 text-[15px] leading-7 text-slate-500">
        A few thoughtful choices. A portfolio that’s unmistakably yours.
      </p>
      <div data-reveal-group className="mt-6 grid gap-4">
        <div className="rounded-xl border border-slate-200/80 bg-white/80 p-5" data-testid="template-picker">
          <span className="paper-label-ui">TEMPLATES</span>
          <h2 className="mt-2 text-[15px] font-semibold tracking-normal">
            Six starting looks. One is yours.
          </h2>
          <p className="mt-1 text-[12px] text-slate-500">
            Every look keeps your words, your colors, and every detail you added.
          </p>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {templates.map((template) => (
              <button
                key={template}
                aria-pressed={data.template === template}
                aria-label={`Preview of ${template}`}
                data-testid={`template-${template.toLowerCase()}`}
                onClick={() => setData({ ...data, template, motion: motionForTemplateSwitch(data.template || 'Modern', data.motion, template) })}
                className={`overflow-hidden rounded-lg border bg-white text-left transition hover:-translate-y-1 ${data.template === template ? 'border-violet-400 ring-1 ring-violet-200' : 'border-slate-200'}`}
              >
                <TemplateThumb data={{ ...data, template, motion: 'Calm' }} />
                <div className="px-3 py-3 text-[13px]">
                  <div className="flex items-center justify-between font-semibold">
                    {template}
                    {data.template === template && (
                      <span className="text-violet-500">
                        <Icon name="check" size={12} />
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-[13px] font-normal text-slate-500">
                    {templateNotes[template]}
                  </p>
                </div>
              </button>
            ))}
          </div>
          <div className="mt-5 flex items-center justify-between">
            <h3 className="text-[13px] font-medium text-slate-500">Your signature color</h3>
            <div className="flex gap-3">
              {colors.map((color) => (
                <button
                  key={color}
                  aria-label={`${color} accent`}
                  aria-pressed={data.color === color}
                  onClick={() => setData({ ...data, color })}
                  className={`flex h-7 w-7 items-center justify-center rounded-full text-white transition hover:scale-110 ${colorClasses[color]} ${data.color === color ? 'ring-2 ring-slate-300 ring-offset-2' : ''}`}
                >
                  {data.color === color && <Icon name="check" size={13} />}
                </button>
              ))}
            </div>
          </div>
        </div>
        <MotionPicker data={data} setData={setData} />
        <BackgroundSwitcher
          value={data.canvas || 'cream'}
          onChange={(canvas) => setData({ ...data, canvas })}
        />
        <div className="rounded-xl border border-slate-200/80 bg-white/80 p-5">
          <h3 className="mb-4 text-[13px] font-semibold">Your sections</h3>
          <SectionVisibilityToggles data={data} setData={setData} />
        </div>
        <div className="rounded-xl border border-slate-200/80 bg-white/80 p-5">
          <Field
            label="Choose your portfolio name"
            hint="This preview name is checked against portfolios saved in this browser."
          >
            <div className="flex overflow-hidden rounded-lg border border-slate-200">
              <span className="bg-slate-50 px-3 py-3 text-[12px] text-slate-400">
                portfoliogenie.app/
              </span>
              <input
                aria-label="Portfolio URL slug"
                value={data.slug}
                maxLength={48}
                onChange={(event) =>
                  setData({
                    ...data,
                    slug: event.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ''),
                  })
                }
                className="min-w-0 flex-1 bg-white px-3 py-3 text-[13px] outline-none"
              />
            </div>
          </Field>
          <div
            role="status"
            className={`mt-3 flex items-center gap-2 text-[12px] ${checking ? 'text-slate-400' : available ? 'text-emerald-600' : 'text-rose-500'}`}
          >
            {checking ? <Spinner small /> : available ? <Icon name="check" size={12} /> : null}
            {checking
              ? 'Checking your name…'
              : available
                ? 'Available in your workspace. Make it yours.'
                : 'Use 3–48 characters, or try a different name if this one is taken.'}
          </div>
          <p className="mt-3 text-[11px] leading-5 text-slate-400">
            Preview address only. Your working share link uses this app’s real address and includes
            a portable snapshot.
          </p>
        </div>
        <div className="rounded-xl border border-emerald-100 bg-emerald-50/60 p-4">
          <p className="flex items-center gap-2 text-[13px] font-semibold text-emerald-800">
            <Icon name="shield" size={17} />
            No account. No friction. Just your next chapter.
          </p>
          <p className="mt-2 text-[12px] leading-6 text-emerald-700/80">
            Saved in this browser’s History. Anyone with your copied snapshot link can see your
            visible portfolio content. Don’t include private information.
          </p>
        </div>
        {error && (
          <p role="alert" className="rounded-lg bg-rose-50 p-3 text-[13px] text-rose-600">
            {error}
          </p>
        )}
        <button
          disabled={checking || !available || !data.name.trim() || !data.title.trim()}
          className={`${buttonClass} w-full`}
          onClick={onPublish}
        >
          <Icon name="sparkle" size={17} />
          Publish my portfolio
          <Icon name="arrow" size={16} />
        </button>
      </div>
    </div>
  )
}
