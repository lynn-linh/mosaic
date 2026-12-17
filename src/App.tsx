import { MotionConfig } from 'framer-motion'
import { useEffect } from 'react'
import type { Variant } from './flow'
import { useSurvey } from './useSurvey'
import { CursorDot } from './components/CursorDot'
import { TopBar } from './components/TopBar'
import { CardDeck } from './variants/CardDeck'
import { Timeline } from './variants/Timeline'

function pickVariant(): Variant {
  if (__VARIANT__) return __VARIANT__
  const v = new URLSearchParams(location.search).get('v')
  return v === 'a' ? 'a' : 'b'
}

const variant = pickVariant()

export default function App() {
  const s = useSurvey(variant)
  useEffect(() => { document.documentElement.dataset.variant = variant }, [])
  return (
    // reducedMotion="user": the remaining motion (end-screen sprout) respects prefers-reduced-motion
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col">
        <TopBar onHome={s.goHome} />
        {variant === 'a' ? <CardDeck s={s} /> : <Timeline s={s} />}
      </div>
      <CursorDot />
      {import.meta.env.DEV && !__VARIANT__ && (
        <a href={`?v=${variant === 'a' ? 'b' : 'a'}`} className="fixed right-3 bottom-3 rounded-full bg-ink px-3 py-1.5 text-[12px] text-paper opacity-60 hover:opacity-100">
          dev: switch to {variant === 'a' ? 'B' : 'A'}
        </a>
      )}
    </MotionConfig>
  )
}
