import { useEffect, useRef } from 'react'
import { useIsPresent } from 'framer-motion'
import { closeItems, followUps, isAsked } from '../data'
import type { Answers, Answer } from '../types'
import { Choice, Control } from './Controls'
import { FollowUps } from './FollowUps'
import { Icon } from './Icon'
import { isTyping } from './QuestionCard'

export function AlmostDone({ answers, setAnswer, onNext, onBack }: {
  answers: Answers; setAnswer: (id: string, a: Answer) => void; onNext: () => void; onBack: () => void
}) {
  const heading = useRef<HTMLHeadingElement>(null)
  const isPresent = useIsPresent()
  useEffect(() => { heading.current?.focus({ preventScroll: true }) }, [])
  useEffect(() => {
    if (!isPresent) return
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || isTyping(e)) return
      if (e.key === 'Backspace') { e.preventDefault(); onBack() }
      if (e.key === 'Enter' && (e.target as HTMLElement).tagName !== 'BUTTON') { e.preventDefault(); onNext() }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isPresent, onBack, onNext])

  const finish = () => {
    closeItems.forEach((q) => { if (!answers[q.id]) setAnswer(q.id, { status: 'skipped' }) })
    followUps.forEach((f) => { if (f.module === 'close' && isAsked(f, answers) && !answers[f.id]) setAnswer(f.id, { status: 'skipped' }) })
    onNext()
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 ref={heading} tabIndex={-1} data-autofocus className="font-serif text-[26px] leading-tight font-medium sm:text-[32px]">A couple of last, optional questions…</h2>
        <p className="mt-2 text-[15px] text-ink-soft">Answer either, both or neither. Everyone's answers are useful.</p>
      </div>
      {closeItems.map((q) => {
        const a = answers[q.id]
        return (
          <fieldset key={q.id} className="flex flex-col gap-2">
            <legend id={`${q.id}-prompt`} className="mb-2 font-serif text-[19px] leading-snug sm:text-[21px]">{q.prompt}</legend>
            {q.type === 'single' ? (
              <div role="radiogroup" aria-labelledby={`${q.id}-prompt`} className="grid gap-2">
                {q.options.map((o) => (
                  <Choice key={o.value} selected={a?.status === 'answered' && a.value === o.value}
                    onClick={() => setAnswer(q.id, { status: 'answered', value: o.value })}>{o.label}</Choice>
                ))}
                <Choice selected={a?.status === 'declined'} onClick={() => setAnswer(q.id, { status: 'declined' })}>Prefer not to say</Choice>
              </div>
            ) : (
              <div className="flex flex-col gap-2">
                <Control q={q} answer={a} commit={(x) => setAnswer(q.id, x)} />
                <Choice selected={a?.status === 'declined'} onClick={() => setAnswer(q.id, { status: 'declined' })}>Prefer not to say</Choice>
              </div>
            )}
            <div className="mt-3">
              <FollowUps parent={q} answers={answers} setAnswer={setAnswer}
                items={followUps.filter((f) => f.showIf?.id === q.id && isAsked(f, answers))} />
            </div>
          </fieldset>
        )
      })}
      <div className="flex items-center justify-between">
        <button type="button" onClick={onBack} className="inline-flex min-h-[44px] items-center gap-1 px-3 text-[15px] text-ink-soft hover:text-ink">
          <Icon name="back" size={18} /> Back
        </button>
        <button type="button" onClick={finish} className="inline-flex min-h-[44px] items-center gap-1 rounded-full bg-ink px-5 press text-[15px] font-medium text-paper">
          Continue <Icon name="next" size={18} />
        </button>
      </div>
    </div>
  )
}
