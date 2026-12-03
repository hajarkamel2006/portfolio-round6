'use client'
import Icon from '../shared/Icon.jsx'
import { Field, buttonClass } from '../shared/ui.jsx'

export default function GithubConnectCard({ source, setSource, onAnalyze }) {
  const validUser = /^[a-z\d](?:[a-z\d-]{0,37}[a-z\d])?$/i.test(source.username)
  return (
    <>
      <Field
        label="Your GitHub username"
        hint="A username is all you need. No sign-in or permissions."
      >
        <div className="flex overflow-hidden rounded-lg border border-slate-200 focus-within:border-violet-400">
          <span className="bg-slate-50 px-3 py-3 text-[13px] text-slate-400">github.com/</span>
          <input
            className="min-w-0 flex-1 bg-white px-3 py-3 text-[15px] outline-none"
            value={source.username}
            maxLength={39}
            onChange={(event) => setSource({ ...source, username: event.target.value.trim() })}
            placeholder="your-username"
          />
        </div>
      </Field>
      <button
        disabled={!validUser}
        className={`${buttonClass} bg-slate-800 hover:bg-slate-700`}
        onClick={() => onAnalyze(source)}
      >
        <Icon name="github" size={16} />
        Continue with GitHub
      </button>
    </>
  )
}
