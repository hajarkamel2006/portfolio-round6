'use client'
import { useState } from 'react'
import Icon from '../shared/Icon.jsx'
import BackgroundSwitcher from './BackgroundSwitcher.jsx'
import { PrefsButtons } from '../shared/Prefs.jsx'

export default function Navbar({ view, navigate, count, theme, setTheme, openSection }) {
  const [themesOpen, setThemesOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const go = (next) => {
    navigate(next)
    setMenuOpen(false)
  }
  return (
    <header className="navbar-arrive sticky top-0 z-30 border-b border-slate-200/70 bg-white/85 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-[1280px] items-center justify-between gap-2 px-3 sm:gap-4 sm:px-8">
        <button
          onClick={() => go('home')}
          aria-label="PortfolioGenie home"
          className="flex shrink-0 items-center gap-1.5 text-[15px] font-bold tracking-tight text-slate-800 sm:gap-2 sm:text-lg"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-violet-100 text-violet-600 sm:h-9 sm:w-9 sm:rounded-xl">
            <Icon name="sparkle" size={22} />
          </span>
          PortfolioGenie
          <span className="hidden rounded border border-violet-200 px-1 text-[10px] font-semibold tracking-wide text-violet-500 sm:inline-block">
            AI
          </span>
        </button>
        <nav
          aria-label="Main navigation"
          className={`${menuOpen ? 'absolute top-20 right-4 left-4 flex rounded-xl border border-slate-200 bg-white p-5 shadow-xl' : 'hidden'} flex-col gap-5 text-[13px] font-medium text-slate-500 lg:static lg:flex lg:flex-row lg:items-center lg:gap-6 lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none`}
        >
          <button
            onClick={() => {
              openSection('features')
              setMenuOpen(false)
            }}
            className="text-left hover:text-violet-600"
          >
            Why PortfolioGenie?
          </button>
          <button
            onClick={() => {
              openSection('how-it-works')
              setMenuOpen(false)
            }}
            className="text-left hover:text-violet-600"
          >
            How it works
          </button>
          <button
            onClick={() => go('examples')}
            className={`text-left hover:text-violet-600 ${view === 'examples' ? 'text-violet-600' : ''}`}
          >
            Examples
          </button>
          <button
            onClick={() => go('history')}
            className={`flex items-center gap-2 text-left hover:text-violet-600 ${view === 'history' ? 'text-violet-600' : ''}`}
          >
            History
            <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-violet-100 px-1 text-[11px] text-violet-600">
              {count}
            </span>
          </button>
        </nav>
        <div className="relative flex shrink-0 items-center gap-1.5 sm:gap-3">
          <button
            title="Change background and theme"
            aria-label="Change background and theme"
            aria-expanded={themesOpen}
            onClick={() => setThemesOpen(!themesOpen)}
            className="flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white/70 px-2 text-[12px] text-slate-500 hover:border-violet-300 sm:px-3"
          >
            <span
              className={`theme-swatch workspace-${theme} h-4 w-4 rounded-full border border-slate-300`}
            />
            <span className="hidden sm:inline">Workspace</span>
          </button>
          <PrefsButtons />
          <button
            onClick={() => go('source')}
            className="flex h-10 items-center gap-2 rounded-lg bg-[#243c86] px-3 text-[13px] font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#1b2e6c] hover:shadow-lg sm:px-4"
          >
            Start free
            <span className="hidden sm:inline">
              <Icon name="arrow" size={14} />
            </span>
          </button>
          <button
            className="p-1 text-slate-500 lg:hidden"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <Icon name={menuOpen ? 'close' : 'layers'} size={20} />
          </button>
          {themesOpen && (
            <div className="absolute top-14 right-0 w-[300px] rounded-xl border border-slate-200 bg-white p-4 shadow-xl animate-reveal">
              <div className="mb-2 flex justify-end">
                <button
                  aria-label="Close workspace switcher"
                  onClick={() => setThemesOpen(false)}
                  className="text-slate-400 hover:text-violet-600"
                >
                  <Icon name="close" size={14} />
                </button>
              </div>
              <BackgroundSwitcher compact value={theme} onChange={setTheme} />
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
