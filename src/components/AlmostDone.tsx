import { useEffect, useRef } from 'react'
import { useIsPresent } from 'framer-motion'
import { closeItems } from '../data'
import type { Answers, Answer } from '../types'
import { Choice } from './Controls'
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
            <div role="radiogroup" aria-labelledby={`${q.id}-prompt`} className="grid grid-cols-2 gap-2">
              {q.options.map((o) => (
                <Choice key={o.value} selected={a?.status === 'answered' && a.value === o.value}
                  onClick={() => setAnswer(q.id, { status: 'answered', value: o.value })}>{o.label}</Choice>
              ))}
              <Choice selected={a?.status === 'declined'} onClick={() => setAnswer(q.id, { status: 'declined' })} className="!bg-transparent">
                <span className="text-ink-soft">Prefer not to say</span>
              </Choice>
            </div>
          </fieldset>
        )
      })}
      <div className="flex items-center justify-between">
        <button type="button" onClick={onBack} className="inline-flex min-h-[44px] items-center gap-1 px-3 text-[15px] text-ink-soft hover:text-ink">
          <Icon name="back" size={18} /> Back
        </button>
        <button type="button" onClick={finish} className="inline-flex min-h-[44px] items-center gap-1 rounded-full bg-ink px-5 text-[15px] font-medium text-paper">
          Continue <Icon name="next" size={18} />
        </button>
      </div>
    </div>
  )
}
