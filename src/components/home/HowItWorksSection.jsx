'use client'
import Icon from '../shared/Icon.jsx'

const steps = [
  ['Upload CV or connect GitHub', 'Start with a resume, a username, or a complete example.'],
  [
    'We read your CV and GitHub',
    'Review what we found in your CV and public repositories, then fix anything you like.',
  ],
  [
    'Customize & share link',
    'Choose your look, publish a snapshot, and keep every chapter in History.',
  ],
]

export default function HowItWorksSection({ onStart }) {
  return (
    <section
      id="how-it-works"
      data-reveal-group
      className="mx-auto max-w-[1132px] scroll-mt-28 border-t border-slate-200/80 px-6 pt-10 pb-16"
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-[10px] font-semibold tracking-[.18em] text-violet-500">
            A SMALL START. A BIG STEP FORWARD.
          </span>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#172748]">
            Your next chapter, in three simple steps.
          </h2>
        </div>
        <button
          onClick={onStart}
          className="flex items-center gap-2 text-[13px] font-semibold text-violet-600"
        >
          Let’s make yours
          <Icon name="arrow" size={15} />
        </button>
      </div>
      <div data-reveal-group className="mt-7 grid gap-6 sm:grid-cols-3">
        {steps.map(([title, description], index) => (
          <button key={title} onClick={onStart} className="group rounded-lg text-left">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-violet-100 text-[13px] font-semibold text-violet-600 transition group-hover:bg-violet-500 group-hover:text-white">
                {index + 1}
              </span>
              <span className="h-px flex-1 bg-slate-200" />
            </div>
            <h3 className="mt-4 text-[13px] font-semibold">{title}</h3>
            <p className="mt-2 text-[12px] leading-6 text-slate-400">{description}</p>
          </button>
        ))}
      </div>
      <p className="mt-6 text-[11px] leading-6 text-slate-400">
        Your CV is read in your browser. GitHub data comes from your public profile only. Nothing is
        invented.
      </p>
    </section>
  )
}
