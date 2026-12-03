'use client'
import Icon from '../shared/Icon.jsx'

export default function PortfolioWorkspaceLayout({ children, preview, onBack }) {
  return (
    <div className="mx-auto grid max-w-[1280px] gap-9 px-5 py-8 sm:px-8 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,.88fr)] lg:gap-14 lg:py-11">
      <div className="min-w-0">
        {onBack && (
          <button
            onClick={onBack}
            className="mb-6 flex items-center gap-2 text-[12px] text-slate-400 hover:text-violet-600"
          >
            <span className="rotate-180">
              <Icon name="arrow" size={12} />
            </span>
            Back a step
          </button>
        )}
        {children}
      </div>
      {preview}
    </div>
  )
}
