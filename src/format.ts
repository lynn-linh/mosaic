import type { Answer, Question } from './types'

export function formatAnswer(q: Question, a: Answer | undefined): string {
  if (!a || a.status === 'skipped') return 'Skipped'
  if (a.status === 'declined') return 'Prefer not to say'
  const v = a.value
  switch (q.type) {
    case 'slider5': return q.scale?.[Number(v) - 1] ?? String(v)
    case 'stepper': return q.steps?.[Number(v)] ?? String(v)
    case 'text': return String(v)
    case 'parents':
      return (q.fields ?? [])
        .map((f) => {
          const e = a.fields?.[f.id]
          if (!e) return null
          return `${f.label}: ${e.unsure ? 'Not sure' : e.text}`
        })
        .filter(Boolean)
        .join(' · ')
    case 'multi': {
      const vals = Array.isArray(v) ? v : [v]
      return vals.map((x) => {
        const o = q.options.find((opt) => opt.value === x)
        return o?.other && a.other ? `${o.label}: ${a.other}` : o?.label ?? x
      }).join(', ')
    }
    default: {
      const label = q.options.find((o) => o.value === v)?.label ?? String(v)
      return a.other ? `${label}: ${a.other}` : label
    }
  }
}
