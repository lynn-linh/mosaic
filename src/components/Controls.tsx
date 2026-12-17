import type { Answer, ParentField, Question } from '../types'
import { Icon } from './Icon'

export interface ControlProps {
  q: Question
  answer: Answer | undefined
  /** Records the selection; the second argument is ignored (no auto-advance). */
  commit: (a: Answer, auto?: boolean) => void
}

const val = (a: Answer | undefined) => (a?.status === 'answered' ? a.value : undefined)

export function Choice({ selected, onClick, children, role = 'radio', className = '' }: {
  selected: boolean; onClick: () => void; children: React.ReactNode; role?: 'radio' | 'checkbox'; className?: string
}) {
  return (
    <button
      type="button" role={role} aria-checked={selected} onClick={onClick}
      className={`group flex min-h-[48px] w-full items-center gap-3 rounded-2xl border px-4 py-2.5 text-left text-[16px] leading-snug transition-colors sm:text-[17px] ${
        selected ? 'border-clay-deep bg-clay-tint text-ink' : 'border-line bg-card text-ink hover:border-clay-deep hover:bg-hover'
      } ${className}`}
    >
      <span className="flex-1">{children}</span>
      <span aria-hidden="true" className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${selected ? 'bg-clay-deep text-card' : 'border border-line text-transparent'} ${role === 'checkbox' ? 'rounded-md' : ''}`}>
        <Icon name="check" size={16} strokeWidth={2.2} />
      </span>
    </button>
  )
}

export function SingleControl({ q, answer, commit }: ControlProps) {
  const v = val(answer)
  return (
    <div role="radiogroup" aria-labelledby={`${q.id}-prompt`} className="grid gap-2">
      {q.options.map((o) => (
        <Choice key={o.value} selected={v === o.value}
          onClick={() => commit({ status: 'answered', value: o.value }, true)}>{o.label}</Choice>
      ))}
    </div>
  )
}

export function ChipsControl({ q, answer, commit }: ControlProps) {
  const v = val(answer)
  return (
    <div role="radiogroup" aria-labelledby={`${q.id}-prompt`} className="flex flex-wrap gap-2">
      {q.options.map((o) => {
        const sel = v === o.value
        return (
          <button key={o.value} type="button" role="radio" aria-checked={sel}
            onClick={() => commit({ status: 'answered', value: o.value }, true)}
            className={`min-h-[48px] rounded-full border px-5 font-serif text-[18px] transition-colors ${sel ? 'border-clay-deep bg-clay-tint' : 'border-line bg-card hover:border-clay-deep'}`}>
            {o.label}
          </button>
        )
      })}
    </div>
  )
}

export function MultiControl({ q, answer, commit }: ControlProps) {
  const v = val(answer)
  const sel = Array.isArray(v) ? v : []
  const toggle = (value: string) => {
    const opt = q.options.find((o) => o.value === value)!
    let nextSel: string[]
    if (sel.includes(value)) nextSel = sel.filter((x) => x !== value)
    else if (opt.exclusive) nextSel = [value]
    else nextSel = [...sel.filter((x) => !q.options.find((o) => o.value === x)?.exclusive), value]
    const keepOther = nextSel.some((x) => q.options.find((o) => o.value === x)?.other)
    commit(nextSel.length ? { status: 'answered', value: nextSel, ...(keepOther && other ? { other } : {}) } : { status: 'skipped' }, false)
  }
  const other = answer?.status === 'answered' ? answer.other ?? '' : ''
  return (
    <div role="group" aria-labelledby={`${q.id}-prompt`} className="grid gap-2">
      <p className="text-[14px] text-ink-soft">Choose any that apply.</p>
      {q.options.map((o) => (
        <div key={o.value} className="flex flex-col gap-2">
          <Choice role="checkbox" selected={sel.includes(o.value)} onClick={() => toggle(o.value)}>{o.label}</Choice>
          {o.other && sel.includes(o.value) && (
            <input value={other} placeholder="Please specify (optional)" aria-label={`${o.label}: please specify`}
              onChange={(e) => commit({ status: 'answered', value: sel, other: e.target.value }, false)}
              className="min-h-[48px] rounded-2xl border border-line bg-card px-4 text-[16px] outline-none focus:border-clay-deep" />
          )}
        </div>
      ))}
    </div>
  )
}

export function Slider5Control({ q, answer, commit }: ControlProps) {
  const v = Number(val(answer) ?? 0)
  const scale = q.scale ?? []
  return (
    <div>
      <div role="radiogroup" aria-labelledby={`${q.id}-prompt`} className="relative px-1 pt-2">
        <div className="relative grid grid-cols-5">
          {scale.map((label, i) => {
            const n = i + 1
            const sel = v === n
            return (
              <button key={label} type="button" role="radio" aria-checked={sel} aria-label={label}
                onClick={() => commit({ status: 'answered', value: String(n) }, false)}
                className="flex min-h-[44px] flex-col items-center gap-2 rounded-xl py-1">
                <span aria-hidden="true"
                  className={`h-[22px] w-[22px] rounded-full border-2 ${sel ? 'border-sage-deep bg-sage-deep' : 'border-line bg-card'}`} />
                <span className={`text-center text-[13px] leading-tight sm:text-[14px] ${sel ? 'font-semibold text-ink' : 'text-ink-soft'}`}>{label}</span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export function StepperControl({ q, answer, commit }: ControlProps) {
  const steps = q.steps ?? []
  const raw = val(answer)
  const idx = raw === undefined ? -1 : Number(raw)
  const max = steps.length - 1
  const set = (n: number) => commit({ status: 'answered', value: String(Math.max(0, Math.min(max, n))) }, false)
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex items-center gap-4">
        <button type="button" onClick={() => set(idx <= 0 ? 0 : idx - 1)} aria-label="Fewer"
          className="flex h-12 w-12 items-center justify-center rounded-full border border-line bg-card hover:border-clay-deep"><Icon name="minus" /></button>
        <div aria-live="polite" className="min-w-[110px] text-center">
          <span className="font-serif text-[40px] leading-none">{idx < 0 ? '–' : steps[idx]}</span>
        </div>
        <button type="button" onClick={() => set(idx < 0 ? 1 : idx + 1)} aria-label="More"
          className="flex h-12 w-12 items-center justify-center rounded-full border border-line bg-card hover:border-clay-deep"><Icon name="plus" /></button>
      </div>
      <div className="flex flex-wrap justify-center gap-1.5" aria-hidden="true">
        {Array.from({ length: max }, (_, k) => {
          const filled = k < idx
          return (
            <button key={k} type="button" tabIndex={-1} onClick={() => set(k + 1 === idx ? k : k + 1)}
              style={{ opacity: filled ? 1 : 0.45 }}
              className={`flex h-11 w-11 items-center justify-center rounded-xl ${filled ? 'bg-sage-tint text-sage-deep' : 'text-ink-soft'}`}>
              <Icon name={q.icon ?? 'cup'} size={26} strokeWidth={filled ? 2 : 1.4} />
            </button>
          )
        })}
      </div>
      <p className="text-[14px] text-ink-soft">{idx < 0 ? 'Tap + or − to set a number.' : 'Use + and − to adjust.'}</p>
    </div>
  )
}

export function SingleWithOtherControl({ q, answer, commit }: ControlProps) {
  const v = val(answer)
  const other = answer?.status === 'answered' ? answer.other ?? '' : ''
  return (
    <div role="radiogroup" aria-labelledby={`${q.id}-prompt`} className="grid gap-2">
      {q.options.map((o) => (
        <div key={o.value} className="grid gap-2">
          <Choice selected={v === o.value}
            onClick={() => commit({ status: 'answered', value: o.value, ...(o.other ? { other } : {}) }, !o.other)}>{o.label}</Choice>
          {o.other && v === o.value && (
            <input autoFocus value={other} placeholder="In your own words (optional)" aria-label="In your own words"
              onChange={(e) => commit({ status: 'answered', value: o.value, other: e.target.value }, false)}
              className="min-h-[48px] rounded-2xl border border-line bg-card px-4 text-[16px] placeholder:text-ink-soft/80" />
          )}
        </div>
      ))}
    </div>
  )
}

export function TextControl({ q, answer, commit }: ControlProps) {
  const v = val(answer)
  return (
    <textarea value={typeof v === 'string' ? v : ''} placeholder={q.placeholder} aria-labelledby={`${q.id}-prompt`} rows={5}
      onChange={(e) => commit(e.target.value.trim() ? { status: 'answered', value: e.target.value } : { status: 'skipped' }, false)}
      className="w-full resize-y rounded-2xl border border-line bg-card px-4 py-3 text-[17px] leading-relaxed placeholder:text-ink-soft/80" />
  )
}

/** G3: one text box per parent, each with its own Not sure box. */
export function ParentsControl({ q, answer, commit }: ControlProps) {
  const fields = answer?.status === 'answered' ? answer.fields ?? {} : {}
  const update = (id: string, entry: ParentField) => {
    const next = { ...fields, [id]: entry }
    const filled = Object.keys(next).filter((k) => next[k].unsure || next[k].text.trim() !== '')
    const kept = Object.fromEntries(filled.map((k) => [k, next[k]]))
    commit(filled.length ? { status: 'answered', value: filled, fields: kept } : { status: 'skipped' }, false)
  }
  return (
    <div className="grid gap-4">
      {(q.fields ?? []).map((f) => {
        const e = fields[f.id] ?? { text: '', unsure: false }
        return (
          <div key={f.id} className="grid gap-2">
            <label htmlFor={`${q.id}-${f.id}`} className="text-[15px] font-medium">{f.label}</label>
            <div className="flex flex-col gap-2">
              <input id={`${q.id}-${f.id}`} value={e.unsure ? '' : e.text} disabled={e.unsure} placeholder={q.placeholder}
                onChange={(ev) => update(f.id, { text: ev.target.value, unsure: false })}
                className="min-h-[48px] flex-1 rounded-2xl border border-line bg-card px-4 text-[16px] placeholder:text-ink-soft/80 disabled:opacity-40" />
              <Choice role="checkbox" selected={e.unsure} className="!w-auto self-start"
                onClick={() => update(f.id, { text: e.text, unsure: !e.unsure })}>Not sure</Choice>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export function Control(p: ControlProps) {
  switch (p.q.type) {
    case 'chips': return <ChipsControl {...p} />
    case 'multi': return <MultiControl {...p} />
    case 'slider5': return <Slider5Control {...p} />
    case 'stepper': return <StepperControl {...p} />
    case 'singleWithOther': return <SingleWithOtherControl {...p} />
    case 'text': return <TextControl {...p} />
    case 'parents': return <ParentsControl {...p} />
    default: return <SingleControl {...p} />
  }
}
