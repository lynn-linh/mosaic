import { aboutItems, closeItems, modules, questions, stages, warmup, withFollowUps } from './data'
import type { Group, Question } from './types'
import { FOLLOWUPS_INLINE } from './config'

export type Variant = 'a' | 'b'

export type Step =
  | { kind: 'question'; q: Question; group: number } // group = index into modules/stages, -1 before, 4 after
  | { kind: 'intro'; g: Group; group: number }
  | { kind: 'almost'; group: number }
  | { kind: 'summary'; group: number }

/** Variant B's order through each life stage (everything else follows the item bank). */
const STAGE_ORDER: Record<string, string[]> = {
  childhood: ['A1', 'C1'],
  working: ['B4', 'B1', 'B2', 'B3', 'B5'],
  adult: ['A2', 'A3', 'A4', 'C3', 'D1', 'D5', 'D6'],
  now: ['C2', 'C4', 'C5', 'C6', 'C7', 'D2', 'D3', 'D4'],
}

export function groupsFor(v: Variant): Group[] {
  return v === 'a' ? modules : stages
}

export function buildSteps(v: Variant, inlineFollowUps = FOLLOWUPS_INLINE): Step[] {
  const groups = groupsFor(v)
  const steps: Step[] = []
  groups.forEach((g, gi) => {
    steps.push({ kind: 'intro', g, group: gi })
    const main = v === 'a'
      ? questions.filter((q) => q.module === g.id)
      : STAGE_ORDER[g.id].map((id) => questions.find((q) => q.id === id)!)
    // Inline follow-ups live on their parent's card, so they get no step of their own.
    const items = inlineFollowUps ? main : withFollowUps(main)
    items.forEach((q) => steps.push({ kind: 'question', q, group: gi }))
  })
  steps.push({ kind: 'almost', group: groups.length })
  aboutItems.forEach((q) => steps.push({ kind: 'question', q, group: groups.length }))
  // Birth decade comes last.
  steps.push({ kind: 'question', q: warmup, group: groups.length })
  steps.push({ kind: 'summary', group: groups.length })
  return steps
}

/** Sanity check: every question appears exactly once in both flows. */
export function coverage(v: Variant) {
  const ids = buildSteps(v).flatMap((s) => (s.kind === 'question' ? [s.q.id] : []))
  return ids.length + closeItems.length
}
