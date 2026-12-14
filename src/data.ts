import raw from './data/questions.json'
import type { Answers, Group, Option, Question } from './types'

type RawQ = Omit<Question, 'options'> & { options?: Option[]; optionList?: string }
const lists = raw.optionLists as Record<string, Option[]>

function resolve(q: RawQ): Question {
  const { optionList, ...rest } = q
  return { ...rest, options: q.options ?? (optionList ? lists[optionList] : []) } as Question
}

export const modules: Group[] = raw.modules
export const stages: Group[] = raw.stages
export const warmup = resolve(raw.warmup as RawQ)
export const questions = (raw.questions as RawQ[]).map(resolve)
export const closeItems = (raw.close as RawQ[]).map(resolve)
export const aboutItems = (raw.about as RawQ[]).map(resolve)
export const followUps = ((raw as { followUps?: RawQ[] }).followUps ?? []).map(resolve)

/** Main questions with each follow-up placed right after its parent. */
export function withFollowUps(items: Question[]): Question[] {
  return items.flatMap((q) => [q, ...followUps.filter((f) => f.showIf?.id === q.id)])
}

export const allItems = [warmup, ...withFollowUps(questions), ...withFollowUps(closeItems), ...aboutItems]

/** Whether an item is asked, given the answers so far (follow-ups depend on their parent). */
export function isAsked(q: Question, answers: Answers): boolean {
  if (!q.showIf) return true
  const a = answers[q.showIf.id]
  if (a?.status !== 'answered') return false
  const vals = Array.isArray(a.value) ? a.value : [a.value]
  return vals.some((v) => q.showIf!.in.includes(v))
}
export const byId = Object.fromEntries(allItems.map((q) => [q.id, q]))
