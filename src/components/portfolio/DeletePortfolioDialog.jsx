'use client'
import { Dialog, secondaryClass } from '../shared/ui.jsx'

export default function DeletePortfolioDialog({ record, onClose, onConfirm }) {
  if (!record) return null
  return (
    <Dialog title="Remove this chapter from History?" onClose={onClose}>
      <div className="p-6">
        <p className="text-[15px] leading-7 text-slate-500">
          “{record.data.name}” will be removed from this browser. Previously copied snapshot links
          still contain their own copy and cannot be revoked by deleting local history.
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <button className={secondaryClass} onClick={onClose}>
            Keep portfolio
          </button>
          <button
            className="rounded-lg bg-rose-500 px-4 py-3 text-[13px] font-semibold text-white hover:bg-rose-600"
            onClick={onConfirm}
          >
            Delete from History
          </button>
        </div>
      </div>
    </Dialog>
  )
}
