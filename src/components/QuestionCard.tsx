import { AnimatePresence, motion, useIsPresent } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'
import type { Answer, Question } from '../types'
import { Choice, Control } from './Controls'
import { Icon } from './Icon'

interface Props {
  q: Question
  answer: Answer | undefined
  onAnswer: (a: Answer) => void
  onNext: () => void
  onBack: () => void
  eyebrow?: React.ReactNode
}

const AUTO_TYPES = new Set(['single', 'chips', 'singleWithOther'])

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

export function QuestionCard({ q, answer, onAnswer, onNext, onBack, eyebrow }: Props) {
  const [whyOpen, setWhyOpen] = useState(false)
  const timer = useRef<number | undefined>(undefined)
  const heading = useRef<HTMLHeadingElement>(null)
  const latest = useRef(answer)
  latest.current = answer

  useEffect(() => { heading.current?.focus({ preventScroll: true }) }, [q.id])
  // While a card animates out it is still mounted: stop its timer and its keys.
  const isPresent = useIsPresent()
  useEffect(() => { if (!isPresent) window.clearTimeout(timer.current) }, [isPresent])
  useEffect(() => () => window.clearTimeout(timer.current), [])

  const commit = useCallback((a: Answer, auto: boolean) => {
    onAnswer(a)
    window.clearTimeout(timer.current)
    if (auto) timer.current = window.setTimeout(onNext, 300)
  }, [onAnswer, onNext])

  const decline = useCallback(() => commit({ status: 'declined' }, true), [commit])
  const skip = useCallback(() => { window.clearTimeout(timer.current); onAnswer({ status: 'skipped' }); onNext() }, [onAnswer, onNext])
  const canNext = hasValue(answer)
  const showNext = !AUTO_TYPES.has(q.type) || (answer?.status === 'answered' && q.options.find((o) => o.value === answer.value)?.other)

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

      <div>
        <button type="button" onClick={() => setWhyOpen((o) => !o)} aria-expanded={whyOpen} aria-controls={`${q.id}-why`}
          className="inline-flex min-h-[44px] items-center gap-1.5 text-[14px] font-medium text-sage-deep hover:text-ink">
          Why we ask
          <motion.span animate={{ rotate: whyOpen ? 180 : 0 }} className="inline-flex"><Icon name="chevron" size={16} /></motion.span>
        </button>
        <AnimatePresence initial={false}>
          {whyOpen && (
            <motion.p id={`${q.id}-why`} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden text-[15px] leading-relaxed text-ink-soft">
              <span className="block border-l-2 border-sage pl-3">{q.why}</span>
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      <Control q={q} answer={answer} commit={commit} />

      <div className="border-t border-dashed border-line pt-3">
        <Choice hint={0} selected={answer?.status === 'declined'} onClick={decline} className="!bg-transparent">
          <span className="text-ink-soft">Prefer not to say</span>
        </Choice>
      </div>

      <div className="flex items-center justify-between gap-3">
        <button type="button" onClick={onBack} className="inline-flex min-h-[44px] items-center gap-1 rounded-full px-3 text-[15px] text-ink-soft hover:text-ink">
          <Icon name="back" size={18} /> Back
        </button>
        <div className="flex items-center gap-2">
          <button type="button" onClick={skip} className="min-h-[44px] rounded-full px-4 text-[15px] text-ink-soft underline-offset-4 hover:text-ink hover:underline">
            Skip
          </button>
          {showNext && (
            <button type="button" onClick={onNext} disabled={!canNext}
              className="inline-flex min-h-[44px] items-center gap-1 rounded-full bg-ink px-5 text-[15px] font-medium text-paper transition-opacity disabled:opacity-30">
              Next <Icon name="next" size={18} />
            </button>
          )}
        </div>
      </div>
      <p className="hidden text-center text-[12px] text-ink-soft sm:block" aria-hidden="true">
        Keys: number to pick · 0 prefer not to say · Enter next · Backspace back · S skip
      </p>
    </div>
  )
}
