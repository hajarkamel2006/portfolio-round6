'use client'
import { workspaceThemes } from '../../data/themesAndBackgrounds.js'
import Icon from '../shared/Icon.jsx'

export default function BackgroundSwitcher({ value, onChange, compact = false }) {
  return (
    <div className={compact ? '' : 'rounded-xl border border-slate-200/80 bg-white/80 p-5'}>
      <div className="mb-3 flex items-center justify-between gap-3">
        <span className="text-[13px] font-semibold text-slate-600">
          {compact ? 'MAKE YOURSELF AT HOME' : 'Your workspace, your mood.'}
        </span>
        <span className="text-[11px] text-slate-400">Changes instantly</span>
      </div>
      <div className="grid grid-cols-5 gap-2">
        {workspaceThemes.map((theme) => (
          <button
            key={theme.id}
            type="button"
            onClick={() => onChange(theme.id)}
            aria-label={theme.name}
            aria-pressed={value === theme.id}
            title={theme.name}
            className={`group rounded-lg border p-1 text-left transition hover:-translate-y-1 ${value === theme.id ? 'border-violet-400 ring-2 ring-violet-100' : 'border-slate-200'}`}
          >
            <span
              className={`theme-swatch workspace-${theme.id} relative flex h-11 items-center justify-center rounded-md`}
            >
              {value === theme.id && (
                <span className="rounded-full bg-white/90 p-1 text-violet-500 shadow-sm">
                  <Icon name="check" size={13} />
                </span>
              )}
            </span>
            <span className="mt-2 mb-1 block px-0.5 text-[10px] leading-3 text-slate-500">
              {theme.name
                .replace('Soft Daylight ', '')
                .replace('Subtle Grid ', '')
                .replace('Pastel ', '')
                .replace('Minimalist Crisp ', '')}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}
