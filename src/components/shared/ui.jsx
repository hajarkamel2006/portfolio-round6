'use client'
import { useEffect, useRef } from 'react'
import Link from 'next/link'
import Icon from './Icon.jsx'

export const buttonClass =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-violet-600 px-5 py-3 text-[13px] font-semibold text-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:bg-violet-700 hover:shadow-md disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50'
export const secondaryClass =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-[13px] font-medium text-slate-600 transition hover:border-violet-300 hover:bg-violet-50 disabled:opacity-50'
export const inputClass =
  'w-full rounded-lg border border-slate-200 bg-white px-3.5 py-3 text-[15px] font-normal leading-relaxed text-slate-700 outline-none transition focus:border-violet-400 focus:ring-3 focus:ring-violet-100'
export const panelClass = 'rounded-xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6'

export function Brand({ dark = false }) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-2 text-lg font-bold tracking-tight ${dark ? 'text-slate-800' : 'text-white'}`}
    >
      <span className={dark ? 'text-violet-500' : 'text-violet-300'}>
        <Icon name="sparkle" size={25} />
      </span>
      PortfolioGenie
      <span
        className={`rounded border px-1.5 py-0.5 text-[11px] font-semibold tracking-wide ${dark ? 'border-violet-200 text-violet-500' : 'border-white/25 text-violet-200'}`}
      >
        AI
      </span>
    </Link>
  )
}
export function Field({ label, children, hint }) {
  return (
    <label className="grid gap-2 text-[13px] font-semibold text-slate-600">
      {label}
      {children}
      {hint && (
        <span className="text-[13px] font-normal leading-relaxed text-slate-400">{hint}</span>
      )}
    </label>
  )
}
export function Badge({ children, green = false }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[12px] font-medium ${green ? 'bg-emerald-50 text-emerald-700' : 'bg-violet-50 text-violet-600'}`}
    >
      {children}
    </span>
  )
}
export function Spinner({ small = false }) {
  return (
    <span
      className={`inline-block shrink-0 animate-spin rounded-full border-2 border-current border-r-transparent ${small ? 'h-3.5 w-3.5' : 'h-6 w-6'}`}
      aria-hidden="true"
    />
  )
}
export function Switch({ label, checked, onChange }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`relative h-5 w-9 shrink-0 rounded-full transition-colors ${checked ? 'bg-violet-500' : 'bg-slate-200'}`}
    >
      <span
        className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform ${checked ? 'left-0.5 translate-x-4' : 'left-0.5'}`}
      />
    </button>
  )
}
export function Dialog({ title, onClose, children, wide = false }) {
  const ref = useRef(null)
  useEffect(() => {
    const previous = document.activeElement
    document.body.style.overflow = 'hidden'
    const dialog = ref.current
    dialog.querySelector('button, input')?.focus()
    const keydown = (event) => {
      if (event.key === 'Escape') onClose()
      if (event.key !== 'Tab') return
      const focusable = [
        ...dialog.querySelectorAll('button, a[href], input, textarea, select'),
      ].filter((item) => !item.disabled)
      const first = focusable[0],
        last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last?.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first?.focus()
      }
    }
    document.addEventListener('keydown', keydown)
    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', keydown)
      previous?.focus()
    }
  }, [onClose])
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-3 backdrop-blur-sm animate-fade-in"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <section
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby="dialog-title"
        className={`max-h-[92dvh] w-full overflow-auto rounded-2xl bg-white shadow-2xl animate-reveal ${wide ? 'max-w-3xl' : 'max-w-md'}`}
      >
        <header className="flex items-center justify-between gap-4 border-b border-slate-100 p-5">
          <h2 id="dialog-title" className="text-lg font-semibold tracking-tight">
            {title}
          </h2>
          <button
            onClick={onClose}
            aria-label="Close dialog"
            className="rounded-lg bg-slate-50 p-2 text-slate-400 hover:bg-violet-50 hover:text-violet-600"
          >
            <Icon name="close" size={18} />
          </button>
        </header>
        {children}
      </section>
    </div>
  )
}
