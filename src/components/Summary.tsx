import { motion } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { allItems } from '../data'
import { formatAnswer } from '../format'
import type { Answers, Question } from '../types'
import { Bloom } from './Art'
import { Icon } from './Icon'

export function SummaryHeader() {
  const h = useRef<HTMLHeadingElement>(null)
  useEffect(() => { h.current?.focus({ preventScroll: true }) }, [])
  return (
    <div className="flex flex-col items-center text-center">
      <Bloom className="h-28 w-28" />
      <h1 ref={h} tabIndex={-1} data-autofocus className="mt-2 font-serif text-[30px] leading-tight font-medium sm:text-[38px]">
        Thank you. Here's what you shared.
      </h1>
    </div>
  )
}

/** Rows to show: answered (incl. Prefer not to say) by default, every item when showAll. */
export function visible(items: Question[], answers: Answers, showAll: boolean) {
  return items.filter((q) => showAll || (answers[q.id] && answers[q.id].status !== 'skipped'))
}

export function AnswerRow({ q, answers }: { q: Question; answers: Answers }) {
  const a = answers[q.id]
  const muted = !a || a.status !== 'answered'
  return (
    <div className="grid gap-0.5 py-2.5 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] sm:gap-4">
      <dt className="text-[14px] text-ink-soft">{q.short}</dt>
      <dd className={`text-[16px] ${muted ? 'text-ink-soft italic' : 'text-ink'}`}>{formatAnswer(q, a)}</dd>
    </div>
  )
}

export function SummaryActions({ showAll, setShowAll, onDone, onDownload }: {
  showAll: boolean; setShowAll: (b: boolean) => void; onDone: () => void; onDownload: () => void
}) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="flex flex-col items-center gap-4">
      <button type="button" onClick={() => setShowAll(!showAll)} aria-expanded={showAll}
        className="min-h-[44px] text-[15px] text-sage-deep underline underline-offset-4 hover:text-ink">
        {showAll ? 'Show only what I answered' : `See all ${allItems.length} answers`}
      </button>
      <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
        <button type="button" onClick={onDownload}
          className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border border-ink/25 px-6 text-[16px] hover:border-ink">
          <Icon name="download" size={20} /> Download my answers
        </button>
        <button type="button" onClick={onDone} className="min-h-[52px] rounded-full bg-ink px-8 text-[16px] font-medium text-paper">Done</button>
      </div>
      <p className="max-w-[40ch] text-center text-[13px] text-ink-soft">Done clears your answers from this browser.</p>
    </motion.div>
  )
}
