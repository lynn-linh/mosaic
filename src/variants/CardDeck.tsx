import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { aboutItems, closeItems, modules, warmup } from '../data'
import { questions } from '../data'
import type { Question } from '../types'
import type { Survey } from '../useSurvey'
import { About } from '../components/About'
import { AlmostDone } from '../components/AlmostDone'
import { Deck } from '../components/Art'
import { Footer } from '../components/Footer'
import { Icon } from '../components/Icon'
import { InfoSheet } from '../components/InfoSheet'
import { IntroCard } from '../components/IntroCard'
import { QuestionCard } from '../components/QuestionCard'
import { AnswerRow, SummaryActions, SummaryHeader, visible } from '../components/Summary'
import { Welcome } from '../components/Welcome'

/** Variant A: one card deck, dealt topic by topic. */
export function CardDeck({ s }: { s: Survey }) {
  if (s.screen === 'about') return <Shell s={s}><About onBack={s.closeAbout} /></Shell>
  if (s.screen === 'info') return <Shell s={s}><InfoSheet onContinue={s.begin} onBack={s.toWelcome} /></Shell>
  if (s.screen === 'welcome') {
    return (
      <Shell s={s}>
        <Welcome s={s} art={<Deck className="h-32 w-auto self-start" />} />
      </Shell>
    )
  }
  const step = s.step
  if (step.kind === 'summary') return <Shell s={s}><DeckSummary s={s} /></Shell>

  return (
    <Shell s={s}>
      <header className="mx-auto w-full max-w-[560px] px-5 pt-5">
        <ProgressPath current={step.group} />
      </header>
      <main className="mx-auto w-full max-w-[560px] flex-1 px-4 pt-6 pb-4 sm:px-5">
        <div className="relative">
          {/* the rest of the deck, peeking out behind the current card */}
          <div aria-hidden="true" className="absolute inset-x-3 top-3 bottom-[-12px] rounded-[20px] border border-line bg-[#F1EBE1] rotate-[1.2deg]" />
          <div aria-hidden="true" className="absolute inset-x-1.5 top-1.5 bottom-[-6px] rounded-[20px] border border-line bg-[#F8F3EB] -rotate-[0.8deg]" />
          <AnimatePresence mode="wait" custom={s.dir} initial={false}>
            <motion.section key={s.i} custom={s.dir} variants={cardMotion} initial="enter" animate="center" exit="exit"
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="relative rounded-[20px] border border-line bg-card p-6 sm:p-9">
              {step.kind === 'intro' && (
                <IntroCard label={`Part ${step.group + 1} of ${modules.length}`} name={step.g.name} line={step.g.line} icon={step.g.icon}
                  onDone={s.next} onBack={s.back} />
              )}
              {step.kind === 'almost' && <AlmostDone answers={s.answers} setAnswer={s.setAnswer} onNext={s.next} onBack={s.back} />}
              {step.kind === 'question' && (
                <QuestionCard q={step.q} answer={s.answers[step.q.id]} onAnswer={(a) => s.setAnswer(step.q.id, a)}
                  onNext={s.next} onBack={s.back} eyebrow={eyebrowFor(step.q)} />
              )}
            </motion.section>
          </AnimatePresence>
        </div>
      </main>
    </Shell>
  )
}

const cardMotion = {
  enter: (d: number) => ({ opacity: 0, y: d > 0 ? 14 : 0, x: d > 0 ? 0 : -60, scale: d > 0 ? 0.97 : 1 }),
  center: { opacity: 1, x: 0, y: 0, scale: 1, rotate: 0 },
  exit: (d: number) => ({ opacity: 0, x: d > 0 ? -90 : 60, rotate: d > 0 ? -4 : 2 }),
}

function eyebrowFor(q: Question) {
  if (q.id === warmup.id) return 'Warm-up'
  if (q.module === 'about') return 'Optional'
  const m = modules.find((x) => x.id === q.module)
  if (!m) return undefined
  const inModule = questions.filter((x) => x.module === m.id)
  return `${m.name} · ${inModule.findIndex((x) => x.id === q.id) + 1} of ${inModule.length}`
}

function Shell({ s, children }: { s: Survey; children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      {children}
      {s.screen !== 'about' && <Footer onAbout={s.openAbout} />}
    </div>
  )
}

/** A thin path with four stops, one per topic. Current stop pulses; finished stops fill sage. */
function ProgressPath({ current }: { current: number }) {
  const n = modules.length
  const label = current < 0 ? 'Warm-up' : current >= n ? 'Last questions' : `${modules[current].name}, part ${current + 1} of ${n}`
  return (
    <nav aria-label={`Progress: ${label}`}>
      <div className="relative">
        <div aria-hidden="true" className="absolute left-[12.5%] right-[12.5%] top-[17px] h-[2px] bg-line" />
        <motion.div aria-hidden="true" className="absolute left-[12.5%] top-[17px] h-[2px] bg-sage" initial={false}
          animate={{ width: `${(Math.max(0, Math.min(current, n - 1)) / (n - 1)) * 75}%` }} transition={{ duration: 0.4 }} />
        <ol className="relative flex items-start justify-between">
        {modules.map((m, i) => {
          const done = i < current
          const here = i === current
          return (
            <li key={m.id} aria-current={here ? 'step' : undefined} className="relative z-10 flex w-1/4 flex-col items-center gap-1.5">
              <span className="relative flex h-9 w-9 items-center justify-center">
                {here && <span aria-hidden="true" className="pulse-soft absolute inset-1 rounded-full bg-clay/30" />}
                <span className={`relative flex h-9 w-9 items-center justify-center rounded-full border-2 transition-colors ${
                  done ? 'border-sage bg-sage text-card' : here ? 'border-clay bg-card text-clay-deep' : 'border-line bg-paper text-ink-soft'}`}>
                  <Icon name={done ? 'check' : m.icon} size={18} strokeWidth={done ? 2.4 : 1.7} />
                </span>
              </span>
              <span className={`text-center text-[12px] leading-tight ${here ? 'font-semibold text-ink' : 'text-ink-soft'} ${here ? '' : 'max-sm:sr-only'}`}>{m.name}</span>
            </li>
          )
        })}
        </ol>
      </div>
    </nav>
  )
}

function DeckSummary({ s }: { s: Survey }) {
  const [showAll, setShowAll] = useState(false)
  const groups = [
    { id: 'start', name: 'To start', icon: 'sprout', items: [warmup] },
    ...modules.map((m) => ({ id: m.id, name: m.name, icon: m.icon, items: questions.filter((q) => q.module === m.id) })),
    { id: 'close', name: 'Last questions', icon: 'leaf', items: closeItems },
    { id: 'you', name: 'About you', icon: 'sun', items: aboutItems },
  ]
  let shown = 0
  return (
    <main className="mx-auto flex w-full max-w-[560px] flex-1 flex-col gap-6 px-5 py-8">
      <SummaryHeader />
      {groups.map((g) => {
        const rows = visible(g.items, s.answers, showAll)
        if (!rows.length) return null
        const delay = 0.3 + 0.18 * shown++
        return (
          <motion.section key={g.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay, duration: 0.4 }}
            aria-labelledby={`sum-${g.id}`} className="rounded-[20px] border border-line bg-card px-5 py-4 sm:px-6">
            <h2 id={`sum-${g.id}`} className="flex items-center gap-2 font-serif text-[21px] font-medium">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-sage-tint text-sage-deep"><Icon name={g.icon} size={18} /></span>
              {g.name}
            </h2>
            <dl className="mt-1 divide-y divide-line">
              {rows.map((q) => <AnswerRow key={q.id} q={q} answers={s.answers} />)}
            </dl>
          </motion.section>
        )
      })}
      <SummaryActions showAll={showAll} setShowAll={setShowAll} onDone={s.done} onDownload={s.download} />
    </main>
  )
}
