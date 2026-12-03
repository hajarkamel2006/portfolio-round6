'use client'
import Icon from '../shared/Icon.jsx'
import { buttonClass, secondaryClass } from '../shared/ui.jsx'
import InteractivePersonaPreview from './InteractivePersonaPreview.jsx'

export default function HeroSection({ navigate, onSample, startSource }) {
  return (
    <section
      data-reveal-group
      className="mx-auto grid max-w-[1280px] items-center gap-14 px-6 pt-12 pb-14 sm:px-8 lg:grid-cols-[1.04fr_1fr] lg:gap-20 lg:pt-16 lg:pb-20"
    >
      <div>
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50/70 px-3 py-1.5 text-[11px] font-medium tracking-[.13em] text-violet-600">
          <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />A LITTLE AI. A LOT OF YOU.
        </div>
        <h1 className="text-[40px] leading-[1.08] font-bold tracking-[-2.7px] text-[#172748] min-[400px]:text-[46px] sm:text-[58px] xl:text-[66px]">
          A professional
          <br />
          portfolio.
          <br />
          <span className="relative text-[#8b68cd]">
            In minutes.
            <svg
              className="absolute -bottom-3 left-0 w-full text-[#c4b1e7]"
              height="10"
              viewBox="0 0 320 10"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M2 7C81 1 211 0 318 6"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </h1>
        <p className="mt-8 max-w-sm text-[14px] leading-7 text-slate-500">
          You bring the talent. We’ll help you show it.
          <br />
          Turn your skills, work, and story into something
          <br className="hidden sm:inline" /> you’re genuinely proud to share.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <button
            onClick={() => navigate('source')}
            className={`${buttonClass} bg-[#243c86] px-6 hover:bg-[#1c306f]`}
          >
            Start free
            <Icon name="arrow" size={16} />
          </button>
          <button onClick={() => navigate('examples')} className={`${secondaryClass} bg-white/60`}>
            <span className="flex h-5 w-5 items-center justify-center rounded-full border border-slate-300 text-[11px]">
              ▷
            </span>
            See an example
          </button>
        </div>
        <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-[11px] text-slate-500">
          {['No technical skills needed', 'Free single link', 'Privacy-first'].map((text) => (
            <span key={text} className="flex items-center gap-1.5">
              <span className="text-emerald-600">
                <Icon name="check" size={12} />
              </span>
              {text}
            </span>
          ))}
        </div>
        <div className="mt-8 flex items-center gap-3 border-t border-slate-200/70 pt-5">
          <span className="text-[11px] text-slate-400">Already have a starting point?</span>
          <button
            onClick={() => startSource('resume')}
            className="flex items-center gap-1.5 text-[12px] font-medium text-slate-600 hover:text-violet-600"
          >
            <Icon name="file" size={13} />
            Upload CV
          </button>
          <span className="text-slate-300">/</span>
          <button
            onClick={() => startSource('github')}
            className="flex items-center gap-1.5 text-[12px] font-medium text-slate-600 hover:text-violet-600"
          >
            <Icon name="github" size={13} />
            GitHub
          </button>
        </div>
      </div>
      <InteractivePersonaPreview onSample={onSample} />
    </section>
  )
}
