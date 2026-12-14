import { motion } from 'framer-motion'
import type { Answer, ParentField, Question } from '../types'
import { Icon } from './Icon'

export interface ControlProps {
  q: Question
  answer: Answer | undefined
  /** auto = advance after 300 ms (single-choice style picks) */
  commit: (a: Answer, auto: boolean) => void
}

const val = (a: Answer | undefined) => (a?.status === 'answered' ? a.value : undefined)

export function Choice({ selected, onClick, hint, children, role = 'radio', className = '' }: {
  selected: boolean; onClick: () => void; hint?: string | number; children: React.ReactNode; role?: 'radio' | 'checkbox'; className?: string
}) {
  return (
    <motion.button
      type="button" role={role} aria-checked={selected} onClick={onClick}
      animate={{ scale: selected ? [1, 1.05, 1] : 1 }} transition={{ duration: 0.25, ease: 'easeOut' }}
      className={`group flex min-h-[48px] w-full items-center gap-3 rounded-2xl border px-4 py-2.5 text-left text-[16px] leading-snug transition-colors sm:text-[17px] ${
        selected ? 'border-clay bg-clay-tint text-ink' : 'border-line bg-card text-ink hover:border-clay/70 hover:bg-[#FBF6F0]'
      } ${className}`}
    >
      {hint !== undefined && (
        <span aria-hidden="true" className={`hidden h-6 min-w-6 shrink-0 items-center justify-center rounded-md border text-[12px] font-medium sm:flex ${selected ? 'border-clay-deep/40 text-clay-deep' : 'border-line text-ink-soft'}`}>
          {hint}
        </span>
      )}
      <span className="flex-1">{children}</span>
      <span aria-hidden="true" className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${selected ? 'bg-clay-deep text-card' : 'border border-line text-transparent'} ${role === 'checkbox' ? 'rounded-md' : ''}`}>
        <Icon name="check" size={16} strokeWidth={2.2} />
      </span>
    </motion.button>
  )
}

export function SingleControl({ q, answer, commit }: ControlProps) {
  const v = val(answer)
  const wide = q.options.length > 6
  return (
    <div role="radiogroup" aria-labelledby={`${q.id}-prompt`} className={`grid gap-2 ${wide ? 'sm:grid-cols-2' : ''}`}>
      {q.options.map((o, i) => (
        <Choice key={o.value} hint={i + 1} selected={v === o.value}
          onClick={() => commit({ status: 'answered', value: o.value }, true)}>{o.label}</Choice>
      ))}
    </div>
  )
}

export function ChipsControl({ q, answer, commit }: ControlProps) {
  const v = val(answer)
  return (
    <div role="radiogroup" aria-labelledby={`${q.id}-prompt`} className="flex flex-wrap gap-2">
      {q.options.map((o, i) => {
        const sel = v === o.value
        return (
          <motion.button key={o.value} type="button" role="radio" aria-checked={sel}
            aria-keyshortcuts={String(i + 1)}
            onClick={() => commit({ status: 'answered', value: o.value }, true)}
            animate={{ scale: sel ? [1, 1.05, 1] : 1 }} transition={{ duration: 0.25 }}
            className={`min-h-[48px] rounded-full border px-5 font-serif text-[18px] transition-colors ${sel ? 'border-clay bg-clay-tint' : 'border-line bg-card hover:border-clay/70'}`}>
            {o.label}
          </motion.button>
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
    commit(nextSel.length ? { status: 'answered', value: nextSel } : { status: 'skipped' }, false)
  }
  return (
    <div role="group" aria-labelledby={`${q.id}-prompt`} className="grid gap-2 sm:grid-cols-2">
      <p className="text-[14px] text-ink-soft sm:col-span-2">Choose any that apply.</p>
      {q.options.map((o, i) => (
        <Choice key={o.value} role="checkbox" hint={i + 1} selected={sel.includes(o.value)} onClick={() => toggle(o.value)}>{o.label}</Choice>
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
        <div aria-hidden="true" className="absolute left-[10%] right-[10%] top-[30px] h-1 rounded-full bg-line" />
        <motion.div aria-hidden="true" className="absolute left-[10%] top-[30px] h-1 rounded-full bg-sage"
          initial={false} animate={{ width: v ? `${((v - 1) / 4) * 80}%` : '0%' }} transition={{ duration: 0.25 }} />
        <div className="relative grid grid-cols-5">
          {scale.map((label, i) => {
            const n = i + 1
            const sel = v === n
            return (
              <button key={label} type="button" role="radio" aria-checked={sel} aria-label={label}
                onClick={() => commit({ status: 'answered', value: String(n) }, false)}
                className="flex min-h-[44px] flex-col items-center gap-2 rounded-xl py-1">
                <motion.span aria-hidden="true" animate={{ scale: sel ? 1.25 : 1 }} transition={{ duration: 0.2 }}
                  className={`h-[22px] w-[22px] rounded-full border-2 ${sel ? 'border-clay-deep bg-clay' : v > n ? 'border-sage bg-sage' : 'border-[#B9AF9F] bg-card'}`} />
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
          className="flex h-12 w-12 items-center justify-center rounded-full border border-line bg-card hover:border-clay/70"><Icon name="minus" /></button>
        <div aria-live="polite" className="min-w-[110px] text-center">
          <span className="font-serif text-[40px] leading-none">{idx < 0 ? '–' : steps[idx]}</span>
        </div>
        <button type="button" onClick={() => set(idx < 0 ? 1 : idx + 1)} aria-label="More"
          className="flex h-12 w-12 items-center justify-center rounded-full border border-line bg-card hover:border-clay/70"><Icon name="plus" /></button>
      </div>
      <div className="flex flex-wrap justify-center gap-1.5" aria-hidden="true">
        {Array.from({ length: max }, (_, k) => {
          const filled = k < idx
          return (
            <motion.button key={k} type="button" tabIndex={-1} onClick={() => set(k + 1 === idx ? k : k + 1)}
              initial={false} animate={{ scale: filled ? [1, 1.15, 1] : 1, opacity: filled ? 1 : 0.45 }}
              transition={{ duration: 0.25, delay: filled ? k * 0.04 : 0 }}
              className={`flex h-11 w-11 items-center justify-center rounded-xl ${filled ? 'bg-sage-tint text-sage-deep' : 'text-ink-soft'}`}>
              <Icon name={q.icon ?? 'cup'} size={26} strokeWidth={filled ? 2 : 1.4} />
            </motion.button>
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
      {q.options.map((o, i) => (
        <div key={o.value} className="grid gap-2">
          <Choice hint={i + 1} selected={v === o.value}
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
    <input value={typeof v === 'string' ? v : ''} placeholder={q.placeholder} aria-labelledby={`${q.id}-prompt`}
      onChange={(e) => commit(e.target.value ? { status: 'answered', value: e.target.value } : { status: 'skipped' }, false)}
      className="min-h-[52px] w-full rounded-2xl border border-line bg-card px-4 text-[17px] placeholder:text-ink-soft/80" />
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
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <input id={`${q.id}-${f.id}`} value={e.unsure ? '' : e.text} disabled={e.unsure} placeholder={q.placeholder}
                onChange={(ev) => update(f.id, { text: ev.target.value, unsure: false })}
                className="min-h-[48px] flex-1 rounded-2xl border border-line bg-card px-4 text-[16px] placeholder:text-ink-soft/80 disabled:opacity-40" />
              <Choice role="checkbox" selected={e.unsure} className="sm:w-auto sm:min-w-[150px]"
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
