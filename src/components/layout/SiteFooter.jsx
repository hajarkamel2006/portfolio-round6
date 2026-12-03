'use client'
import Icon from '../shared/Icon.jsx'

export default function SiteFooter({ onHome }) {
  return (
    <footer data-reveal className="border-t border-slate-200/70 bg-white/35">
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-3 px-6 py-6 text-[11px] text-slate-400">
        <button
          onClick={onHome}
          className="flex items-center gap-2 text-[13px] font-semibold text-slate-600"
        >
          <Icon name="sparkle" size={16} />
          PortfolioGenie
        </button>
        <span>A better way to say, “This is what I can do.”</span>
        <span>Local-first demo · Your story stays yours.</span>
      </div>
    </footer>
  )
}
