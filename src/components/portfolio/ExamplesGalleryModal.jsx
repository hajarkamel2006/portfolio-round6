'use client'
import { useState } from 'react'
import { personas, samplePortfolios } from '../../data/samplePortfolios.js'
import LivePortfolioRenderer from './LivePortfolioRenderer.jsx'
import Icon from '../shared/Icon.jsx'
import { Badge, Dialog, buttonClass } from '../shared/ui.jsx'

// Render as a dedicated gallery view or place the same gallery inside a dialog.
export default function ExamplesGalleryModal({ onOpen, onUse, embedded = false, onClose }) {
  const [filter, setFilter] = useState('All')
  const gallery = (
    <section data-reveal-group className="mx-auto max-w-[1180px] px-6 py-12 animate-reveal">
      <div className="text-center">
        <Badge>A LITTLE INSPIRATION GOES A LONG WAY</Badge>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-[#172748]">
          Different talents. Endless possibilities.
        </h1>
        <p className="mt-4 text-[15px] leading-7 text-slate-500">
          Explore a complete portfolio. Find your starting point. Then make it unmistakably yours.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {['All', ...personas].map((item) => (
            <button
              key={item}
              aria-pressed={filter === item}
              onClick={() => setFilter(item)}
              className={`rounded-full border px-4 py-2 text-[13px] transition ${filter === item ? 'border-violet-400 bg-violet-500 text-white shadow-md shadow-violet-200/50' : 'border-slate-200 bg-white/70 text-slate-500 hover:border-violet-300'}`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
      <div data-reveal-group className="mt-10 grid gap-6 md:grid-cols-2">
        {samplePortfolios
          .filter((portfolio) => filter === 'All' || filter === portfolio.persona)
          .map((data) => {
            const persona = data.persona
            return (
              <article
                key={persona}
                className="group overflow-hidden rounded-2xl border border-slate-200/80 bg-white/80 transition duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-xl hover:shadow-violet-100/30"
              >
                <button
                  onClick={() => onOpen(data)}
                  className="relative block h-[315px] w-full overflow-hidden border-b border-slate-100 bg-[#f2f0f6] p-6 pb-0 text-left"
                  aria-label={`Open ${data.name}'s ${persona.toLowerCase()} example`}
                >
                  <div className="mx-auto max-w-[350px] origin-top overflow-hidden rounded-t-xl border border-slate-200 bg-white shadow-lg transition duration-500 group-hover:-translate-y-2">
                    <LivePortfolioRenderer data={data} compact />
                  </div>
                  <span className="absolute right-4 bottom-4 flex items-center gap-2 rounded-full border border-slate-100 bg-white px-3 py-2 text-[12px] font-medium text-violet-600 shadow-sm">
                    Explore full portfolio
                    <Icon name="external" size={12} />
                  </span>
                </button>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h2 className="text-base font-semibold tracking-tight">{data.name}</h2>
                      <p className="mt-1 text-[13px] text-slate-400">{data.title}</p>
                    </div>
                    <Badge>{persona}</Badge>
                  </div>
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                    <span className="text-[11px] text-slate-400">
                      3 projects · Full bio · Experience
                    </span>
                    <button
                      onClick={() => onUse(data)}
                      className={`${buttonClass} min-h-9 px-3 py-2 text-[12px]`}
                    >
                      Use as starting point
                      <Icon name="arrow" size={13} />
                    </button>
                  </div>
                </div>
              </article>
            )
          })}
      </div>
      <p className="mt-7 text-center text-[12px] leading-6 text-slate-400">
        Fictional profiles for inspiration. Project links lead to relevant public resources and
        collections.
      </p>
    </section>
  )
  return embedded ? (
    gallery
  ) : (
    <Dialog title="Find your next chapter" onClose={onClose} wide>
      {gallery}
    </Dialog>
  )
}
