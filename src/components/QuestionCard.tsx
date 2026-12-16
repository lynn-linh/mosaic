import { useIsPresent } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'
import type { Answer, Answers, Question } from '../types'
import { followUps as allFollowUps, isAsked } from '../data'
import { FOLLOWUPS_INLINE } from '../config'
import { FollowUps } from './FollowUps'
import { Choice, Control } from './Controls'
import { Icon } from './Icon'
import { GreenMap } from './Art'

interface Props {
  q: Question
  answer: Answer | undefined
  onAnswer: (a: Answer) => void
  onNext: () => void
  onBack: () => void
  eyebrow?: React.ReactNode
  /** Needed for inline follow-ups: all answers, and a setter for any item. */
  answers?: Answers
  setAnswer?: (id: string, a: Answer) => void
}


// Answer types shown as a vertical list: Prefer not to say joins the list as its last row.
const LIST_TYPES = new Set(['single', 'multi', 'singleWithOther'])

export function hasValue(a: Answer | undefined) {
  if (!a) return false
  if (a.status === 'declined') return true
  if (a.status !== 'answered') return false
  return Array.isArray(a.value) ? a.value.length > 0 : a.value !== ''
}

export function isTyping(e: KeyboardEvent) {
  const t = e.target as HTMLElement | null
  return !!t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)
}

export function QuestionCard({ q, answer, onAnswer, onNext: goNext, onBack, eyebrow, answers, setAnswer }: Props) {
  // Follow-ups that apply to the current answer, shown on this page.
  const branch = FOLLOWUPS_INLINE && answers && setAnswer
    ? allFollowUps.filter((f) => f.showIf?.id === q.id && isAsked(f, { ...answers, [q.id]: answer as Answer }))
    : []
  const branchRef = useRef(branch)
  branchRef.current = branch
  const answersRef = useRef(answers)
  answersRef.current = answers
  // Leaving the page: follow-ups left blank are recorded as skipped.
  const onNext = useCallback(() => {
    for (const f of branchRef.current) if (!answersRef.current?.[f.id]) setAnswer?.(f.id, { status: 'skipped' })
    goNext()
  }, [goNext, setAnswer])

  const [whyOpen, setWhyOpen] = useState(false)
  const heading = useRef<HTMLHeadingElement>(null)
  const latest = useRef(answer)
  latest.current = answer

  useEffect(() => { heading.current?.focus({ preventScroll: true }) }, [q.id])
  const isPresent = useIsPresent()

  // Picking an answer only selects it; the participant moves on with Next.
  const commit = useCallback((a: Answer, _auto?: boolean) => {
    onAnswer(a)
  }, [onAnswer])

  const decline = useCallback(() => commit({ status: 'declined' }, true), [commit])
  const skip = useCallback(() => { onAnswer({ status: 'skipped' }); onNext() }, [onAnswer, onNext])
  const canNext = hasValue(answer)

  // Keyboard: number keys pick, 0 = prefer not to say, Enter = next, Backspace = back, S = skip.
  useEffect(() => {
    if (!isPresent) return
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      if (isTyping(e)) {
        if (e.key === 'Enter' && hasValue(latest.current)) { e.preventDefault(); onNext() }
        return
      }
      const tag = (e.target as HTMLElement | null)?.tagName
      if (e.key === 'Enter' && tag === 'BUTTON') return // let Enter activate the focused button
      if (e.key === 'Enter') { if (hasValue(latest.current)) { e.preventDefault(); onNext() } return }
      if (e.key === 'Backspace') { e.preventDefault(); onBack(); return }
      if (e.key === 's' || e.key === 'S') { e.preventDefault(); skip(); return }
      if (e.key === '0') { e.preventDefault(); decline(); return }
      const cur = latest.current
      if (q.type === 'stepper') {
        const max = (q.steps?.length ?? 1) - 1
        const idx = cur?.status === 'answered' ? Number(cur.value) : -1
        if (e.key === '+' || e.key === '=' || e.key === 'ArrowUp') { e.preventDefault(); commit({ status: 'answered', value: String(Math.min(max, idx < 0 ? 1 : idx + 1)) }, false) }
        if (e.key === '-' || e.key === 'ArrowDown') { e.preventDefault(); commit({ status: 'answered', value: String(Math.max(0, idx - 1)) }, false) }
        return
      }
      if (!/^[1-9]$/.test(e.key)) return
      const n = Number(e.key)
      if (q.type === 'slider5') { if (n <= 5) commit({ status: 'answered', value: String(n) }, false); return }
      const opt = q.options[n - 1]
      if (!opt) return
      e.preventDefault()
      if (q.type === 'multi') {
        const sel = cur?.status === 'answered' && Array.isArray(cur.value) ? cur.value : []
        let next: string[]
        if (sel.includes(opt.value)) next = sel.filter((x) => x !== opt.value)
        else if (opt.exclusive) next = [opt.value]
        else next = [...sel.filter((x) => !q.options.find((o) => o.value === x)?.exclusive), opt.value]
        commit(next.length ? { status: 'answered', value: next } : { status: 'skipped' }, false)
      } else {
        commit({ status: 'answered', value: opt.value }, !opt.other)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [q, commit, decline, skip, onBack, onNext, isPresent])

  return (
    <div className="flex flex-col gap-5">
      {eyebrow && <div className="text-[13px] font-medium uppercase tracking-[0.12em] text-sage-deep">{eyebrow}</div>}
      <h2 id={`${q.id}-prompt`} ref={heading} tabIndex={-1} data-autofocus
        className="font-serif text-[23px] leading-[1.2] font-medium text-balance sm:text-[30px]">
        {q.prompt}
      </h2>
      {q.help && <p className="-mt-2 text-[16px] leading-relaxed text-ink-soft">{q.help}</p>}
      {q.illustration === 'greenMap' && <GreenMap className="h-auto w-full max-w-[320px] self-center" />}

      {q.why && <div>
        <button type="button" onClick={() => setWhyOpen((o) => !o)} aria-expanded={whyOpen} aria-controls={`${q.id}-why`}
          className="inline-flex min-h-[44px] items-center gap-1.5 text-[14px] font-medium text-sage-deep hover:text-ink">
          Why we ask
          <span className={`inline-flex ${whyOpen ? 'rotate-180' : ''}`}><Icon name="chevron" size={16} /></span>
        </button>
          {whyOpen && (
            <p id={`${q.id}-why`} className="text-[15px] leading-relaxed text-ink-soft">
              <span className="block border-l-2 border-moss-ink pl-3">
                {q.why}
                {q.sources?.length ? (
                  <span className="mt-1 block text-[13px]">
                    {q.sources.length > 1 ? 'Sources' : 'Source'}:{' '}
                    {q.sources.map((s, n) => (
                      <span key={s.url}>
                        {n > 0 && '; '}
                        <a href={s.url} target="_blank" rel="noreferrer" className="text-sage-deep underline underline-offset-2 hover:text-ink">
                          {s.label}
                        </a>
                      </span>
                    ))}
                  </span>
                ) : null}
              </span>
            </p>
          )}
      </div>}

      <div className="flex flex-col gap-2">
        <Control q={q} answer={answer} commit={commit} />
        {q.type === 'chips' ? (
          <button type="button" role="radio" aria-checked={answer?.status === 'declined'} onClick={decline}
            className={`min-h-[48px] self-start rounded-full border px-5 text-[16px] transition-colors ${answer?.status === 'declined' ? 'border-clay-deep bg-clay-tint' : 'border-line bg-card hover:border-clay-deep'}`}>
            Prefer not to say
          </button>
        ) : (
          <Choice selected={answer?.status === 'declined'} onClick={decline}
            className={LIST_TYPES.has(q.type) ? '' : 'mt-2 !w-auto self-start'}>
            Prefer not to say
          </Choice>
        )}
      </div>

      {answers && setAnswer && <FollowUps parent={q} items={branch} answers={answers} setAnswer={setAnswer} />}

      <div className="flex items-center justify-between gap-3">
        <button type="button" onClick={onBack} className="inline-flex min-h-[44px] items-center gap-1 rounded-full px-3 text-[15px] text-ink-soft hover:text-ink">
          <Icon name="back" size={18} /> Back
        </button>
        <div className="flex items-center gap-2">
          <button type="button" onClick={skip} className="min-h-[44px] rounded-full px-4 text-[15px] text-ink-soft underline-offset-4 hover:text-ink hover:underline">
            Skip
          </button>
          {(
            <button type="button" onClick={onNext} disabled={!canNext}
              className="inline-flex min-h-[44px] items-center gap-1 rounded-full bg-ink px-5 press text-[15px] font-medium text-paper transition-opacity disabled:opacity-30">
              Next <Icon name="next" size={18} />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
