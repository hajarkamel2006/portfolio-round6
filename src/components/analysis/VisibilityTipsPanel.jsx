'use client'
import { useState } from 'react'
import { safeURL } from '../../lib/portfolio/validation.js'
import Icon from '../shared/Icon.jsx'
import { Badge, Field, Switch, inputClass } from '../shared/ui.jsx'

export default function VisibilityTipsPanel({ project, index, source, onUpdate }) {
  const [editing, setEditing] = useState(null)
  return (
    <article
      key={index}
      className={`rounded-xl border bg-white/80 p-5 transition duration-300 ${project.featured ? 'border-slate-200/80 shadow-sm' : 'border-slate-200/50 opacity-65'}`}
    >
      <div className="flex items-start gap-3">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-violet-50 text-[13px] font-semibold text-violet-500">
          0{index + 1}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="break-words text-[13px] font-semibold">{project.name}</h3>
          </div>
          <p className="mt-2 text-[11px] text-slate-400">{project.technology}</p>
          {source.path === 'github' && (
            <div className="mt-2 flex gap-3 text-[11px] text-slate-400">
              {typeof project.stars === 'number' && <span>{`${project.stars} stars`}</span>}
            </div>
          )}
        </div>
        <Switch
          label={`Feature ${project.name}`}
          checked={project.featured}
          onChange={(featured) => onUpdate({ featured })}
        />
      </div>
      <p className="mt-3 text-[13px] leading-6 text-slate-500">
        {project.description || ''}
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        {project.description.length < 60 && (
          <button
            onClick={() =>
              setEditing(editing === `${index}-description` ? null : `${index}-description`)
            }
            className="rounded-md bg-amber-50 px-2 py-1.5 text-[11px] font-medium text-amber-700 hover:bg-amber-100"
          >
            {project.description ? '+ Expand description' : '+ Add description'}
          </button>
        )}
        {!project.visual && (
          <button
            onClick={() => onUpdate({ visual: true })}
            className="rounded-md bg-violet-50 px-2 py-1.5 text-[11px] font-medium text-violet-600 hover:bg-violet-100"
          >
            + Add illustrated cover
          </button>
        )}
        {!safeURL(project.demo) && (
          <button
            onClick={() => setEditing(editing === `${index}-demo` ? null : `${index}-demo`)}
            className="rounded-md bg-blue-50 px-2 py-1.5 text-[11px] font-medium text-blue-600 hover:bg-blue-100"
          >
            + Add live link
          </button>
        )}
        {project.description.length >= 60 && project.visual && safeURL(project.demo) && (
          <Badge green>
            <Icon name="check" size={10} />
            Ready to shine
          </Badge>
        )}
        <button
          onClick={() => setEditing(editing === `${index}-all` ? null : `${index}-all`)}
          className="ml-auto text-[11px] font-medium text-slate-400 hover:text-violet-500"
        >
          Edit details
        </button>
      </div>
      {editing?.startsWith(`${index}-`) && (
        <div className="mt-4 grid gap-4 border-t border-slate-100 pt-4 animate-reveal">
          {(editing.endsWith('description') || editing.endsWith('all')) && (
            <Field label="Tell the story behind the work">
              <textarea
                rows={3}
                value={project.description}
                maxLength={2000}
                onChange={(event) => onUpdate({ description: event.target.value })}
                className={inputClass}
              />
            </Field>
          )}
          {(editing.endsWith('demo') || editing.endsWith('all')) && (
            <Field label="Live demo or case study URL">
              <input
                type="url"
                className={inputClass}
                placeholder="https://your-project.com"
                value={project.demo}
                maxLength={1000}
                onChange={(event) => onUpdate({ demo: event.target.value })}
              />
              {project.demo && !safeURL(project.demo) && (
                <span className="text-[12px] font-normal text-rose-500">
                  Use a full https:// or http:// URL.
                </span>
              )}
            </Field>
          )}
          <button
            onClick={() => setEditing(null)}
            className="w-fit text-[12px] font-semibold text-emerald-600"
          >
            Done · changes applied instantly
            <Icon name="check" size={12} />
          </button>
        </div>
      )}
    </article>
  )
}
