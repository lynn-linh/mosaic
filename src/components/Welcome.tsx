import { useLayoutEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import type { Survey } from '../useSurvey'

/** Scales its text so it fills exactly one line of the column (on wider screens; wraps on phones). */
function FitLine({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el?.parentElement) return
    const fit = () => {
      const box = el.parentElement!.clientWidth
      if (box < 480) { el.style.fontSize = ''; el.style.whiteSpace = ''; return }
      el.style.whiteSpace = 'nowrap'
      el.style.width = 'max-content' // measure the text itself, not the block
      el.style.fontSize = '20px'
      const natural = el.getBoundingClientRect().width
      el.style.width = ''
      el.style.fontSize = `${Math.floor(((20 * box) / natural) * 10) / 10}px`
    }
    fit()
    document.fonts?.ready.then(fit)
    const ro = new ResizeObserver(fit)
    ro.observe(el.parentElement)
    return () => ro.disconnect()
  }, [])
  return <span ref={ref} className="block font-serif text-[22px] leading-snug text-ink">{children}</span>
}

export const INTRO = (
  <>
    <FitLine>A short questionnaire about the mosaic of <em>you</em>:</FitLine>
    <span className="mt-2 block">
      the places you've lived, the work you've done, what you eat and drink, and your daily habits. If you are ever unsure, please make your best guess.
    </span>
  </>
)

export function Welcome({ s, art, blurb = INTRO }: { s: Survey; art: React.ReactNode; blurb?: React.ReactNode }) {
  return (
    <motion.main initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}
      className="mx-auto flex w-full max-w-[560px] flex-1 flex-col justify-center px-5 py-10">
      {art}
      <h1 className="mt-6 font-serif text-[38px] leading-[1.08] font-medium tracking-tight sm:text-[50px]">A questionnaire about your life.</h1>
      <p className="mt-4 text-[17px] leading-relaxed text-ink-soft sm:text-[18px]">{blurb}</p>
      <p className="mt-4 text-[15px] leading-relaxed text-ink-soft italic sm:text-[16px]">
        This is not a validated questionnaire. Your answers will not be used for any publication or capital gain.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <button type="button" onClick={s.showInfo} autoFocus
          className="min-h-[52px] rounded-full bg-ink px-8 text-[17px] font-medium text-paper hover:bg-[#35322D]">Begin</button>
        {s.saved && s.saved.i > 0 && (
          <button type="button" onClick={s.resume}
            className="min-h-[52px] rounded-full border border-ink/25 px-6 text-[16px] hover:border-ink">Pick up where you left off</button>
        )}
        <button type="button" onClick={s.openAbout}
          className="min-h-[52px] rounded-full px-4 text-[16px] text-ink-soft underline underline-offset-4 hover:text-ink">Learn more</button>
      </div>
    </motion.main>
  )
}
