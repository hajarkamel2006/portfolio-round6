'use client'
import { useEffect, useRef, useState } from 'react'
import { validateSourceFile } from '../../lib/portfolio/experience.js'
import { AI_USES_LIMIT, aiUsesLeft } from '../../lib/portfolio/ai.js'
import Icon from '../shared/Icon.jsx'
import { Field, inputClass } from '../shared/ui.jsx'

export default function ResumeUploadCard({ source, setSource, onAnalyze }) {
  const input = useRef(null)
  const [error, setError] = useState('')
  const [dragging, setDragging] = useState(false)
  const [usesLeft, setUsesLeft] = useState(AI_USES_LIMIT)
  useEffect(() => setUsesLeft(aiUsesLeft()), [])
  function accept(file) {
    if (!file) return
    const message = validateSourceFile(file)
    if (message) return setError(message)
    setError('')
    setSource({ ...source, file: { name: file.name, size: file.size }, fileObject: file })
  }
  return (
    <>
      <div
        className={`rounded-xl border-2 border-dashed px-4 py-8 text-center transition ${dragging ? 'border-violet-400 bg-violet-50' : 'border-slate-200 bg-slate-50/50'}`}
        onDragOver={(event) => {
          event.preventDefault()
          setDragging(true)
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault()
          setDragging(false)
          accept(event.dataTransfer.files[0])
        }}
      >
        <input
          ref={input}
          type="file"
          accept=".pdf,.doc,.docx"
          className="sr-only"
          aria-label="Upload your resume"
          onChange={(event) => accept(event.target.files[0])}
        />
        <span className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-white text-violet-400 shadow-sm">
          <Icon name={source.file ? 'check' : 'file'} size={24} />
        </span>
        <button
          onClick={() => input.current.click()}
          className="break-all text-[13px] font-semibold text-violet-600 hover:underline"
        >
          {source.file ? source.file.name : 'Choose a file'}
          <span className="font-normal text-slate-400">
            {source.file ? ' · Replace' : ' or drag it here'}
          </span>
        </button>
        <p className="mt-2 text-[12px] text-slate-400">
          {source.file
            ? `${Math.ceil(source.file.size / 1024)} KB · Ready to build your starting point`
            : 'PDF, DOC, or DOCX · Up to 5 MB'}
        </p>
      </div>
      <p className="flex items-start gap-2 text-[12px] leading-5 text-slate-400">
        <span className="mt-0.5 shrink-0 text-violet-400">
          <Icon name="sparkle" size={14} />
        </span>
        {usesLeft > 0
          ? `AI builds your portfolio from your CV, using only what you wrote. ${usesLeft} of ${AI_USES_LIMIT} AI builds left in this browser.`
          : 'Your 3 AI builds are used up in this browser. We will still read your CV and build your portfolio without AI.'}
      </p>
      <Field
        label="GitHub username (optional)"
        hint="Add it to also pull your public repositories. No sign-in needed."
      >
        <input
          className={inputClass}
          value={source.username}
          maxLength={39}
          onChange={(event) => setSource({ ...source, username: event.target.value.trim() })}
          placeholder="octocat"
        />
      </Field>
      {error && (
        <p role="alert" className="text-[13px] text-rose-600">
          {error}
        </p>
      )}
    </>
  )
}
