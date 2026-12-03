'use client'
import { useEffect, useState } from 'react'
import Icon from '../shared/Icon.jsx'
import { safeURL } from '../../lib/portfolio/validation.js'
import { Badge, Field, Switch, inputClass, panelClass } from '../shared/ui.jsx'
import useAiRewrite from '../../hooks/useAiRewrite.js'
import AiRewriteToolbar from './AiRewriteToolbar.jsx'
import SectionVisibilityToggles from './SectionVisibilityToggles.jsx'

export default function ContentEditorControls({ data, setData, focusProject = null, onContinue }) {
  const [tab, setTab] = useState(focusProject === null ? 'About you' : 'Your work')
  const { tone, setTone, busy, feedback, undo, rewrite, undoRewrite } = useAiRewrite(data, setData)
  const update = (event) => setData({ ...data, [event.target.name]: event.target.value })
  const projectUpdate = (index, patch) =>
    setData((current) => ({
      ...current,
      projects: current.projects.map((project, i) =>
        i === index ? { ...project, ...patch } : project,
      ),
    }))
  useEffect(() => {
    if (focusProject === null) return
    document
      .getElementById(`project-${focusProject}`)
      ?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }, [focusProject])
  return (
    <div data-reveal-group className="animate-reveal">
      <Badge>YOUR WORDS. YOUR WAY.</Badge>
      <h1 className="mt-3 text-3xl font-bold tracking-tight">Make it sound like you.</h1>
      <p className="mt-3 text-[15px] leading-7 text-slate-500">
        A starting point, not a script. Edit anything. Watch your story take shape.
      </p>
      <div className="mt-6 flex gap-1 rounded-lg bg-slate-100 p-1">
        {['About you', 'Your work', 'Background'].map((label) => (
          <button
            key={label}
            onClick={() => setTab(label)}
            className={`min-h-10 flex-1 rounded-md px-2 py-2 text-[13px] font-medium transition ${tab === label ? 'bg-white text-violet-600 shadow-sm' : 'text-slate-500 hover:bg-white/60'}`}
          >
            {label}
          </button>
        ))}
      </div>
      <div data-reveal-group className="mt-4 grid gap-4" key={tab}>
        {tab === 'About you' && (
          <div className={`${panelClass} grid gap-5 animate-reveal`}>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Full name">
                <input
                  className={inputClass}
                  name="name"
                  value={data.name}
                  onChange={update}
                  maxLength={100}
                  required
                />
              </Field>
              <Field label="Professional title">
                <input
                  className={inputClass}
                  name="title"
                  value={data.title}
                  onChange={update}
                  maxLength={120}
                  required
                />
              </Field>
            </div>
            <Field
              label="Public contact email"
              hint="Optional. This email will be visible on your published portfolio."
            >
              <input
                className={inputClass}
                type="email"
                name="email"
                value={data.email}
                onChange={update}
                maxLength={180}
              />
            </Field>
            <div className="rounded-xl border border-slate-200/80 bg-white/60 p-4" data-testid="details-block">
              <h3 className="mb-1 text-[13px] font-semibold">Details on your portfolio</h3>
              <p className="mb-3 text-[12px] text-slate-500">
                Optional details. Each one appears on your portfolio exactly as you type it.
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  ['location', 'Location', 'text', 40, 120],
                  ['phone', 'Phone', 'tel', 40, 40],
                  ['website', 'Website', 'text', 300, 300],
                  ['linkedin', 'LinkedIn', 'text', 300, 300],
                  ['github', 'GitHub profile', 'text', 300, 300],
                  ['languages', 'Languages', 'text', 200, 200],
                ].map(([name, label, type, , max]) => (
                  <Field key={name} label={label}>
                    <input
                      className={inputClass}
                      type={type}
                      name={name}
                      value={data[name] || ''}
                      onChange={update}
                      maxLength={max}
                    />
                  </Field>
                ))}
              </div>
            </div>
            <Field label="A little about you">
              <textarea
                rows={6}
                className={`${inputClass} ${undo?.index === null && feedback.includes('version ready') ? 'rewrite-flash' : ''}`}
                name="about"
                value={data.about}
                onChange={update}
                maxLength={3000}
              />
            </Field>
            <AiRewriteToolbar
              tone={tone}
              onToneChange={setTone}
              onRewrite={() => rewrite()}
              busy={busy === 'about'}
              disabled={busy !== null}
            />
            <Field label="Skills" hint="Separate each skill with a comma.">
              <textarea
                className={inputClass}
                rows={2}
                name="skills"
                value={data.skills}
                onChange={update}
                maxLength={1000}
              />
            </Field>
          </div>
        )}
        {tab === 'Your work' && (
          <>
            <p className="text-[13px] text-slate-500">Tell the story behind the work.</p>
            {data.projects.map((project, index) => (
              <div
                id={`project-${index}`}
                className={`${panelClass} grid gap-4 animate-reveal ${focusProject === index ? 'ring-1 ring-violet-200' : ''}`}
                key={index}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[12px] font-medium tracking-widest text-violet-500">
                    PROJECT 0{index + 1}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-[12px] text-slate-400">Show in portfolio</span>
                    <Switch
                      label={`Feature ${project.name}`}
                      checked={project.featured}
                      onChange={(value) => projectUpdate(index, { featured: value })}
                    />
                  </div>
                </div>
                <Field label="Project name">
                  <input
                    className={inputClass}
                    value={project.name}
                    onChange={(event) => projectUpdate(index, { name: event.target.value })}
                    maxLength={140}
                  />
                </Field>
                <Field label="What did you create?">
                  <textarea
                    className={`${inputClass} ${undo?.index === index && feedback.includes('version ready') ? 'rewrite-flash' : ''}`}
                    value={project.description}
                    onChange={(event) => projectUpdate(index, { description: event.target.value })}
                    rows={4}
                    maxLength={2000}
                  />
                </Field>
                <AiRewriteToolbar
                  project
                  tone={tone}
                  onToneChange={setTone}
                  onRewrite={() => rewrite(index)}
                  busy={busy === index}
                  disabled={busy !== null}
                />
                <Field label="Tools / skills used">
                  <input
                    className={inputClass}
                    value={project.technology}
                    onChange={(event) => projectUpdate(index, { technology: event.target.value })}
                    maxLength={200}
                  />
                </Field>
                <Field label="Live demo or case study URL">
                  <input
                    className={inputClass}
                    type="url"
                    value={project.demo}
                    onChange={(event) => projectUpdate(index, { demo: event.target.value })}
                    placeholder="https://your-project.com"
                    maxLength={1000}
                  />
                  {project.demo && !safeURL(project.demo) && (
                    <span className="text-[12px] font-normal text-rose-500">
                      Use a full http:// or https:// link.
                    </span>
                  )}
                </Field>
                <div className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-3">
                  <div>
                    <p className="text-[13px] font-medium text-slate-600">
                      Illustrated project cover
                    </p>
                    <p className="mt-1 text-[12px] text-slate-400">
                      A simple built-in visual, not a screenshot.
                    </p>
                  </div>
                  <Switch
                    label={`Illustrated cover for ${project.name}`}
                    checked={project.visual}
                    onChange={(value) => projectUpdate(index, { visual: value })}
                  />
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.description && (
                    <Badge green>
                      <Icon name="check" size={11} />
                      Description ready
                    </Badge>
                  )}
                  {project.visual && (
                    <Badge green>
                      <Icon name="check" size={11} />
                      Visual added
                    </Badge>
                  )}
                  {safeURL(project.demo) && (
                    <Badge green>
                      <Icon name="check" size={11} />
                      Link added
                    </Badge>
                  )}
                </div>
              </div>
            ))}
            <button
              disabled={data.projects.length >= 12}
              className="rounded-xl border border-dashed border-violet-200 p-4 text-[13px] font-medium text-violet-500 transition hover:bg-violet-50 disabled:opacity-40"
              onClick={() =>
                setData({
                  ...data,
                  projects: [
                    ...data.projects,
                    {
                      name: 'My next project',
                      description: '',
                      technology: '',
                      demo: '',
                      featured: true,
                      visual: false,
                    },
                  ],
                })
              }
            >
              + Add another project
            </button>
          </>
        )}
        {tab === 'Background' && (
          <div className={`${panelClass} grid gap-5 animate-reveal`}>
            <Field
              label="Experience"
              hint="Your work, internships, volunteering, or anything you’re proud of."
            >
              <textarea
                className={inputClass}
                name="experience"
                value={data.experience}
                onChange={update}
                rows={6}
                maxLength={3000}
              />
            </Field>
            <Field label="Degree or qualification">
              <input
                className={inputClass}
                name="education"
                value={data.education}
                onChange={update}
                maxLength={300}
              />
            </Field>
            <Field label="School and dates">
              <input
                className={inputClass}
                name="university"
                value={data.university}
                onChange={update}
                maxLength={300}
              />
            </Field>
          </div>
        )}
      </div>
      {feedback && (
        <div
          role="status"
          className="mt-4 flex items-center justify-between gap-3 rounded-lg border border-emerald-100 bg-emerald-50 p-3 text-[13px] text-emerald-700 animate-reveal"
        >
          <span>{feedback}</span>
          {undo && (
            <button onClick={undoRewrite} className="font-semibold underline">
              Undo
            </button>
          )}
        </div>
      )}
      <div className={`${panelClass} mt-4`}>
        <h3 className="mb-4 text-[13px] font-semibold">Make room for what matters.</h3>
        <SectionVisibilityToggles data={data} setData={setData} />
      </div>
      <div className="mt-6 flex justify-end">
        <button
          onClick={onContinue}
          className="inline-flex min-h-11 items-center gap-3 rounded-lg bg-violet-600 px-5 py-3 text-[13px] font-semibold text-white transition hover:bg-violet-700"
        >
          Find my look
          <Icon name="arrow" size={16} />
        </button>
      </div>
    </div>
  )
}
