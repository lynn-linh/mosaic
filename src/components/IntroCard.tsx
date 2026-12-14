import { useEffect, useRef } from 'react'
import { useIsPresent } from 'framer-motion'
import { Icon } from './Icon'
import { isTyping } from './QuestionCard'

/** Breather card before each module / life stage. Auto-advances after 1.5 s, or on tap. */
export function IntroCard({ label, name, line, icon, onDone, onBack, children }: {
  label: string; name: string; line: string; icon: string; onDone: () => void; onBack: () => void; children?: React.ReactNode
}) {
  const btn = useRef<HTMLButtonElement>(null)
  const isPresent = useIsPresent()
  const fired = useRef(false)
  const go = () => { if (!fired.current) { fired.current = true; onDone() } }
  useEffect(() => {
    btn.current?.focus({ preventScroll: true })
    const t = window.setTimeout(go, 1500)
    return () => window.clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  useEffect(() => {
    if (!isPresent) { fired.current = true; return }
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || isTyping(e)) return
      if (e.key === 'Backspace') { e.preventDefault(); fired.current = true; onBack() }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isPresent, onBack])

  return (
    <button ref={btn} type="button" onClick={go} data-autofocus
      className="flex min-h-[320px] w-full flex-col items-center justify-center gap-4 rounded-[20px] text-center">
      <span className="flex h-20 w-20 items-center justify-center rounded-full bg-sage-tint text-sage-deep">
        <Icon name={icon} size={40} strokeWidth={1.5} />
      </span>
      <span className="text-[13px] font-medium uppercase tracking-[0.14em] text-sage-deep">{label}</span>
      <span className="font-serif text-[34px] leading-tight font-medium sm:text-[42px]">{name}</span>
      <span className="max-w-[24ch] text-[18px] leading-snug text-ink-soft">{line}</span>
      {children}
      <span className="mt-2 text-[13px] text-ink-soft">Tap or press Enter to continue</span>
    </button>
  )
}
