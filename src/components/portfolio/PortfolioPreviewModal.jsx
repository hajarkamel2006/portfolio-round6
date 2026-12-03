'use client'
import Icon from '../shared/Icon.jsx'
import { Dialog, buttonClass } from '../shared/ui.jsx'
import LivePortfolioRenderer from './LivePortfolioRenderer.jsx'

export default function PortfolioPreviewModal({ preview, onClose, onUse, onEdit }) {
  if (!preview) return null
  return (
    <Dialog
      title={
        preview.sample
          ? `${preview.data.name} · a little inspiration`
          : `${preview.data.name} · your portfolio`
      }
      onClose={onClose}
      wide
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4">
        <span className="text-[12px] text-slate-400">
          {preview.sample
            ? 'Complete fictional sample · editable starting point'
            : preview.status === 'published'
              ? 'Live local view · newest saved changes'
              : 'A preview of your next chapter'}
        </span>
        <button
          onClick={() =>
            preview.sample ? onUse(preview.data) : preview.id ? onEdit(preview) : onClose()
          }
          className={`${buttonClass} min-h-9 px-3 py-2 text-[12px]`}
        >
          {preview.sample
            ? 'Use this as starting point'
            : preview.id
              ? 'Edit portfolio'
              : 'Keep editing'}
          <Icon name="arrow" size={13} />
        </button>
      </div>
      <div className={`workspace-${preview.data.canvas || 'cream'} p-3 sm:p-7`}>
        <div className="overflow-hidden rounded-lg border border-slate-200/60 bg-white shadow-sm">
          <LivePortfolioRenderer data={preview.data} />
        </div>
      </div>
    </Dialog>
  )
}
