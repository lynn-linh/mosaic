/**
 * Usage-only records for comparing versions A and B.
 *
 * Sends exactly two kinds of record to Supabase, never any answers:
 *   started:   session id, version
 *   completed: session id, version, seconds taken, and how many items were
 *              answered / marked "Prefer not to say" / skipped
 *
 * If VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY is not set (local dev, or a
 * plain file), nothing is sent at all.
 */
import { allItems, isAsked } from './data'
import type { Variant } from './flow'
import type { Answers } from './types'

const URL_ = import.meta.env.VITE_SUPABASE_URL as string | undefined
const KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined
export const usageEnabled = !!(URL_ && KEY)

export interface UsageRecord {
  session_id: string
  variant: Variant
  event: 'started' | 'completed'
  resumed?: boolean
  duration_seconds?: number
  answered_count?: number
  declined_count?: number
  skipped_count?: number
}

export function newSessionId(): string {
  try { return crypto.randomUUID() } catch {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
      const r = (Math.random() * 16) | 0
      return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16)
    })
  }
}

export function counts(answers: Answers) {
  let answered = 0, declined = 0, skipped = 0
  for (const q of allItems) {
    if (!isAsked(q, answers)) continue
    const s = answers[q.id]?.status
    if (s === 'answered') answered++
    else if (s === 'declined') declined++
    else skipped++
  }
  return { answered_count: answered, declined_count: declined, skipped_count: skipped }
}

export function sendUsage(record: UsageRecord) {
  if (!usageEnabled) return
  try {
    void fetch(`${URL_}/rest/v1/usage_events`, {
      method: 'POST',
      keepalive: true,
      headers: {
        apikey: KEY!,
        Authorization: `Bearer ${KEY}`,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal',
      },
      body: JSON.stringify(record),
    }).catch(() => { /* never interrupt the questionnaire */ })
  } catch { /* ignore */ }
}
