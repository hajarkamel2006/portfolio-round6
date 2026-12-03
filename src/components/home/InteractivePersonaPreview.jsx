'use client'
import { useState } from 'react'
import { personas, personaProfile } from '../../data/samplePortfolios.js'
import Icon from '../shared/Icon.jsx'
import LivePortfolioRenderer from '../portfolio/LivePortfolioRenderer.jsx'

export default function InteractivePersonaPreview({ onSample }) {
  const [persona, setPersona] = useState('Developer')
  return (
    <div className="relative mx-auto w-full max-w-[470px] lg:pt-1">
      <div className="mb-5 flex items-center justify-between">
        <span className="text-[10px] font-semibold tracking-[.16em] text-slate-400">
          YOUR POTENTIAL, ON A PAGE
        </span>
        <span className="flex items-center gap-1.5 text-[10px] text-emerald-600">
          <span className="h-1 w-1 rounded-full bg-emerald-500" />
          LIVE SAMPLE
        </span>
      </div>
      <div className="mb-4 flex gap-1 rounded-lg border border-slate-200/70 bg-white/60 p-1">
        {personas.map((item) => (
          <button
            key={item}
            aria-pressed={persona === item}
            onClick={() => setPersona(item)}
            className={`flex-1 rounded-md px-2 py-2 text-[12px] font-medium transition ${persona === item ? 'bg-white text-violet-600 shadow-sm' : 'text-slate-400 hover:text-violet-600'}`}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="relative">
        <div className="absolute -inset-5 rounded-[40px] bg-violet-200/20 blur-2xl" />
        <div className="relative overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-2xl shadow-[#3d32691a] transition-transform duration-500 hover:-translate-y-1">
          <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50 px-4 py-2.5">
            <span className="flex gap-1">
              <i className="h-1.5 w-1.5 rounded-full bg-[#deb7ad]" />
              <i className="h-1.5 w-1.5 rounded-full bg-[#e7d2a3]" />
              <i className="h-1.5 w-1.5 rounded-full bg-[#b1cfba]" />
            </span>
            <span className="text-[10px] text-slate-400">a-little-about-me.portfolio</span>
            <Icon name="shield" size={11} />
          </div>
          <div key={persona} className="animate-reveal">
            <LivePortfolioRenderer compact data={personaProfile(persona)} />
          </div>
        </div>
        <div className="absolute -right-3 -bottom-3 hidden items-center gap-2 rounded-lg border border-emerald-100 bg-white px-3 py-2.5 text-[11px] text-slate-600 shadow-lg shadow-slate-200/40 sm:flex">
          <span className="rounded-full bg-emerald-50 p-1 text-emerald-600">
            <Icon name="check" size={13} />
          </span>
          Your next chapter looks good.
        </div>
      </div>
      <button
        onClick={() => onSample(personaProfile(persona))}
        className="mx-auto mt-7 flex items-center gap-2 text-[12px] font-medium text-violet-600 hover:text-violet-800"
      >
        Open full sample
        <Icon name="external" size={12} />
      </button>
    </div>
  )
}
