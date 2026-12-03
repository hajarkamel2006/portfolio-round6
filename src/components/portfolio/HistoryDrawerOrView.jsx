'use client'
import { useState } from 'react'
import { completeness } from '../../lib/portfolio/experience.js'
import LivePortfolioRenderer from './LivePortfolioRenderer.jsx'
import Icon from '../shared/Icon.jsx'
import { Badge, buttonClass, inputClass } from '../shared/ui.jsx'

export default function HistoryDrawerOrView({
  records,
  onView,
  onEdit,
  onDuplicate,
  onDelete,
  navigate,
}) {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('All')
  const matching = records
    .filter(
      (record) =>
        (filter === 'All' || record.status === filter.toLowerCase()) &&
        `${record.data.name} ${record.data.title} ${record.data.slug}`
          .toLowerCase()
          .includes(query.toLowerCase()),
    )
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
  return (
    <section data-reveal-group className="mx-auto max-w-[1180px] px-6 py-12 animate-reveal">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <Badge>EVERY CHAPTER HAS A HOME</Badge>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-[#172748]">
            Your work, all together.
          </h1>
          <p className="mt-3 text-[15px] leading-7 text-slate-500">
            Pick up where you left off. Revisit a favorite. Start something new.
          </p>
        </div>
        <button className={buttonClass} onClick={() => navigate('source')}>
          Create a portfolio
          <Icon name="arrow" size={15} />
        </button>
      </div>
      <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
        <div className="flex gap-1 rounded-lg border border-slate-200/70 bg-white/70 p-1">
          {['All', 'Published', 'Draft'].map((item) => (
            <button
              key={item}
              onClick={() => setFilter(item)}
              className={`rounded-md px-4 py-2 text-[13px] transition ${filter === item ? 'bg-violet-100 font-medium text-violet-600' : 'text-slate-400 hover:text-violet-500'}`}
            >
              {item}
              <span className="ml-2 text-[11px] opacity-70">
                {
                  records.filter((record) => item === 'All' || record.status === item.toLowerCase())
                    .length
                }
              </span>
            </button>
          ))}
        </div>
        <input
          aria-label="Search portfolio history"
          placeholder="Search your next chapters…"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className={`${inputClass} max-w-xs bg-white/70 py-2.5 text-[13px]`}
        />
      </div>
      {matching.length ? (
        <div data-reveal-group className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {matching.map((record) => (
            <article
              key={record.id}
              className="overflow-hidden rounded-xl border border-slate-200/80 bg-white/80 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/30"
            >
              <button
                onClick={() => onView(record)}
                className={`workspace-${record.data.canvas || 'cream'} relative block h-44 w-full overflow-hidden border-b border-slate-100 p-5 pb-0 text-left`}
                aria-label={`Preview ${record.data.name}`}
              >
                <div className="origin-top overflow-hidden rounded-t-lg border border-slate-200 bg-white shadow-md">
                  <LivePortfolioRenderer data={record.data} compact />
                </div>
                <span className="absolute top-3 right-3">
                  <Badge green={record.status === 'published'}>
                    {record.status === 'published' ? 'Published' : 'Draft'}
                  </Badge>
                </span>
              </button>
              <div className="p-5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h2 className="text-[15px] font-semibold tracking-tight">{record.data.name}</h2>
                    <p className="mt-1 text-[12px] text-slate-400">{record.data.title}</p>
                  </div>
                  <span className="rounded bg-slate-50 px-2 py-1 text-[10px] text-slate-400">
                    {record.source}
                  </span>
                </div>
                <p className="mt-4 text-[12px] font-medium text-violet-500">/{record.data.slug}</p>
                <p className="mt-2 text-[11px] text-slate-400">
                  {new Date(record.updatedAt).toLocaleString(undefined, {
                    dateStyle: 'medium',
                    timeStyle: 'short',
                  })}
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-[11px] text-slate-400">
                  <span>
                    {record.data.template} · {record.data.color}
                  </span>
                  <span>{completeness(record.data)}% complete</span>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  <button
                    onClick={() => onView(record)}
                    className="flex items-center justify-center gap-1.5 rounded-lg bg-violet-50 py-2.5 text-[12px] font-medium text-violet-600 hover:bg-violet-100"
                  >
                    <Icon name="external" size={12} />
                    {record.status === 'published' ? 'View live' : 'Preview'}
                  </button>
                  <button
                    onClick={() => onEdit(record)}
                    className="rounded-lg border border-slate-200 py-2.5 text-[12px] font-medium text-slate-500 hover:border-violet-300 hover:text-violet-600"
                  >
                    Edit portfolio
                  </button>
                  <button
                    onClick={() => onDuplicate(record)}
                    className="py-2 text-[11px] text-slate-400 hover:text-violet-600"
                  >
                    Duplicate
                  </button>
                  <button
                    onClick={() => onDelete(record)}
                    className="py-2 text-[11px] text-slate-400 hover:text-rose-500"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="mt-7 rounded-2xl border border-dashed border-slate-200 bg-white/50 px-6 py-20 text-center">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100 text-violet-400">
            <Icon name="layers" size={24} />
          </span>
          <h2 className="mt-5 text-xl font-semibold tracking-tight">
            {query || filter !== 'All'
              ? 'No matching chapters just yet.'
              : 'Your story is waiting to be told.'}
          </h2>
          <p className="mx-auto mt-3 max-w-sm text-[13px] leading-7 text-slate-400">
            {query || filter !== 'All'
              ? 'Try another search or show all your portfolios.'
              : 'Create your first portfolio. It will be right here when you come back.'}
          </p>
          <button
            className={`${buttonClass} mt-5`}
            onClick={() =>
              query || filter !== 'All' ? (setQuery(''), setFilter('All')) : navigate('source')
            }
          >
            {query || filter !== 'All' ? 'Show all portfolios' : 'Start my first portfolio'}
            <Icon name="arrow" size={14} />
          </button>
        </div>
      )}
      <p className="mt-6 flex items-center justify-center gap-2 text-center text-[12px] leading-6 text-slate-400">
        <Icon name="shield" size={13} />
        History is stored in this browser. Clearing site data removes it.
      </p>
    </section>
  )
}
