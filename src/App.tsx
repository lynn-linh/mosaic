import { MotionConfig } from 'framer-motion'
import { useEffect } from 'react'
import type { Variant } from './flow'
import { useSurvey } from './useSurvey'
import { CardDeck } from './variants/CardDeck'
import { Timeline } from './variants/Timeline'

function pickVariant(): Variant {
  if (__VARIANT__) return __VARIANT__
  const v = new URLSearchParams(location.search).get('v')
  return v === 'b' ? 'b' : 'a'
}

const variant = pickVariant()

export default function App() {
  const s = useSurvey(variant)
  useEffect(() => { document.documentElement.dataset.variant = variant }, [])
  return (
    // reducedMotion="user": with prefers-reduced-motion, slides and scales are dropped and only fades remain
    <MotionConfig reducedMotion="user">
      {variant === 'a' ? <CardDeck s={s} /> : <Timeline s={s} />}
      {import.meta.env.DEV && !__VARIANT__ && (
        <a href={`?v=${variant === 'a' ? 'b' : 'a'}`} className="fixed right-3 bottom-3 rounded-full bg-ink px-3 py-1.5 text-[12px] text-paper opacity-60 hover:opacity-100">
          dev: switch to {variant === 'a' ? 'B' : 'A'}
        </a>
      )}
    </MotionConfig>
  )
}
