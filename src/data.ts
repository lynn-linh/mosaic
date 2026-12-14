import raw from './data/questions.json'
import type { Group, Option, Question } from './types'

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
export const allItems = [warmup, ...questions, ...closeItems, ...aboutItems]
export const byId = Object.fromEntries(allItems.map((q) => [q.id, q]))
