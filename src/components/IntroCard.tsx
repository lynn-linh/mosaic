import { useEffect, useRef } from 'react'
import { Icon } from './Icon'
import { STAGE_STICKER, Sticker } from './Sticker'
import { isTyping } from './QuestionCard'

/** Breather card before each topic / life stage. Waits for Continue. */
export function IntroCard({ label, name, line, icon, onDone, onBack, children }: {
  label: string; name: string; line: string; icon: string; onDone: () => void; onBack: () => void; children?: React.ReactNode
}) {
  const btn = useRef<HTMLButtonElement>(null)
  useEffect(() => { btn.current?.focus({ preventScroll: true }) }, [])
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || isTyping(e)) return
      if (e.key === 'Backspace') { e.preventDefault(); onBack() }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onBack])

  return (
    <div className="flex flex-col gap-6">
      {STAGE_STICKER[icon] && (
        // stuck across the top edge of the card
        <span aria-hidden="true" className="pointer-events-none absolute top-0 left-6 -translate-y-1/2 -rotate-[4deg] drop-shadow-[0_2px_2px_rgba(31,29,26,0.18)] sm:left-8">
          <Sticker name={STAGE_STICKER[icon]} className="h-[80px] w-auto" />
        </span>
      )}
      <div className="flex min-h-[260px] flex-col items-center justify-center gap-4 text-center">
        {!STAGE_STICKER[icon] && (
          <span className="flex h-20 w-20 items-center justify-center rounded-full bg-sage-tint text-sage-deep">
            <Icon name={icon} size={40} strokeWidth={1.5} />
          </span>
        )}
        <span className="text-[15px] font-medium text-sage-deep">{label}</span>
        <h2 className="font-serif text-[34px] leading-tight font-medium sm:text-[42px]">{name}</h2>
        <p className="max-w-[34ch] text-[18px] leading-snug text-ink-soft">{line}</p>
        {children}
      </div>
      <div className="flex items-center justify-between gap-3">
        <button type="button" onClick={onBack} className="inline-flex min-h-[44px] items-center gap-1 rounded-full px-3 text-[15px] text-ink-soft hover:text-ink">
          <Icon name="back" size={18} /> Back
        </button>
        <button ref={btn} type="button" onClick={onDone}
          className="inline-flex min-h-[44px] items-center gap-1 rounded-full bg-ink px-5 press text-[15px] font-medium text-paper">
          Continue <Icon name="next" size={18} />
        </button>
      </div>
    </div>
  )
}
