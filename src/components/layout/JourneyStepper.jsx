import Icon from '../shared/Icon.jsx'
import { journeySteps } from '../../data/journeySteps.js'
export { journeySteps } from '../../data/journeySteps.js'

export default function JourneyStepper({ view, furthest, navigate, published = false }) {
  const active = journeySteps.findIndex(([key]) => key === view)
  const completed = (index) => index < active && (index !== 4 || published)
  return (
    <div className="journey-arrive border-b border-slate-200/60 bg-white/55">
      <nav
        aria-label="Portfolio journey"
        className="mx-auto flex max-w-[1280px] items-center justify-between gap-2 overflow-x-auto px-5 py-4 sm:px-8"
      >
        {journeySteps.map(([key, label], index) => (
          <button
            key={key}
            onClick={() => navigate(key)}
            title={index > furthest ? `Explore ${label} with an editable example` : `Open ${label}`}
            aria-current={active === index ? 'step' : undefined}
            className={`group flex shrink-0 items-center gap-2.5 rounded-lg px-1 py-1 text-[11px] transition hover:bg-white/75 sm:px-2 sm:text-[12px] ${active === index ? 'text-violet-600' : 'text-slate-500 hover:text-violet-600'}`}
          >
            <span
              className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-[11px] transition sm:h-7 sm:w-7 ${active === index ? 'border-violet-500 bg-violet-500 text-white shadow-md shadow-violet-200' : completed(index) ? 'border-emerald-200 bg-emerald-50 text-emerald-600' : 'border-current/20 bg-white/70'}`}
            >
              {completed(index) ? <Icon name="check" size={12} /> : index + 1}
            </span>
            <span className="whitespace-nowrap font-medium">{label}</span>
            {index < 5 && <span className="ml-3 hidden text-slate-300 xl:block">—</span>}
          </button>
        ))}
      </nav>
    </div>
  )
}
