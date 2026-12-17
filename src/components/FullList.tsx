import { useCallback, useEffect, useState } from 'react'
import { allItems, closeItems, followUps, isAsked } from '../data'
import { buildSteps, type Variant } from '../flow'
import type { Answer, Answers, Question } from '../types'
import { downloadAnswers } from '../useSurvey'
import { Choice, Control } from './Controls'
import { FollowUps } from './FollowUps'
import { UnitToggle } from './UnitToggle'
import { hasDistance, inUnits, useUnits } from '../units'
import { Icon } from './Icon'
import { StuckSticker, stuckRoom, type StuckSpot } from './Art'
import { STAGE_STICKER, Sticker } from './Sticker'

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
  const current = useCurrentSection(sections.map((sec) => `sec-${slug(sec.name)}`))
  const done = asked.filter((q) => answered(answers[q.id])).length

  return (
    <div className="mx-auto grid w-full max-w-[960px] flex-1 gap-10 px-5 py-8 lg:grid-cols-[220px_minmax(0,640px)]">
    <SideNav sections={sections} current={current} />
    <main className="w-full min-w-0">
      <button type="button" onClick={onBack} autoFocus className="inline-flex min-h-[44px] items-center gap-1 text-[15px] text-ink-soft hover:text-ink">
        <Icon name="back" size={18} /> Back
      </button>
      {/* the title stays at the top while scrolling, with a soft edge and a light fade below */}
      <div className="sticky top-0 z-20 -mx-3 mt-2 border-b border-line/20 bg-paper/85 px-3 py-3 backdrop-blur-md">
        <h1 className="font-serif text-[34px] leading-tight font-medium">Mosaic: the questionnaire</h1>
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-full h-6 bg-linear-to-b from-paper/70 to-transparent" />
      </div>
      <p className="mt-3 text-[17px] leading-relaxed">
        Every question on one page. Follow-up questions may appear for certain responses.
      </p>
      <div className="mt-4 rounded-[16px] border border-moss-ink bg-sage-tint shadow-hard px-5 py-4 text-[16px] leading-relaxed">
        <p className="font-medium text-moss-ink">Every question is optional.</p>
        <p className="mt-1">Nothing on this page is recorded.</p>
      </div>

      {sections.map((sec) => (
        <section key={sec.name} className="mt-12" aria-labelledby={`sec-${slug(sec.name)}`}>
          <div className="relative">
            <h2 id={`sec-${slug(sec.name)}`} tabIndex={-1} className="scroll-mt-28 border-b border-line pb-2 font-serif text-[24px] leading-tight font-medium">{sec.name}</h2>
            {/* the chapter's sticker, in the empty space at the end of the heading, stuck on its rule */}
            {sec.icon && STAGE_STICKER[sec.icon] && (
              <span aria-hidden="true" className={`pointer-events-none absolute bottom-0 right-4 translate-y-1/3 drop-shadow-[0_2px_2px_rgba(31,29,26,0.18)] ${SECTION_TILT[sections.indexOf(sec) % SECTION_TILT.length]}`}>
                <Sticker name={STAGE_STICKER[sec.icon]} className="h-20 w-auto" />
              </span>
            )}
          </div>
          {sec.line && <p className={`mt-2 text-[15px] leading-relaxed text-ink-soft ${sec.icon && STAGE_STICKER[sec.icon] ? 'pr-28' : ''}`}>{sec.line}</p>}
          <ol className="mt-9 flex flex-col gap-8">
            {sec.items.map((q) => <Item key={q.id} q={q} spot={spotFor(q.id)} answers={answers} setAnswer={setAnswer} />)}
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
    </div>
  )
}

/** Desktop side panel: the sections of the page, with the one being read marked. Click to jump. */
function SideNav({ sections, current }: { sections: Section[]; current: string | null }) {
  const go = (id: string) => {
    const el = document.getElementById(id)
    if (!el) return
    el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' })
    el.focus({ preventScroll: true })
  }
  const at = sections.findIndex((sec) => `sec-${slug(sec.name)}` === current)
  return (
    <nav aria-label="Sections" className="hidden lg:block">
      <div className="sticky top-6">
        <p className="font-serif text-[19px]">Sections</p>
        <ol className="mt-4 border-l-2 border-line pl-5">
          {sections.map((sec, i) => {
            const id = `sec-${slug(sec.name)}`
            const here = i === at
            const past = at >= 0 && i < at
            return (
              <li key={id} className="relative pb-4">
                <span aria-hidden="true" className={`absolute -left-[27px] top-[9px] h-3 w-3 rounded-full ${here ? 'bg-clay-deep' : past ? 'bg-moss-ink' : 'border-2 border-line bg-paper'}`} />
                <button type="button" onClick={() => go(id)} aria-current={here ? 'location' : undefined}
                  className={`min-h-[32px] text-left text-[14px] hover:text-ink ${here ? 'font-semibold text-ink' : past ? 'font-medium text-moss-ink' : 'text-ink-soft'}`}>
                  {sec.name}
                </button>
              </li>
            )
          })}
        </ol>
      </div>
    </nav>
  )
}

/** The section whose heading was last scrolled past the upper third of the screen. */
function useCurrentSection(ids: string[]) {
  const [current, setCurrent] = useState<string | null>(ids[0] ?? null)
  const key = ids.join('|')
  useEffect(() => {
    const onScroll = () => {
      const line = window.innerHeight * 0.33
      let cur = ids[0] ?? null
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= line) cur = id
      }
      // at the very bottom, the last section is the one being read
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) cur = ids[ids.length - 1]
      setCurrent(cur)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])
  return current
}

const answered = (a: Answer | undefined) => !!a && a.status !== 'skipped'

type Section = { name: string; line?: string; icon?: string; items: Question[] }

function sectionsFor(v: Variant): Section[] {
  const out: Section[] = []
  let after: Section | null = null
  for (const st of buildSteps(v, true)) {
    if (st.kind === 'intro') out.push({ name: st.g.name, line: st.g.line, icon: st.g.icon, items: [] })
    else if (st.kind === 'almost') {
      out.push({ name: 'Last questions', items: closeItems })
    } else if (st.kind === 'question' && !st.q.showIf) {
      if (st.group >= 0 && st.group < 4) out[out.length - 1].items.push(st.q)
      else {
        if (!after) { after = { name: 'About you', items: [] }; out.push(after) }
        after.items.push(st.q)
      }
    }
  }
  return out
}

/** On this page the stickers move around the cards, so they fill different empty spaces as you scroll. */
const SPOTS: StuckSpot[] = ['top-left', 'bottom-right', 'top-right', 'bottom-left']
const illustrated = allItems.filter((q) => q.illustration).map((q) => q.id)
const spotFor = (id: string) => SPOTS[Math.max(0, illustrated.indexOf(id)) % SPOTS.length]
const SECTION_TILT = ['rotate-[6deg]', '-rotate-[5deg]', 'rotate-[3deg]', '-rotate-[7deg]']

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-')
const LIST_TYPES = new Set(['single', 'multi', 'singleWithOther'])

function Item({ q, spot, answers, setAnswer }: { q: Question; spot: StuckSpot; answers: Answers; setAnswer: (id: string, a: Answer) => void }) {
  const a = answers[q.id]
  const branch = followUps.filter((f) => f.showIf?.id === q.id)
  const commit = useCallback((x: Answer) => setAnswer(q.id, x), [q.id, setAnswer])
  const decline = () => setAnswer(q.id, { status: 'declined' })
  const units = useUnits()
  return (
    <li className={`relative rounded-[16px] border border-line bg-card shadow-hard px-5 py-5 ${q.illustration ? stuckRoom(spot) : ''}`}>
      <StuckSticker name={q.illustration} spot={spot} />
      <p id={`${q.id}-prompt`} className="font-serif text-[19px] leading-snug">{inUnits(q.prompt, units)}</p>
      {hasDistance(q.prompt) && <UnitToggle className="mt-3" />}
      {q.help && <p className="mt-1 text-[15px] leading-relaxed text-ink-soft">{q.help}</p>}
      <div className="mt-3 flex flex-col gap-2">
        <Control q={q} answer={a} commit={commit} />
        {/* free text needs no Prefer not to say: leaving it blank is the same */}
        {q.type === 'text' ? null : q.type === 'chips' ? (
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
