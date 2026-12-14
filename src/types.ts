export type QType = 'single' | 'multi' | 'slider5' | 'stepper' | 'chips' | 'singleWithOther' | 'text' | 'parents'

export interface Option { value: string; label: string; exclusive?: boolean; other?: boolean }

export interface Question {
  id: string
  module: string
  stage: string
  prompt: string
  short: string
  type: QType
  options: Option[]
  scale?: string[]
  steps?: string[]
  icon?: string
  placeholder?: string
  help?: string
  /** Citations shown under "Why we ask". */
  sources?: { label: string; url: string }[]
  illustration?: string
  fields?: { id: string; label: string }[]
  /** "Why we ask" text; leave empty to hide the toggle. */
  why: string
  tags: string[]
  standsInFor: string
  optional: boolean
  /** Follow-up: only asked when the parent item's answer includes one of these values. */
  showIf?: { id: string; in: string[] }
}

export interface Group { id: string; name: string; icon: string; line: string }

/** What is stored per item. `declined` = Prefer not to say; `skipped` = Skip. */
export type Answer =
  | { status: 'answered'; value: string | string[]; other?: string; fields?: Record<string, ParentField> }
  | { status: 'declined' }
  | { status: 'skipped' }

/** One free-text entry (e.g. Mother) with its own Not sure box. */
export interface ParentField { text: string; unsure: boolean }

export type Answers = Record<string, Answer>
