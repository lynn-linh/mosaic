import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { allItems, isAsked } from './data'
import { buildSteps, type Variant } from './flow'
import type { Answer, Answers } from './types'
import { counts, newSessionId, sendUsage } from './usage'

export type Screen = 'welcome' | 'info' | 'flow' | 'about' | 'questions'

interface Saved { i: number; answers: Answers; startedAt: number | null; sessionId?: string; completed?: boolean; resumed?: boolean }

const key = (v: Variant) => `merq-proxy-${v}`

function load(v: Variant): Saved | null {
  try {
    const raw = localStorage.getItem(key(v))
    return raw ? (JSON.parse(raw) as Saved) : null
  } catch { return null }
}
function save(v: Variant, s: Saved | null) {
  try { s ? localStorage.setItem(key(v), JSON.stringify(s)) : localStorage.removeItem(key(v)) } catch { /* private mode etc. */ }
}

export function useSurvey(variant: Variant) {
  const steps = useMemo(() => buildSteps(variant), [variant])
  const [screen, setScreen] = useState<Screen>('welcome')
  const [aboutFrom, setAboutFrom] = useState<Screen>('welcome')
  const [questionsFrom, setQuestionsFrom] = useState<Screen>('about')
  const [i, setI] = useState(0)
  const [dir, setDir] = useState(1)
  const [answers, setAnswers] = useState<Answers>({})
  // Latest answers, updated synchronously so Skip/Next in the same click see the new value.
  const answersRef = useRef<Answers>({})
  answersRef.current = answers
  const [startedAt, setStartedAt] = useState<number | null>(null)
  const [finishedAt, setFinishedAt] = useState<number | null>(null)
  const [saved, setSaved] = useState<Saved | null>(() => load(variant))
  // Anonymous per-run id for the usage records; not linked to the person or their answers.
  const [sessionId, setSessionId] = useState('')
  const [completed, setCompleted] = useState(false)
  const [resumed, setResumed] = useState(false)

  const step = steps[i]

  useEffect(() => {
    if (screen === 'flow') save(variant, { i, answers, startedAt, sessionId, completed, resumed })
  }, [screen, i, answers, startedAt, variant, sessionId, completed, resumed])

  useEffect(() => {
    if (step.kind !== 'summary' || screen !== 'flow') return
    const now = finishedAt ?? Date.now()
    if (!finishedAt) setFinishedAt(now)
    if (!completed && sessionId) {
      setCompleted(true)
      sendUsage({
        session_id: sessionId, variant, event: 'completed', resumed,
        duration_seconds: startedAt ? Math.round((now - startedAt) / 1000) : undefined,
        ...counts(answers),
      })
    }
  }, [step, screen, finishedAt, completed, sessionId, variant, resumed, startedAt, answers])

  useEffect(() => { window.scrollTo({ top: 0 }) }, [i, screen])

  const begin = useCallback(() => {
    const id = newSessionId()
    setAnswers({}); setI(0); setDir(1); setFinishedAt(null)
    setSessionId(id); setCompleted(false); setResumed(false)
    setStartedAt(Date.now()); setScreen('flow')
    sendUsage({ session_id: id, variant, event: 'started' })
  }, [variant])

  const showInfo = useCallback(() => setScreen('info'), [])
  const toWelcome = useCallback(() => setScreen('welcome'), [])
  /** Home button: back to this version's start page. Progress is already saved, so "Pick up where you left off" shows. */
  const goHome = useCallback(() => {
    if (screen === 'flow') setSaved(load(variant))
    setScreen('welcome')
  }, [screen, variant])

  const resume = useCallback(() => {
    if (!saved) return
    setAnswers(saved.answers); setI(Math.min(saved.i, steps.length - 1)); setDir(1)
    setStartedAt(saved.startedAt ?? Date.now()); setScreen('flow')
    setSessionId(saved.sessionId ?? newSessionId()); setCompleted(!!saved.completed); setResumed(true)
  }, [saved, steps.length])

  // Steps for follow-ups that don't apply (given the answers so far) are passed over.
  const shown = useCallback((k: number) => {
    const st = steps[k]
    return st.kind !== 'question' || isAsked(st.q, answersRef.current)
  }, [steps])

  const next = useCallback(() => {
    setDir(1)
    setI((n) => {
      let m = n + 1
      while (m < steps.length - 1 && !shown(m)) m++
      return Math.min(m, steps.length - 1)
    })
  }, [steps.length, shown])

  const back = useCallback(() => {
    setDir(-1)
    let m = i - 1
    while (m > 0 && !shown(m)) m--
    if (m < 0) setScreen('welcome')
    else setI(m)
  }, [i, shown])

  const setAnswer = useCallback((id: string, a: Answer) => {
    answersRef.current = { ...answersRef.current, [id]: a }
    setAnswers((prev) => ({ ...prev, [id]: a }))
  }, [])

  const openAbout = useCallback(() => {
    if (screen !== 'about' && screen !== 'questions') setAboutFrom(screen)
    setScreen('about')
  }, [screen])
  const openQuestions = useCallback(() => { setQuestionsFrom(screen === 'questions' ? 'about' : screen); setScreen('questions') }, [screen])
  const closeQuestions = useCallback(() => setScreen(questionsFrom), [questionsFrom])
  const closeAbout = useCallback(() => setScreen(aboutFrom), [aboutFrom])

  const done = useCallback(() => {
    save(variant, null); setSaved(null)
    setAnswers({}); setI(0); setStartedAt(null); setFinishedAt(null); setScreen('welcome')
  }, [variant])

  const download = useCallback(() => {
    downloadAnswers(answers, {
      version: variant === 'a' ? 'A: card deck by topic' : 'B: life timeline by life stage',
      startedAt, finishedAt, filename: `my-answers-${variant}.json`,
    })
  }, [answers, variant, startedAt, finishedAt])

  return {
    variant, steps, step, i, dir, screen, answers, saved,
    begin, showInfo, toWelcome, goHome, resume, next, back, setAnswer, openAbout, closeAbout, openQuestions, closeQuestions, done, download,
  }
}

export type Survey = ReturnType<typeof useSurvey>

/** Save answers as a JSON file on the participant's own device. Used by both survey versions and the one-page list. */
export function downloadAnswers(answers: Answers, o: { version: string; startedAt: number | null; finishedAt: number | null; filename: string }) {
  const payload = {
    instrument: 'MERQ Proxy Edition (prototype)',
    variant: o.version,
    startedAt: o.startedAt ? new Date(o.startedAt).toISOString() : null,
    finishedAt: o.finishedAt ? new Date(o.finishedAt).toISOString() : null,
    durationSeconds: o.startedAt && o.finishedAt ? Math.round((o.finishedAt - o.startedAt) / 1000) : null,
    answers: allItems.map((q) => {
      const a = answers[q.id]
      const asked = isAsked(q, answers)
      return {
        id: q.id, prompt: q.prompt, followUpOf: q.showIf?.id ?? null,
        status: asked ? a?.status ?? 'skipped' : 'not_asked',
        value: a?.status === 'answered' ? a.value : null,
        other: a?.status === 'answered' ? a.other ?? null : null,
        fields: a?.status === 'answered' ? a.fields ?? null : null,
        tags: q.tags, standsInFor: q.standsInFor,
      }
    }),
  }
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const el = document.createElement('a')
  el.href = url; el.download = o.filename
  document.body.appendChild(el); el.click(); el.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
