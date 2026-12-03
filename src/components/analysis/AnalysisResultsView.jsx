'use client'
import { useState } from 'react'
import { completeness } from '../../lib/portfolio/experience.js'
import Icon from '../shared/Icon.jsx'
import { Badge, buttonClass, inputClass } from '../shared/ui.jsx'
import VisibilityTipsPanel from './VisibilityTipsPanel.jsx'

export default function AnalysisResultsView({ data, setData, source, onContinue }) {
  const [skill, setSkill] = useState('')
  const skills = data.skills
    .split(',')
    .map((value) => value.trim())
    .filter(Boolean)
    .filter((value, index, list) => list.findIndex((v) => v.toLowerCase() === value.toLowerCase()) === index)
  const score = completeness(data)
  function updateProject(index, patch) {
    setData({
      ...data,
      projects: data.projects.map((project, i) =>
        i === index ? { ...project, ...patch } : project,
      ),
    })
  }
  function addSkill(event) {
    event.preventDefault()
    if (skill.trim() && !skills.some((item) => item.toLowerCase() === skill.trim().toLowerCase()))
      setData({ ...data, skills: [...skills, skill.trim().slice(0, 40)].slice(0, 25).join(', ') })
    setSkill('')
  }
  return (
    <div data-reveal-group className="animate-reveal">
      <Badge green>
        <Icon name="check" size={12} />
        YOUR STARTING POINT IS READY
      </Badge>
      <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#172748]">
        Look at everything you bring.
      </h1>
      <p className="mt-3 text-[15px] leading-7 text-slate-500">
        Your story, organized. Choose your strongest work and give the little details some love.
      </p>
      <div className="mt-5 flex items-center justify-between gap-4 rounded-xl border border-violet-100 bg-violet-50/60 p-5">
        <div>
          <h2 className="text-[13px] font-semibold tracking-normal text-violet-800">
            A little polish goes a long way.
          </h2>
          <p className="mt-2 text-[12px] text-violet-500">
            Fix the tips below and watch your completeness grow.
          </p>
        </div>
        <strong
          key={score}
          className="text-3xl font-semibold tracking-tight text-violet-500 animate-reveal"
        >
          {score}%
        </strong>
      </div>
      <div className="mt-4 rounded-xl border border-slate-200/80 bg-white/80 p-5">
        <div className="flex justify-between">
          <h2 className="text-[15px] font-semibold tracking-normal">Your toolkit</h2>
          <span className="text-[12px] text-slate-400">{`${skills.length} skills`}</span>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {skills.map((item) => (
            <span
              key={item}
              className="inline-flex items-center gap-2 rounded-md bg-violet-50 px-2.5 py-1.5 text-[12px] text-violet-600"
            >
              {item}
              <button
                aria-label={`Remove skill ${item}`}
                onClick={() =>
                  setData({ ...data, skills: skills.filter((value) => value.toLowerCase() !== item.toLowerCase()).join(', ') })
                }
                className="rounded p-0.5 hover:bg-violet-200"
              >
                <Icon name="close" size={10} />
              </button>
            </span>
          ))}
        </div>
        <form onSubmit={addSkill} className="mt-4 flex gap-2">
          <input
            aria-label="Add a skill"
            className={`${inputClass} py-2 text-[13px]`}
            value={skill}
            onChange={(event) => setSkill(event.target.value)}
            placeholder="Add another skill…"
            maxLength={40}
          />
          <button
            disabled={!skill.trim()}
            className="rounded-lg border border-violet-200 px-4 text-[13px] font-medium text-violet-600 hover:bg-violet-50 disabled:opacity-40"
          >
            Add
          </button>
        </form>
        <div className="mt-5 grid gap-4 border-t border-slate-100 pt-4 text-[13px] sm:grid-cols-2">
          <div>
            <span className="text-[11px] font-medium tracking-widest text-slate-400">
              EXPERIENCE
            </span>
            <p className="mt-2 leading-6 text-slate-600" dir="auto">{data.experience.split('\n')[0] || '—'}</p>
          </div>
          <div>
            <span className="text-[11px] font-medium tracking-widest text-slate-400">EDUCATION</span>
            <p className="mt-2 leading-6 text-slate-600">
              <span dir="auto">{data.education || '—'}</span>
              <br />
              <span dir="auto">{data.university}</span>
            </p>
          </div>
        </div>
      </div>
      <div className="mt-7 flex items-center justify-between">
        <h2 className="text-base font-semibold tracking-tight">Your work, as found.</h2>
        <span className="text-[12px] text-slate-400">
          {`${data.projects.filter((project) => project.featured).length} selected`}
        </span>
      </div>
      <p className="mt-2 text-[12px] leading-6 text-slate-400">
        These come straight from your CV or GitHub. You decide which ones appear.
      </p>
      <div data-reveal-group className="mt-4 grid gap-4">
        {data.projects.map((project, index) => (
          <VisibilityTipsPanel
            key={index}
            project={project}
            index={index}
            source={source}
            onUpdate={(patch) => updateProject(index, patch)}
          />
        ))}
      </div>
      <div className="mt-6 flex justify-end">
        <button className={buttonClass} onClick={onContinue}>
          Make it sound like me
          <Icon name="arrow" size={16} />
        </button>
      </div>
    </div>
  )
}
