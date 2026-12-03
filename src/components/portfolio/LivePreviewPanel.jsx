'use client'
import { completeness } from '../../lib/portfolio/experience.js'
import Icon from '../shared/Icon.jsx'
import { Badge } from '../shared/ui.jsx'
import LivePortfolioRenderer from './LivePortfolioRenderer.jsx'

export default function LivePreviewPanel({
  data,
  onOpen,
  inspirational = false,
  analyzing = false,
  saved = false,
  storageError = '',
}) {
  return (
    <aside data-reveal className="min-w-0">
      <div className="sticky top-25">
        <div className="mb-4 flex items-center justify-between">
          <span className="text-[11px] font-semibold tracking-[.16em] text-slate-400">
            {inspirational ? 'YOUR POTENTIAL, ON A PAGE' : 'YOUR LIVE PREVIEW'}
          </span>
          <Badge>
            <span className="h-1 w-1 rounded-full bg-violet-400" />
            {inspirational ? 'A little inspiration' : 'Updates as you edit'}
          </Badge>
        </div>
        <div
          className={`workspace-${data.canvas || 'cream'} overflow-hidden rounded-xl border border-slate-200/80 p-4 shadow-lg shadow-slate-200/20 transition-all duration-500 ${analyzing ? 'opacity-50' : 'opacity-100'}`}
        >
          <div className="max-h-[calc(100vh-230px)] overflow-auto rounded-lg border border-slate-200/60 bg-white shadow-sm">
            <LivePortfolioRenderer data={data} />
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between">
          <button
            onClick={() => onOpen()}
            className="flex items-center gap-2 text-[12px] text-slate-400 hover:text-violet-600"
          >
            <Icon name="external" size={12} />
            Open full preview
          </button>
          {saved && (
            <span className="flex items-center gap-1.5 text-[11px] text-emerald-600">
              <span className="h-1 w-1 rounded-full bg-emerald-500" />
              {storageError ? 'Session only' : 'Saved in History'}
            </span>
          )}
        </div>
        <div className="mt-5 rounded-xl border border-white/70 bg-white/60 p-4">
          <div className="flex items-center justify-between text-[12px]">
            <span className="font-medium text-slate-500">Your story is taking shape.</span>
            <strong className="font-medium text-violet-500">{completeness(data)}%</strong>
          </div>
          <div className="mt-3 h-1 overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full rounded-full bg-violet-400 transition-all duration-500"
              style={{ width: `${completeness(data)}%` }}
            />
          </div>
          <p className="mt-3 text-[11px] leading-6 text-slate-400">
            A clear introduction, a few strong projects, and the confidence to put yourself out
            there.
          </p>
        </div>
      </div>
    </aside>
  )
}
