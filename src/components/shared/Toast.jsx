'use client'
import Icon from './Icon.jsx'

export default function Toast({ notice, onDismiss }) {
  if (!notice) return null
  return (
    <div
      key={notice.id}
      role="status"
      className="fixed right-5 bottom-5 z-[60] flex max-w-[calc(100vw-40px)] items-center gap-3 rounded-xl border border-violet-100 bg-white px-5 py-4 text-[13px] text-slate-600 shadow-xl shadow-slate-200/40 animate-reveal"
    >
      <span className="text-violet-500">
        <Icon name="check" size={17} />
      </span>
      {notice.text}
      <button onClick={onDismiss} aria-label="Dismiss notification" className="text-slate-400">
        <Icon name="close" size={13} />
      </button>
    </div>
  )
}
