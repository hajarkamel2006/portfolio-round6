'use client'
import { useEffect, useRef, useState } from 'react'
import { mockRewrite, tones } from '../lib/portfolio/demo.js'

export default function useAiRewrite(data, setData) {
  const [tone, setTone] = useState(tones[0])
  const [busy, setBusy] = useState(null)
  const [feedback, setFeedback] = useState('')
  const [undo, setUndo] = useState(null)
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  function rewrite(index = null) {
    if (busy !== null) return
    const project = index === null ? null : data.projects[index]
    const previous = project ? project.description : data.about
    const value = mockRewrite(data, tone, project)
    setBusy(index === null ? 'about' : index)
    setFeedback('')
    timer.current = setTimeout(() => {
      // Functional updates preserve unrelated fields typed during the loading state.
      setData((current) =>
        index === null
          ? { ...current, about: value }
          : {
              ...current,
              projects: current.projects.map((item, i) =>
                i === index ? { ...item, description: value } : item,
              ),
            },
      )
      setUndo({ index, previous })
      setBusy(null)
      setFeedback(`${tone} version ready. You’re still in control.`)
    }, 900)
  }

  function undoRewrite() {
    if (!undo) return
    setData((current) =>
      undo.index === null
        ? { ...current, about: undo.previous }
        : {
            ...current,
            projects: current.projects.map((project, index) =>
              index === undo.index ? { ...project, description: undo.previous } : project,
            ),
          },
    )
    setUndo(null)
    setFeedback('Original wording restored.')
  }

  return { tone, setTone, busy, feedback, undo, rewrite, undoRewrite }
}
