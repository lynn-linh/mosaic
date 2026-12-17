import { useCallback, useEffect, useState } from 'react'
import { allItems, closeItems, followUps, isAsked, warmup } from '../data'
import { buildSteps, type Variant } from '../flow'
import type { Answer, Answers, Question } from '../types'
import { downloadAnswers } from '../useSurvey'
import { Choice, Control } from './Controls'
import { FollowUps } from './FollowUps'
import { UnitToggle } from './UnitToggle'
import { hasDistance, inUnits, useUnits } from '../units'
import { Icon } from './Icon'

/** The whole questionnaire on one scrolling page, in the order of the participant's version, and answerable.
 *  Answers here are kept in this browser only (their own storage key), can be downloaded, and are never sent:
 *  they are not part of the A or B flow, so they don't affect the A/B usage records.
 *  Follow-ups sit in a collapsible section under their parent and open by themselves when they apply. */
const STORE = 'merq-proxy-onepage'
const load = (): { answers: Answers; startedAt: number | null } => {
  try { return JSON.parse(localStorage.getItem(STORE) ?? '') } catch { return { answers: {}, startedAt: null } }
}

export function FullList({ variant, onBack }: { variant: Variant; onBack: () => void }) {
  const sections = sectionsFor(variant)
  const [state, setState] = useState(load)
  const { answers } = state

  useEffect(() => {
    try { localStorage.setItem(STORE, JSON.stringify(state)) } catch { /* private mode etc. */ }
  }, [state])

  const setAnswer = useCallback((id: string, a: Answer) => {
    setState((s) => ({ answers: { ...s.answers, [id]: a }, startedAt: s.startedAt ?? Date.now() }))
  }, [])
  // Clearing asks first, with the number of responses that will go.
  const [confirming, setConfirming] = useState(false)
  const responses = Object.values(answers).filter((a) => a.status !== 'skipped').length
  const clear = () => { setState({ answers: {}, startedAt: null }); setConfirming(false) }

  const asked = allItems.filter((q) => isAsked(q, answers))
  const done = asked.filter((q) => answered(answers[q.id])).length

  return (
    <main className="mx-auto w-full max-w-[640px] flex-1 px-5 py-8">
      <button type="button" onClick={onBack} autoFocus className="inline-flex min-h-[44px] items-center gap-1 text-[15px] text-ink-soft hover:text-ink">
        <Icon name="back" size={18} /> Back
      </button>
      <h1 className="mt-4 font-serif text-[34px] leading-tight font-medium">Mosaic: the questionnaire</h1>
      <p className="mt-3 text-[17px] leading-relaxed">
        Every question on one page. Follow-up questions may appear for certain responses.
      </p>
      <div className="mt-4 rounded-[16px] border border-moss-ink bg-sage-tint shadow-hard px-5 py-4 text-[16px] leading-relaxed">
        <p className="font-medium text-moss-ink">Every question is optional.</p>
        <p className="mt-1">Nothing on this page is recorded.</p>
      </div>

      {sections.map((sec) => (
        <section key={sec.name} className="mt-10" aria-labelledby={`sec-${slug(sec.name)}`}>
          <h2 id={`sec-${slug(sec.name)}`} className="border-b border-line pb-2 font-serif text-[24px] leading-tight font-medium">{sec.name}</h2>
          {sec.line && <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{sec.line}</p>}
          <ol className="mt-4 flex flex-col gap-4">
            {sec.items.map((q) => <Item key={q.id} q={q} answers={answers} setAnswer={setAnswer} />)}
          </ol>
        </section>
      ))}

      <section aria-label="Your answers" className="mt-10 rounded-[16px] border border-line bg-card shadow-hard px-5 py-5">
        <p className="text-[16px]">You've answered {done} of the {asked.length} questions that apply to you.</p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button type="button" disabled={!done}
            onClick={() => downloadAnswers(answers, { version: 'One-page list', startedAt: state.startedAt, finishedAt: Date.now(), filename: 'my-answers-one-page.json' })}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-ink px-5 press text-[15px] font-medium text-paper disabled:opacity-30">
            <Icon name="download" size={18} /> Download my answers
          </button>
          <button type="button" disabled={!responses || confirming} onClick={() => setConfirming(true)}
            className="min-h-[44px] rounded-full border border-line bg-card press px-5 text-[15px] hover:border-ink disabled:opacity-30">
            Clear all
          </button>
        </div>
        {confirming && (
          <div role="alertdialog" aria-labelledby="clear-q" className="mt-4 rounded-[12px] border border-clay-deep bg-clay-tint px-4 py-4">
            <p id="clear-q" className="text-[16px] leading-relaxed">
              This will clear all {responses} {responses === 1 ? 'response' : 'responses'}. Are you sure you want to proceed?
            </p>
            <div className="mt-3 flex flex-wrap gap-3">
              <button type="button" onClick={clear}
                className="min-h-[44px] rounded-full bg-clay-deep px-5 press text-[15px] font-medium text-card">Yes, clear all</button>
              <button type="button" onClick={() => setConfirming(false)} autoFocus
                className="min-h-[44px] rounded-full border border-line bg-card press px-5 text-[15px] hover:border-ink">Cancel</button>
            </div>
          </div>
        )}
      </section>

      <button type="button" onClick={onBack} className="mt-8 inline-flex min-h-[44px] items-center gap-1 text-[15px] text-ink-soft hover:text-ink">
        <Icon name="back" size={18} /> Back
      </button>
    </main>
  )
}

const answered = (a: Answer | undefined) => !!a && a.status !== 'skipped'

type Section = { name: string; line?: string; items: Question[] }

function sectionsFor(v: Variant): Section[] {
  const out: Section[] = [{ name: 'Begin', items: [warmup] }]
  let after: Section | null = null
  for (const st of buildSteps(v, true)) {
    if (st.kind === 'intro') out.push({ name: st.g.name, line: st.g.line, items: [] })
    else if (st.kind === 'almost') {
      out.push({ name: 'Last questions', items: closeItems })
    } else if (st.kind === 'question' && st.q.id !== warmup.id && !st.q.showIf) {
      if (st.group >= 0 && st.group < 4) out[out.length - 1].items.push(st.q)
      else {
        if (!after) { after = { name: 'About you', items: [] }; out.push(after) }
        after.items.push(st.q)
      }
    }
  }
  return out
}

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-')
const LIST_TYPES = new Set(['single', 'multi', 'singleWithOther'])

function Item({ q, answers, setAnswer }: { q: Question; answers: Answers; setAnswer: (id: string, a: Answer) => void }) {
  const a = answers[q.id]
  const branch = followUps.filter((f) => f.showIf?.id === q.id)
  const commit = useCallback((x: Answer) => setAnswer(q.id, x), [q.id, setAnswer])
  const decline = () => setAnswer(q.id, { status: 'declined' })
  const units = useUnits()
  return (
    <li className="rounded-[16px] border border-line bg-card shadow-hard px-5 py-5">
      <p id={`${q.id}-prompt`} className="font-serif text-[19px] leading-snug">{inUnits(q.prompt, units)}</p>
      {hasDistance(q.prompt) && <UnitToggle className="mt-3" />}
      {q.help && <p className="mt-1 text-[15px] leading-relaxed text-ink-soft">{q.help}</p>}
      <div className="mt-3 flex flex-col gap-2">
        <Control q={q} answer={a} commit={commit} />
        {q.type === 'chips' ? (
          <button type="button" role="radio" aria-checked={a?.status === 'declined'} onClick={decline}
            className={`min-h-[48px] self-start rounded-full border px-5 text-[16px] transition-colors ${a?.status === 'declined' ? 'border-clay-deep bg-clay-tint' : 'border-line bg-card hover:border-clay-deep'}`}>
            Prefer not to say
          </button>
        ) : (
          <Choice selected={a?.status === 'declined'} onClick={decline} className={LIST_TYPES.has(q.type) ? '' : 'mt-2 !w-auto self-start'}>
            Prefer not to say
          </Choice>
        )}
      </div>
      {branch.length > 0 && <FollowUpSection parent={q} items={branch} answers={answers} setAnswer={setAnswer} />}
    </li>
  )
}

/** Follow-ups in a collapsible section. Once the answer above calls for them they open and can be answered;
 *  until then they can still be opened to read, with what would bring them up. */
function FollowUpSection({ parent, items, answers, setAnswer }: {
  parent: Question; items: Question[]; answers: Answers; setAnswer: (id: string, a: Answer) => void
}) {
  const live = items.filter((f) => isAsked(f, answers))
  const [open, setOpen] = useState(false)
  useEffect(() => { if (live.length) setOpen(true) }, [live.length])

  const label = (v: string) => parent.options.find((o) => o.value === v)?.label ?? v
  const triggers = [...new Set(items.flatMap((f) => f.showIf?.in ?? []))].map((v) => `“${label(v)}”`)
  const when = triggers.length > 2 ? 'Only if you pick one of the places above' : `Only if you answer ${triggers.join(' or ')}`
  const count = live.length || items.length

  return (
    <details open={open} onToggle={(e) => setOpen((e.currentTarget as HTMLDetailsElement).open)} className="group mt-4 border-t border-line pt-3">
      <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-2 [&::-webkit-details-marker]:hidden">
        <span>
          <span className="block text-[15px] font-medium text-moss-ink">
            Optional follow-up {count === 1 ? 'question' : `questions (${count})`}
          </span>
          <span className="block text-[13px] text-ink-soft">{live.length ? 'These apply because of your answer above.' : `${when}.`}</span>
        </span>
        <span className="inline-flex text-moss-ink group-open:rotate-180"><Icon name="chevron" size={16} /></span>
      </summary>
      <div className="mt-3">
        {live.length
          ? <FollowUps parent={parent} items={live} answers={answers} setAnswer={setAnswer} />
          : <Preview parent={parent} items={items} label={label} />}
      </div>
    </details>
  )
}

/** Read-only view of follow-ups that don't apply yet. */
function Preview({ items, label }: { parent: Question; items: Question[]; label: (v: string) => string }) {
  const units = useUnits()
  return (
    <ol className="flex flex-col gap-3 border-l-2 border-line pl-4">
      {items.map((f) => (
        <li key={f.id}>
          <p className="text-[14px] font-medium text-ink-soft">
            If you answer {(f.showIf?.in ?? []).map((v) => `“${label(v)}”`).join(' or ')}
          </p>
          <p className="mt-1 font-serif text-[17px] leading-snug text-ink-soft">{inUnits(f.prompt, units)}</p>
          <p className="mt-1 text-[14px] text-ink-soft">{f.options.map((o) => o.label).join(' · ')} · Prefer not to say</p>
        </li>
      ))}
    </ol>
  )
}
