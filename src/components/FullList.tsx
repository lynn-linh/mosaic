import { closeItems, followUps, warmup } from '../data'
import { buildSteps, type Variant } from '../flow'
import type { Question } from '../types'
import { Icon } from './Icon'

/** The whole questionnaire on one scrolling page, in the order of the participant's version.
 *  Read-only: nothing here is recorded. Follow-ups sit in a collapsible section under their parent. */
export function FullList({ variant, onBack }: { variant: Variant; onBack: () => void }) {
  const sections = sectionsFor(variant)
  return (
    <main className="mx-auto w-full max-w-[640px] flex-1 px-5 py-8">
      <button type="button" onClick={onBack} autoFocus className="inline-flex min-h-[44px] items-center gap-1 text-[15px] text-ink-soft hover:text-ink">
        <Icon name="back" size={18} /> Back
      </button>
      <h1 className="mt-4 font-serif text-[34px] leading-tight font-medium">The whole questionnaire</h1>
      <p className="mt-3 text-[17px] leading-relaxed text-ink-soft">
        Every question, in the order you'd see them, on one page. Follow-up questions only appear for some answers; open them under each question to read them. Nothing on this page is recorded.
      </p>

      {sections.map((sec) => (
        <section key={sec.name} className="mt-10" aria-labelledby={`sec-${slug(sec.name)}`}>
          <h2 id={`sec-${slug(sec.name)}`} className="border-b border-line pb-2 font-serif text-[24px] leading-tight font-medium">{sec.name}</h2>
          {sec.line && <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{sec.line}</p>}
          <ol className="mt-4 flex flex-col gap-4">
            {sec.items.map((q) => <Item key={q.id} q={q} />)}
          </ol>
        </section>
      ))}

      <button type="button" onClick={onBack} className="mt-10 inline-flex min-h-[44px] items-center gap-1 text-[15px] text-ink-soft hover:text-ink">
        <Icon name="back" size={18} /> Back
      </button>
    </main>
  )
}

type Section = { name: string; line?: string; items: Question[] }

function sectionsFor(v: Variant): Section[] {
  const out: Section[] = [{ name: 'To start', items: [warmup] }]
  let after: Section | null = null
  for (const st of buildSteps(v, true)) {
    if (st.kind === 'intro') out.push({ name: st.g.name, line: st.g.line, items: [] })
    else if (st.kind === 'almost') {
      out.push({ name: 'Last questions', line: 'Optional.', items: closeItems })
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

function Item({ q }: { q: Question }) {
  const branch = followUps.filter((f) => f.showIf?.id === q.id)
  return (
    <li className="rounded-[16px] border border-line bg-card px-5 py-4">
      <p className="font-serif text-[19px] leading-snug">{q.prompt}</p>
      {q.help && <p className="mt-1 text-[15px] leading-relaxed text-ink-soft">{q.help}</p>}
      <Answers q={q} />
      {branch.length > 0 && <FollowUpList parent={q} items={branch} />}
    </li>
  )
}

/** What the participant can answer, as a plain list. "Prefer not to say" is offered on every question. */
function Answers({ q }: { q: Question }) {
  const multi = q.type === 'multi'
  let rows: string[]
  let note: string | undefined
  switch (q.type) {
    case 'slider5': rows = q.scale ?? []; note = 'A five-point scale.'; break
    case 'stepper': rows = []; note = `A number from ${q.steps?.[0]} to ${q.steps?.[q.steps.length - 1]}.`; break
    case 'text': rows = []; note = 'Free text.'; break
    case 'parents':
      rows = (q.fields ?? []).map((f) => `${f.label}: free text, or Not sure`); break
    default:
      rows = q.options.map((o) => (o.other && !/specify/i.test(o.label) ? `${o.label} (please specify)` : o.label))
      if (multi) note = 'Choose any that apply.'
  }
  rows = [...rows, 'Prefer not to say']
  return (
    <div className="mt-3">
      {note && <p className="mb-1.5 text-[14px] text-ink-soft">{note}</p>}
      <ul className="flex flex-col gap-1 text-[15px] leading-snug">
        {rows.map((r) => (
          <li key={r} className="flex items-start gap-2.5">
            <span aria-hidden="true" className={`mt-[5px] h-3 w-3 shrink-0 border border-line ${multi ? 'rounded-[3px]' : 'rounded-full'}`} />
            {r}
          </li>
        ))}
      </ul>
    </div>
  )
}

function FollowUpList({ parent, items }: { parent: Question; items: Question[] }) {
  const label = (v: string) => parent.options.find((o) => o.value === v)?.label ?? v
  const trigger = (f: Question) => (f.showIf?.in ?? []).map((v) => `“${label(v)}”`).join(' or ')
  return (
    <details className="group mt-4 border-t border-line pt-3">
      <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-2 text-[15px] font-medium text-moss-ink [&::-webkit-details-marker]:hidden">
        {items.length === 1 ? '1 follow-up question' : `${items.length} follow-up questions`}
        <span className="inline-flex group-open:rotate-180"><Icon name="chevron" size={16} /></span>
      </summary>
      <ol className="relative mt-2 flex flex-col gap-3 border-l-2 border-moss-ink pl-4">
        {items.map((f) => (
          <li key={f.id}>
            <p className="text-[12px] font-medium uppercase tracking-[0.1em] text-moss-ink">If you answer {trigger(f)}</p>
            <p className="mt-1 font-serif text-[17px] leading-snug">{f.prompt}</p>
            {f.help && <p className="mt-1 text-[14px] leading-relaxed text-ink-soft">{f.help}</p>}
            <Answers q={f} />
          </li>
        ))}
      </ol>
    </details>
  )
}
