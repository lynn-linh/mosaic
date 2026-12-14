import { AnimatePresence, motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import { aboutItems, closeItems, stages, warmup } from '../data'
import { formatAnswer } from '../format'
import type { Step } from '../flow'
import type { Answers, Question } from '../types'
import type { Survey } from '../useSurvey'
import { About } from '../components/About'
import { AlmostDone } from '../components/AlmostDone'
import { Winding } from '../components/Art'
import { Footer } from '../components/Footer'
import { Icon } from '../components/Icon'
import { InfoSheet } from '../components/InfoSheet'
import { IntroCard } from '../components/IntroCard'
import { QuestionCard } from '../components/QuestionCard'
import { AnswerRow, SummaryActions, SummaryHeader, visible } from '../components/Summary'
import { Welcome } from '../components/Welcome'

/** Variant B: the same questions, walked through as a life, from growing up to today. */
export function Timeline({ s }: { s: Survey }) {
  const stageItems = useMemo(() => itemsByStage(s.steps), [s.steps])

  if (s.screen === 'about') return <Shell s={s}><About onBack={s.closeAbout} /></Shell>
  if (s.screen === 'info') return <Shell s={s}><InfoSheet onContinue={s.begin} onBack={s.toWelcome} /></Shell>
  if (s.screen === 'welcome') {
    return (
      <Shell s={s}>
        <Welcome s={s} art={<Winding className="w-full" />} />
      </Shell>
    )
  }
  const step = s.step
  if (step.kind === 'summary') return <Shell s={s}><TimelineSummary s={s} stageItems={stageItems} /></Shell>

  return (
    <Shell s={s}>
      <header className="mx-auto w-full max-w-[920px] px-5 pt-5">
        <LifeLine s={s} stageItems={stageItems} />
      </header>
      <main className="mx-auto grid w-full max-w-[920px] flex-1 gap-10 px-4 pt-6 pb-4 sm:px-5 lg:grid-cols-[280px_minmax(0,1fr)]">
        <StorySoFar s={s} stageItems={stageItems} />
        <div className="relative mx-auto w-full max-w-[560px] overflow-x-clip">
          <AnimatePresence mode="wait" custom={s.dir} initial={false}>
            <motion.section key={s.i} custom={s.dir} variants={slide} initial="enter" animate="center" exit="exit"
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="rounded-[20px] border border-line bg-card p-6 sm:p-9">
              {step.kind === 'intro' && (
                <IntroCard label={`Chapter ${step.group + 1} of ${stages.length}`} name={step.g.name} line={step.g.line} icon={step.g.icon}
                  onDone={s.next} onBack={s.back} />
              )}
              {step.kind === 'almost' && <AlmostDone answers={s.answers} setAnswer={s.setAnswer} onNext={s.next} onBack={s.back} />}
              {step.kind === 'question' && (
                <QuestionCard q={step.q} answer={s.answers[step.q.id]} onAnswer={(a) => s.setAnswer(step.q.id, a)}
                  onNext={s.next} onBack={s.back} eyebrow={eyebrowFor(step)} />
              )}
            </motion.section>
          </AnimatePresence>
        </div>
      </main>
    </Shell>
  )
}

const slide = {
  enter: (d: number) => ({ opacity: 0, x: d > 0 ? 70 : -70 }),
  center: { opacity: 1, x: 0 },
  exit: (d: number) => ({ opacity: 0, x: d > 0 ? -70 : 70 }),
}

function itemsByStage(steps: Step[]): Question[][] {
  return stages.map((_, gi) => steps.flatMap((st) => (st.kind === 'question' && st.group === gi ? [st.q] : [])))
}

function eyebrowFor(step: Step) {
  if (step.kind !== 'question') return undefined
  if (step.q.id === warmup.id) return 'The start of your timeline'
  if (step.group >= stages.length) return 'Optional'
  return stages[step.group].name
}

function Shell({ s, children }: { s: Survey; children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      {children}
      {s.screen !== 'about' && <Footer onAbout={s.openAbout} />}
    </div>
  )
}

const answered = (answers: Answers, id: string) => !!answers[id] && answers[id].status !== 'skipped'

/** A horizontal life line from birth to today. A vine grows along it; each answer adds a leaf. */
function LifeLine({ s, stageItems }: { s: Survey; stageItems: Question[][] }) {
  const step = s.step
  const n = stages.length
  let pos = 0
  if (step.group >= n) pos = 1
  else if (step.group >= 0) {
    const items = stageItems[step.group]
    const k = step.kind === 'question' ? items.findIndex((q) => q.id === step.q.id) + 1 : 0
    pos = (step.group + k / (items.length + 1)) / n
  }
  const born = s.answers[warmup.id]
  const bornLabel = born?.status === 'answered' ? `Born ${formatAnswer(warmup, born)}` : 'Born'
  const here = step.group < 0 ? 'Start' : step.group >= n ? 'Today' : stages[step.group].name

  return (
    <nav aria-label={`Your timeline: ${here}`}>
      <div className="flex items-center justify-between text-[12px] text-ink-soft">
        <span>{bornLabel}</span><span>Today</span>
      </div>
      <div className="relative mt-2 h-8">
        <div aria-hidden="true" className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 rounded-full bg-line" />
        <motion.div aria-hidden="true" className="absolute left-0 top-1/2 h-[3px] -translate-y-1/2 rounded-full bg-sage"
          initial={false} animate={{ width: `${pos * 100}%` }} transition={{ duration: 0.5, ease: 'easeOut' }} />
        {/* leaves: one per question, sprouting once answered */}
        {stageItems.map((items, gi) => items.map((q, k) => {
          const x = ((gi + (k + 1) / (items.length + 1)) / n) * 100
          const on = answered(s.answers, q.id)
          return (
            <motion.span key={q.id} aria-hidden="true" className="absolute top-1/2 text-sage-deep" style={{ left: `${x}%` }}
              initial={false} animate={{ opacity: on ? 1 : 0, scale: on ? 1 : 0.3, y: k % 2 ? 2 : -16, x: '-50%' }} transition={{ duration: 0.35 }}>
              <svg width="12" height="14" viewBox="0 0 12 14"><path d={k % 2 ? 'M6 0 C1 3 1 9 6 14 C11 9 11 3 6 0Z' : 'M6 14 C1 11 1 5 6 0 C11 5 11 11 6 14Z'} fill="currentColor" opacity=".75" /></svg>
            </motion.span>
          )
        }))}
        {stages.map((g, gi) => (
          <span key={g.id} aria-hidden="true" className="absolute top-1/2 h-3 w-[2px] -translate-y-1/2 bg-[#CFC4B4]" style={{ left: `${(gi / n) * 100}%` }} />
        ))}
        <motion.span aria-hidden="true" className="absolute top-1/2 h-4 w-4" initial={false}
          animate={{ left: `${pos * 100}%` }} style={{ x: '-50%', y: '-50%' }} transition={{ duration: 0.5, ease: 'easeOut' }}>
          <span className="pulse-soft absolute inset-[-4px] rounded-full bg-clay/30" />
          <span className="absolute inset-0 rounded-full border-2 border-card bg-clay" />
        </motion.span>
      </div>
      <ol className="mt-1 grid grid-cols-4 text-[12px]">
        {stages.map((g, gi) => (
          <li key={g.id} aria-current={gi === step.group ? 'step' : undefined}
            className={`text-center ${gi === step.group ? 'font-semibold text-ink' : 'text-ink-soft'} ${gi < step.group ? 'text-sage-deep' : ''}`}>
            <span className={gi === step.group ? '' : 'max-sm:sr-only'}>{g.name}</span>
          </li>
        ))}
      </ol>
    </nav>
  )
}

/** Desktop side panel: the participant's own answers so far, collecting along the timeline. */
function StorySoFar({ s, stageItems }: { s: Survey; stageItems: Question[][] }) {
  const cur = s.step.group
  return (
    <aside aria-label="Your timeline so far" className="hidden lg:block">
      <p className="font-serif text-[19px]">Your timeline so far</p>
      <ol className="mt-4 border-l-2 border-line pl-5">
        {stages.map((g, gi) => {
          if (gi > cur) return (
            <li key={g.id} className="relative pb-5 text-[14px] text-ink-soft/80">
              <span aria-hidden="true" className="absolute -left-[27px] top-1 h-3 w-3 rounded-full border-2 border-line bg-paper" />
              {g.name}
            </li>
          )
          const rows = stageItems[gi].filter((q) => answered(s.answers, q.id))
          return (
            <li key={g.id} className="relative pb-5">
              <span aria-hidden="true" className={`absolute -left-[27px] top-1 h-3 w-3 rounded-full ${gi === cur ? 'bg-clay' : 'bg-sage'}`} />
              <p className={`text-[14px] font-semibold ${gi === cur ? 'text-ink' : 'text-sage-deep'}`}>{g.name}</p>
              <ul className="mt-1 space-y-1">
                <AnimatePresence initial={false}>
                  {rows.map((q) => (
                    <motion.li key={q.id} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}
                      className="text-[13px] leading-snug text-ink-soft">
                      {q.short}: <span className="text-ink">{formatAnswer(q, s.answers[q.id])}</span>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
            </li>
          )
        })}
      </ol>
    </aside>
  )
}

function TimelineSummary({ s, stageItems }: { s: Survey; stageItems: Question[][] }) {
  const [showAll, setShowAll] = useState(false)
  const born = s.answers[warmup.id]
  const nodes = [
    { id: 'start', name: born?.status === 'answered' ? `Born in the ${formatAnswer(warmup, born)}` : 'The start', items: [warmup] },
    ...stages.map((g, gi) => ({ id: g.id, name: g.name, items: stageItems[gi] })),
    { id: 'close', name: 'Last questions', items: closeItems },
    { id: 'you', name: 'About you', items: aboutItems },
  ]
  let shown = 0
  return (
    <main className="mx-auto flex w-full max-w-[600px] flex-1 flex-col gap-8 px-5 py-8">
      <SummaryHeader />
      <ol className="relative ml-3 border-l-2 border-sage/60 pl-7">
        {nodes.map((g) => {
          // birth decade is already in the node title, so only list it again in the full view
          const rows = g.id === 'start' && born?.status === 'answered' && !showAll ? [] : visible(g.items, s.answers, showAll)
          const keepNode = g.id === 'start' || rows.length > 0
          if (!keepNode) return null
          const delay = 0.3 + 0.18 * shown++
          return (
            <motion.li key={g.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay, duration: 0.4 }}
              className="relative pb-7 last:pb-2">
              <span aria-hidden="true" className="absolute -left-[38px] top-1.5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-paper bg-sage" />
              <h2 className="font-serif text-[22px] font-medium leading-tight">{g.name}</h2>
              {rows.length > 0 && (
                <dl className="mt-2 divide-y divide-line rounded-[20px] border border-line bg-card px-5 py-1">
                  {rows.map((q) => <AnswerRow key={q.id} q={q} answers={s.answers} />)}
                </dl>
              )}
            </motion.li>
          )
        })}
        <li className="relative">
          <span aria-hidden="true" className="absolute -left-[42px] -top-1 flex h-7 w-7 items-center justify-center rounded-full bg-clay-tint text-clay-deep">
            <Icon name="sun" size={18} />
          </span>
          <p className="font-serif text-[18px] text-ink-soft">Today</p>
        </li>
      </ol>
      <SummaryActions showAll={showAll} setShowAll={setShowAll} onDone={s.done} onDownload={s.download} />
    </main>
  )
}
