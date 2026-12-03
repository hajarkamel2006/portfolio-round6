'use client'
import LivePortfolioRenderer from '../portfolio/LivePortfolioRenderer.jsx'
import Icon from '../shared/Icon.jsx'
import { Badge, buttonClass, secondaryClass } from '../shared/ui.jsx'

export default function UnpublishedShareView({ data, onPublish, onEdit }) {
  return (
    <section className="mx-auto max-w-5xl px-5 py-10 sm:px-8" data-reveal-group>
      <div className="mb-8 text-center">
        <Badge>YOUR LIVE PREVIEW IS READY</Badge>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#172748]">
          A preview of your next chapter.
        </h1>
        <p className="mx-auto mt-3 max-w-lg text-[15px] leading-7 text-slate-500">
          Explore your portfolio below. When you’re happy with it, choose your look and publish to
          create a shareable link. Nothing is published automatically.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <button className={buttonClass} onClick={onPublish}>
            Customize & publish
            <Icon name="arrow" size={15} />
          </button>
          <button className={secondaryClass} onClick={onEdit}>
            Keep editing
          </button>
        </div>
      </div>
      <div className="mx-auto max-w-2xl overflow-hidden rounded-xl border border-slate-200/70 bg-white shadow-xl shadow-violet-100/40">
        <LivePortfolioRenderer data={data} />
      </div>
    </section>
  )
}
