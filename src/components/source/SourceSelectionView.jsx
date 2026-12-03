'use client'
import Icon from '../shared/Icon.jsx'
import { Badge, buttonClass } from '../shared/ui.jsx'
import ResumeUploadCard from './ResumeUploadCard.jsx'
import GithubConnectCard from './GithubConnectCard.jsx'
import PrivacyGuaranteeBox from './PrivacyGuaranteeBox.jsx'

export default function SourceSelectionView({ source, setSource, onAnalyze, error }) {
  const validUser = /^[a-z\d](?:[a-z\d-]{0,37}[a-z\d])?$/i.test(source.username)
  return (
    <div data-reveal-group className="animate-reveal">
      <Badge>A GOOD PLACE TO BEGIN</Badge>
      <h1 className="mt-4 text-4xl font-bold tracking-tight text-[#172748]">
        You’ve already got a story.
      </h1>
      <p className="mt-3 text-[15px] leading-7 text-slate-500">
        Let’s give it a place to shine. Start with a resume or a GitHub username.
      </p>
      <div className="mt-7 grid grid-cols-2 gap-3">
        {[
          ['resume', 'file', 'Resume / CV', 'For every kind of talent'],
          ['github', 'github', 'GitHub', 'For developers & builders'],
        ].map(([path, icon, title, detail]) => (
          <button
            key={path}
            onClick={() => setSource({ ...source, path })}
            aria-pressed={source.path === path}
            className={`relative rounded-xl border p-5 text-left transition hover:-translate-y-1 ${source.path === path ? 'border-violet-400 bg-violet-50/60 ring-1 ring-violet-200' : 'border-slate-200 bg-white/70'}`}
          >
            <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-white text-violet-500 shadow-sm">
              <Icon name={icon} />
            </span>
            <strong className="text-[15px]">{title}</strong>
            <span className="mt-1.5 block text-[12px] text-slate-400">{detail}</span>
            {source.path === path && (
              <span className="absolute top-4 right-4 rounded-full bg-violet-500 p-0.5 text-white">
                <Icon name="check" size={11} />
              </span>
            )}
          </button>
        ))}
      </div>

      <div className="mt-4 grid gap-5 rounded-xl border border-slate-200/80 bg-white/80 p-5 sm:p-6">
        {source.path === 'resume' ? (
          <ResumeUploadCard source={source} setSource={setSource} onAnalyze={onAnalyze} />
        ) : (
          <GithubConnectCard source={source} setSource={setSource} onAnalyze={onAnalyze} />
        )}
      </div>
      {error && (
        <p role="alert" className="mt-4 rounded-lg bg-rose-50 p-3 text-[13px] text-rose-600" data-testid="source-error">
          {error}
        </p>
      )}
      <PrivacyGuaranteeBox />
      <div className="mt-6 flex justify-end">
        <button
          disabled={
            source.path === 'resume'
              ? !source.file || (!!source.username && !validUser)
              : !validUser
          }
          className={buttonClass}
          onClick={() => onAnalyze(source)}
        >
          Find my story
          <Icon name="arrow" size={16} />
        </button>
      </div>
    </div>
  )
}
