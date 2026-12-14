import { motion } from 'framer-motion'

// Warm nature graphics. No figures, no silhouettes.
export function Hills({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 160" className={className} aria-hidden="true" focusable="false">
      <circle cx="300" cy="52" r="26" fill="#E9C9A8" />
      <path d="M0 120 C60 80 120 86 180 110 S300 140 400 96 V160 H0Z" fill="#C9D4C3" />
      <path d="M0 138 C80 112 150 118 230 136 S340 150 400 128 V160 H0Z" fill="#9FB39F" />
      <g className="sway" fill="none" stroke="#4A6650" strokeWidth="2" strokeLinecap="round">
        <path d="M70 128 V100" /><path d="M70 110 C60 104 56 96 58 88 C66 92 70 100 70 110" fill="#6E8B74" stroke="none" />
        <path d="M70 104 C78 98 84 92 84 84 C76 86 70 94 70 104" fill="#87A28B" stroke="none" />
      </g>
      <g className="sway" style={{ animationDelay: '-2s' }}>
        <path d="M340 132 V112" stroke="#4A6650" strokeWidth="2" strokeLinecap="round" />
        <path d="M340 118 C332 112 330 104 332 98 C338 102 340 110 340 118" fill="#6E8B74" />
      </g>
    </svg>
  )
}

export function Deck({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 140" className={className} aria-hidden="true" focusable="false">
      <rect x="44" y="26" width="100" height="100" rx="14" fill="#E5ECE3" stroke="#C9BFB0" transform="rotate(-8 94 76)" />
      <rect x="52" y="22" width="100" height="100" rx="14" fill="#F5E4D9" stroke="#C9BFB0" transform="rotate(4 102 72)" />
      <rect x="56" y="18" width="100" height="100" rx="14" fill="#FFFDF9" stroke="#C9BFB0" />
      <path d="M86 78 C86 62 96 52 112 50 C112 66 102 76 86 78Z" fill="#6E8B74" />
      <path d="M86 78 L104 60" stroke="#4A6650" strokeWidth="2" strokeLinecap="round" />
      <path d="M78 98 H134" stroke="#C97B5A" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

export function Winding({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 150" className={className} aria-hidden="true" focusable="false">
      <path d="M0 110 C70 70 140 80 200 100 S320 120 400 80 V150 H0Z" fill="#C9D4C3" />
      <path d="M20 140 C90 120 80 90 160 96 S260 70 300 64 S360 40 380 30" fill="none" stroke="#C97B5A" strokeWidth="3" strokeDasharray="2 9" strokeLinecap="round" />
      {[[20, 140], [160, 96], [300, 64], [380, 30]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i === 3 ? 7 : 5} fill={i === 3 ? '#E9C9A8' : '#6E8B74'} stroke="#FFFDF9" strokeWidth="2" />
      ))}
      <g className="sway"><path d="M240 112 V92" stroke="#4A6650" strokeWidth="2" /><path d="M240 100 C232 94 230 86 232 80 C238 84 240 92 240 100" fill="#6E8B74" /></g>
    </svg>
  )
}

/** A sprout that draws itself: the calm end-of-survey moment. */
export function Bloom({ className = '' }: { className?: string }) {
  const draw = (delay: number) => ({ initial: { pathLength: 0, opacity: 0 }, animate: { pathLength: 1, opacity: 1 }, transition: { duration: 1.1, delay, ease: 'easeOut' as const } })
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true" focusable="false">
      <motion.path d="M60 112 V58" stroke="#4A6650" strokeWidth="3" strokeLinecap="round" fill="none" {...draw(0)} />
      <motion.path d="M60 86 C46 82 38 70 40 58 C52 62 60 72 60 86Z" fill="#87A28B" stroke="#4A6650" strokeWidth="1.5" {...draw(0.5)} />
      <motion.path d="M60 76 C74 72 82 60 80 48 C68 52 60 62 60 76Z" fill="#6E8B74" stroke="#4A6650" strokeWidth="1.5" {...draw(0.8)} />
      <motion.circle cx="60" cy="44" r="9" fill="#E9C9A8" stroke="#C97B5A" strokeWidth="2"
        initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1.4, type: 'spring', stiffness: 120, damping: 12 }} />
    </svg>
  )
}
