import Icon from '../shared/Icon.jsx'

const features = [
  [
    'file',
    'Start with what you have.',
    'A resume, a GitHub username, or just a little inspiration. No blank-page anxiety.',
  ],
  [
    'sparkle',
    'Find your own words.',
    'Shape your bio and project stories with three writing styles. Edit every little detail.',
  ],
  [
    'external',
    'One link. All your talent.',
    'Choose your look, publish a shareable snapshot, and keep your work together in History.',
  ],
]
export default function WhyPortfolioGenieSection() {
  return (
    <>
      <section data-reveal className="border-y border-slate-200/60 bg-white/35">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-8 gap-y-3 px-6 py-5">
          <span className="text-[10px] font-semibold tracking-[.15em] text-slate-400">
            FOR EVERY KIND OF NEXT CHAPTER
          </span>
          {['Developers', 'Designers', 'Writers', 'Marketers', 'Students'].map((item) => (
            <span className="text-[13px] font-medium text-slate-500" key={item}>
              {item}
            </span>
          ))}
        </div>
      </section>
      <section
        id="features"
        data-reveal-group
        className="mx-auto max-w-[1180px] scroll-mt-28 px-6 py-16"
      >
        <div className="text-center">
          <span className="text-[10px] font-semibold tracking-[.18em] text-violet-500">
            LESS EFFORT. MORE POSSIBILITY.
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#172748]">
            Everything you need. Nothing you don’t.
          </h2>
          <p className="mt-3 text-[13px] leading-6 text-slate-400">
            From “where do I start?” to “here’s my portfolio.” We’ve got you.
          </p>
        </div>
        <div data-reveal-group className="mt-8 grid gap-4 md:grid-cols-3">
          {features.map(([icon, title, description], index) => (
            <article
              key={title}
              className="rounded-xl border border-slate-200/80 bg-white/80 p-6 transition duration-300 hover:-translate-y-1.5 hover:border-violet-200 hover:shadow-xl hover:shadow-violet-100/30"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-500">
                  <Icon name={icon} size={20} />
                </span>
                <span className="text-[12px] text-slate-300">0{index + 1}</span>
              </div>
              <h3 className="mt-5 text-[15px] font-semibold tracking-tight">{title}</h3>
              <p className="mt-3 text-[13px] leading-7 text-slate-500">{description}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
