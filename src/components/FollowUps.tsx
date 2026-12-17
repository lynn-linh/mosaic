import type { Answer, Answers, Question } from '../types'
import { inUnits, useUnits } from '../units'

/** Toggle one value in a multi-select answer, honouring "exclusive" options like Not sure. */
export function toggleMulti(q: Question, current: Answer | undefined, value: string): Answer {
  const sel = current?.status === 'answered' && Array.isArray(current.value) ? current.value : []
  const opt = q.options.find((o) => o.value === value)
  let next: string[]
  if (sel.includes(value)) next = sel.filter((x) => x !== value)
  else if (opt?.exclusive) next = [value]
  else next = [...sel.filter((x) => !q.options.find((o) => o.value === x)?.exclusive), value]
  return next.length ? { status: 'answered', value: next } : { status: 'skipped' }
}

function Pill({ selected, onClick, role, children }: {
  selected: boolean; onClick: () => void; role: 'radio' | 'checkbox'; children: React.ReactNode
}) {
  return (
    <button type="button" role={role} aria-checked={selected} onClick={onClick}
      className={`min-h-[44px] rounded-full border px-4 text-[15px] transition-colors ${
        selected ? 'border-clay-deep bg-clay-tint font-medium text-ink' : 'border-line bg-card text-ink hover:border-clay-deep'}`}>
      {children}
    </button>
  )
}

/**
 * Follow-ups shown on the same page as the question they follow, as cards that
 * branch off below it. Only follow-ups that apply to the current answer appear.
 */
export function FollowUps({ parent, items, answers, setAnswer }: {
  parent: Question; items: Question[]; answers: Answers; setAnswer: (id: string, a: Answer) => void
}) {
  const units = useUnits()
  if (!items.length) return null
  const pa = answers[parent.id]
  const selected = pa?.status === 'answered' ? (Array.isArray(pa.value) ? pa.value : [pa.value]) : []
  const label = (v: string) => parent.options.find((o) => o.value === v)?.label ?? v
  const isMulti = parent.type === 'multi'
  const lead = isMulti ? 'A little more about each one' : `Because you answered “${label(selected[0])}”`

  return (
    <section aria-label="Follow-up questions" className="relative -mt-1">
      {/* the trunk of the branch, dropping from the answers above */}
      <div aria-hidden="true" className="absolute top-0 bottom-8 left-[11px] w-[2px] rounded-full bg-moss-ink" />
      <p className="relative pl-8 pt-2 text-[14px] font-medium text-sage-deep">{lead}</p>
      <div className="mt-3 flex flex-col gap-3">
        {items.map((f) => {
          const a = answers[f.id]
          const val = a?.status === 'answered' ? a.value : undefined
          const trigger = isMulti ? f.showIf!.in.filter((v) => selected.includes(v)).map(label).join(', ') : null
          const multi = f.type === 'multi'
          return (
            <div key={f.id} className="relative pl-8">
              {/* elbow from the trunk into this card */}
              <span aria-hidden="true" className="absolute left-[11px] top-7 h-[2px] w-[21px] bg-moss-ink" />
              <span aria-hidden="true" className="absolute left-[6px] top-[23px] h-3 w-3 rounded-full border-2 border-card bg-moss-ink" />
              <fieldset className="rounded-[16px] border border-line bg-paper/60 px-4 py-4 sm:px-5">
                {trigger && <p className="mb-1 text-[14px] font-medium text-sage-deep">{trigger}</p>}
                <legend className="sr-only">{inUnits(f.prompt, units)}</legend>
                <p id={`${f.id}-prompt`} aria-hidden="true" className="font-serif text-[18px] leading-snug sm:text-[19px]">{inUnits(f.prompt, units)}</p>
                {multi && <p className="mt-1 text-[13px] text-ink-soft">Choose any that apply.</p>}
                <div role={multi ? 'group' : 'radiogroup'} aria-labelledby={`${f.id}-prompt`} className="mt-3 flex flex-wrap gap-2">
                  {f.options.map((o) => {
                    const on = multi ? Array.isArray(val) && val.includes(o.value) : val === o.value
                    return (
                      <Pill key={o.value} role={multi ? 'checkbox' : 'radio'} selected={on}
                        onClick={() => setAnswer(f.id, multi ? toggleMulti(f, a, o.value) : { status: 'answered', value: o.value })}>
                        {o.label}
                      </Pill>
                    )
                  })}
                  <Pill role="radio" selected={a?.status === 'declined'} onClick={() => setAnswer(f.id, { status: 'declined' })}>
                    Prefer not to say
                  </Pill>
                </div>
              </fieldset>
            </div>
          )
        })}
      </div>
    </section>
  )
}
