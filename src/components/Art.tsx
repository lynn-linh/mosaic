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

const WIND = 'M20 140 C90 120 80 90 160 96 S260 70 300 64 S360 40 380 30' // about 383 units long

export function Winding({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 150" className={className} aria-hidden="true" focusable="false">
      <path d="M0 110 C70 70 140 80 200 100 S320 120 400 80 V150 H0Z" fill="#C9D4C3" />
      <path d={WIND} fill="none" stroke="#C97B5A" strokeWidth="3" strokeDasharray="2 9" strokeLinecap="round" />
      {/* a band of light that travels along the path, brightening the dashes it passes */}
      <mask id="wind-light" maskUnits="userSpaceOnUse" x="0" y="0" width="400" height="150">
        <path d={WIND} className="wind-sweep" fill="none" stroke="#fff" strokeWidth="14" strokeLinecap="round" />
      </mask>
      {/* the light is the end dot's sand yellow, faint at the start and full by the end */}
      <linearGradient id="wind-glow" gradientUnits="userSpaceOnUse" x1="20" y1="0" x2="380" y2="0">
        <stop offset="0" stopColor="#E9C9A8" stopOpacity="0.15" />
        <stop offset="1" stopColor="#E9C9A8" stopOpacity="1" />
      </linearGradient>
      <g mask="url(#wind-light)">
        <path d={WIND} fill="none" stroke="url(#wind-glow)" strokeOpacity="0.4" strokeWidth="8" strokeDasharray="2 9" strokeLinecap="round" />
        <path d={WIND} fill="none" stroke="url(#wind-glow)" strokeWidth="3.5" strokeDasharray="2 9" strokeLinecap="round" />
      </g>
      {[[20, 140], [160, 96], [300, 64], [380, 30]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i === 3 ? 7 : 5} fill={i === 3 ? '#E9C9A8' : '#6E8B74'} stroke="#FFFDF9" strokeWidth="2" />
      ))}
      <g className="sway"><path d="M240 112 V92" stroke="#4A6650" strokeWidth="2" /><path d="M240 100 C232 94 230 86 232 80 C238 84 240 92 240 100" fill="#6E8B74" /></g>
      {/* orange stop where the path crosses the sprout */}
      <circle cx="240" cy="86.4" r="9" fill="#C97B5A" fillOpacity="0.3" className="pulse-soft" />
      <circle cx="240" cy="86.4" r="5" fill="#C97B5A" />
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

/** A4: a simple map tile where the natural areas read as green. */
export function GreenMap({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 150" className={className} aria-hidden="true" focusable="false">
      <rect x="1" y="1" width="318" height="148" rx="16" fill="#F1EBE1" stroke="#E2D9CC" />
      {/* streets */}
      <g stroke="#FFFDF9" strokeWidth="7" strokeLinecap="round">
        <path d="M0 52 H320" /><path d="M0 112 H320" /><path d="M96 0 V150" /><path d="M214 0 V150" />
      </g>
      {/* river */}
      <path d="M0 132 C60 120 110 142 170 128 S270 110 320 124" fill="none" stroke="#C9D8D6" strokeWidth="9" strokeLinecap="round" />
      {/* blocks */}
      <g fill="#E3D9CB">
        <rect x="14" y="10" width="70" height="32" rx="5" /><rect x="228" y="64" width="78" height="38" rx="5" /><rect x="108" y="64" width="40" height="38" rx="5" />
      </g>
      {/* green: park, preserve, playing field */}
      <path d="M110 10 H200 Q206 10 206 16 V38 Q206 44 200 44 H116 Q110 44 110 38Z" fill="#9FB39F" />
      <path d="M160 64 H204 V102 H166 Q158 102 158 94 V70 Q158 64 164 64Z" fill="#87A28B" />
      <path d="M228 10 C260 4 300 8 308 20 C314 34 296 44 268 42 C244 41 226 34 228 10Z" fill="#9FB39F" />
      <path d="M14 64 H84 V102 H14Z" fill="#B8C7B3" rx="5" />
      <g fill="#4A6650">
        {[[132, 27], [150, 22], [176, 30], [181, 82], [262, 24], [284, 30], [40, 80], [62, 88]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="5" />
        ))}
      </g>
    </svg>
  )
}
