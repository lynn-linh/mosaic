import { motion, useReducedMotion } from 'framer-motion'
import { Sticker } from './Sticker'

// Warm nature graphics. No figures, no silhouettes.
/* ---- About page: an orb lands on each sprout and leaves an imprint behind ---- */

type Pt = [number, number]
const LEFT_TIP: Pt = [70, 98]
const RIGHT_TIP: Pt = [340, 110]
// The orb fades in just above the left sprout and drops gently onto it.
const APPROACH: [Pt, Pt, Pt, Pt] = [[70, 64], [70, 76], [70, 88], LEFT_TIP]
const ARC: [Pt, Pt, Pt, Pt] = [LEFT_TIP, [130, 6], [270, 4], RIGHT_TIP]
const ARC_D = `M${ARC[0]} C${ARC[1]} ${ARC[2]} ${ARC[3]}`

/** A function giving the point a fraction `p` of the way along a cubic curve, by distance. */
function along(c: [Pt, Pt, Pt, Pt]): (p: number) => Pt {
  const at = (t: number): Pt => {
    const u = 1 - t
    return [0, 1].map((i) => u * u * u * c[0][i] + 3 * u * u * t * c[1][i] + 3 * u * t * t * c[2][i] + t * t * t * c[3][i]) as Pt
  }
  const fine = Array.from({ length: 601 }, (_, k) => at(k / 600))
  const len = [0]
  for (let k = 1; k < fine.length; k++) len.push(len[k - 1] + Math.hypot(fine[k][0] - fine[k - 1][0], fine[k][1] - fine[k - 1][1]))
  const total = len[len.length - 1]
  return (p) => fine[Math.max(0, len.findIndex((l) => l >= total * Math.min(Math.max(p, 0), 1) - 1e-9))]
}
const easeOut = (u: number) => 1 - (1 - u) ** 3
const easeInOut = (u: number) => (u < 0.5 ? 4 * u ** 3 : 1 - (-2 * u + 2) ** 3 / 2)

// One timeline, in seconds: drop onto the left sprout, rest, float across, land, then the trail fades.
const S_IN = 1.3, S_REST = 0.8, S_ARC = 2.6, S_FADE = 0.6
const DUR = S_IN + S_REST + S_ARC + S_FADE
const T_LAND_L = S_IN / DUR, T_LEAVE_L = (S_IN + S_REST) / DUR, T_LAND_R = (S_IN + S_REST + S_ARC) / DUR
const EPS = 0.001
const N_IN = 30, N_ARC = 48
const approachAt = along(APPROACH)
const arcAt = along(ARC)
const inFrames = Array.from({ length: N_IN + 1 }, (_, i) => i / N_IN)
const arcFrames = Array.from({ length: N_ARC + 1 }, (_, i) => i / N_ARC)
const orbPts = [...inFrames.map((u) => approachAt(easeOut(u))), ...arcFrames.map((u) => arcAt(easeInOut(u))), RIGHT_TIP]
const orbTimes = [...inFrames.map((u) => T_LAND_L * u), ...arcFrames.map((u) => T_LEAVE_L + (T_LAND_R - T_LEAVE_L) * u), 1]
// Fades in during the first half of the drop. While it rests, the orb hands over to its imprint
// (they look the same), so nothing moves; it takes over again to float off.
const orbOpacity = {
  values: [0, 1, 1, 0, 0, 1, 1, 0, 0],
  times: [0, T_LAND_L / 2, T_LAND_L - EPS, T_LAND_L, T_LEAVE_L - EPS, T_LEAVE_L, T_LAND_R - EPS, T_LAND_R, 1],
}
// The trail: a piece of the arc up to 30% long behind the orb. After landing it fades where it is.
const TRAIL = 0.3
// Orb size (viewBox units); the imprints match it exactly so the hand-over is invisible.
const ORB_R = 7, ORB_HALO = 12.5
const arcP = arcFrames.map((u) => easeInOut(u))
const trailTimes = [0, ...arcFrames.map((u) => T_LEAVE_L + (T_LAND_R - T_LEAVE_L) * u), 1]
const trailLen = [0, ...arcP.map((p) => Math.min(p, TRAIL)), TRAIL]
const trailOff = [0, ...arcP.map((p) => p - Math.min(p, TRAIL)), 1 - TRAIL]
const trailOpacity = { values: [0, 0, 1, 1, 0], times: [0, T_LEAVE_L - EPS, T_LEAVE_L, T_LAND_R, 1] }

/** The orb's imprint: an orange dot with a soft clay halo, like the stop on Version B's welcome path.
 *  It appears the moment the orb lands at `at` (a timeline fraction), and stays. */
function OrbImprint({ x, y, at, still }: { x: number; y: number; at: number; still: boolean }) {
  const dot = <><circle cx={x} cy={y} r={ORB_HALO} fill="var(--color-clay)" fillOpacity="0.3" /><circle cx={x} cy={y} r={ORB_R} fill="var(--color-clay)" /></>
  if (still) return <g>{dot}</g>
  return (
    <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 1, 1] }}
      transition={{ duration: DUR, times: [0, at - EPS, at, 1], ease: 'linear' }}>
      {dot}
    </motion.g>
  )
}

export function Hills({ className = '' }: { className?: string }) {
  const still = !!useReducedMotion()
  return (
    <svg viewBox="0 0 400 160" className={className} aria-hidden="true" focusable="false">
      <circle cx="300" cy="52" r="26" fill="var(--art-sun)" />
      <path d="M0 120 C60 80 120 86 180 110 S300 140 400 96 V160 H0Z" fill="var(--art-hill)" />
      <path d="M0 138 C80 112 150 118 230 136 S340 150 400 128 V160 H0Z" fill="var(--art-hill-2)" />
      {!still && (
        <motion.path d={ARC_D} fill="none" stroke="var(--art-trail)" strokeWidth="4" strokeLinecap="round"
          initial={{ pathLength: 0, pathOffset: 0, opacity: 0 }}
          animate={{ pathLength: trailLen, pathOffset: trailOff, opacity: trailOpacity.values }}
          transition={{
            pathLength: { duration: DUR, times: trailTimes, ease: 'linear' },
            pathOffset: { duration: DUR, times: trailTimes, ease: 'linear' },
            opacity: { duration: DUR, times: trailOpacity.times, ease: 'linear' },
          }} />
      )}
      <g className="sway" fill="none" stroke="var(--color-sage-deep)" strokeWidth="2" strokeLinecap="round">
        <path d="M70 128 V100" /><path d="M70 110 C60 104 56 96 58 88 C66 92 70 100 70 110" fill="var(--color-sage)" stroke="none" />
        <path d="M70 104 C78 98 84 92 84 84 C76 86 70 94 70 104" fill="var(--art-leaf)" stroke="none" />
      </g>
      <g className="sway" style={{ animationDelay: '-2s' }}>
        <path d="M340 132 V112" stroke="var(--color-sage-deep)" strokeWidth="2" strokeLinecap="round" />
        <path d="M340 118 C332 112 330 104 332 98 C338 102 340 110 340 118" fill="var(--color-sage)" />
      </g>
      {/* imprints sit outside the swaying groups so a resting orb never drifts */}
      <OrbImprint x={LEFT_TIP[0]} y={LEFT_TIP[1]} at={T_LAND_L} still={still} />
      <OrbImprint x={RIGHT_TIP[0]} y={RIGHT_TIP[1]} at={T_LAND_R} still={still} />
      {!still && (
        <motion.g initial={{ opacity: 0 }}
          animate={{ opacity: orbOpacity.values }} transition={{ duration: DUR, times: orbOpacity.times, ease: 'linear' }}>
          <motion.circle r={ORB_HALO} fill="var(--color-clay)" fillOpacity="0.3"
            initial={{ cx: orbPts[0][0], cy: orbPts[0][1] }}
            animate={{ cx: orbPts.map((p) => p[0]), cy: orbPts.map((p) => p[1]) }}
            transition={{ duration: DUR, times: orbTimes, ease: 'linear' }} />
          <motion.circle r={ORB_R} fill="var(--color-clay)"
            initial={{ cx: orbPts[0][0], cy: orbPts[0][1] }}
            animate={{ cx: orbPts.map((p) => p[0]), cy: orbPts.map((p) => p[1]) }}
            transition={{ duration: DUR, times: orbTimes, ease: 'linear' }} />
        </motion.g>
      )}
    </svg>
  )
}

export function Deck({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 140" className={className} aria-hidden="true" focusable="false">
      <rect x="44" y="26" width="100" height="100" rx="14" fill="var(--color-sage-tint)" stroke="var(--art-edge)" transform="rotate(-8 94 76)" />
      <rect x="52" y="22" width="100" height="100" rx="14" fill="var(--color-clay-tint)" stroke="var(--art-edge)" transform="rotate(4 102 72)" />
      <rect x="56" y="18" width="100" height="100" rx="14" fill="var(--color-card)" stroke="var(--art-edge)" />
      <path d="M86 78 C86 62 96 52 112 50 C112 66 102 76 86 78Z" fill="var(--color-sage)" />
      <path d="M86 78 L104 60" stroke="var(--color-sage-deep)" strokeWidth="2" strokeLinecap="round" />
      <path d="M78 98 H134" stroke="var(--color-clay)" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

const WIND = 'M20 140 C90 120 80 90 160 96 S260 70 300 64 S360 40 380 30' // about 383 units long

export function Winding({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 150" className={className} aria-hidden="true" focusable="false">
      <path d="M0 110 C70 70 140 80 200 100 S320 120 400 80 V150 H0Z" fill="var(--art-hill)" />
      <path d={WIND} fill="none" stroke="var(--color-clay)" strokeWidth="3" strokeDasharray="2 9" strokeLinecap="round" />
      {/* a band of light that travels along the path, brightening the dashes it passes */}
      <mask id="wind-light" maskUnits="userSpaceOnUse" x="0" y="0" width="400" height="150">
        <path d={WIND} className="wind-sweep" fill="none" stroke="#fff" strokeWidth="14" strokeLinecap="round" />
      </mask>
      {/* the light is the end dot's sand yellow, faint at the start and full by the end */}
      <linearGradient id="wind-glow" gradientUnits="userSpaceOnUse" x1="20" y1="0" x2="380" y2="0">
        <stop offset="0" stopColor="var(--art-sun)" stopOpacity="0.15" />
        <stop offset="1" stopColor="var(--art-sun)" stopOpacity="1" />
      </linearGradient>
      <g mask="url(#wind-light)">
        <path d={WIND} fill="none" stroke="url(#wind-glow)" strokeOpacity="0.4" strokeWidth="8" strokeDasharray="2 9" strokeLinecap="round" />
        <path d={WIND} fill="none" stroke="url(#wind-glow)" strokeWidth="3.5" strokeDasharray="2 9" strokeLinecap="round" />
      </g>
      {[[20, 140], [160, 96], [300, 64], [380, 30]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i === 3 ? 7 : 5} fill={i === 3 ? 'var(--art-sun)' : 'var(--color-sage)'} stroke="var(--color-card)" strokeWidth="2" />
      ))}
      <g className="sway"><path d="M240 112 V92" stroke="var(--color-sage-deep)" strokeWidth="2" /><path d="M240 100 C232 94 230 86 232 80 C238 84 240 92 240 100" fill="var(--color-sage)" /></g>
      {/* orange stop where the path crosses the sprout */}
      <circle cx="240" cy="86.4" r="9" fill="var(--color-clay)" fillOpacity="0.3" />
      <circle cx="240" cy="86.4" r="5" fill="var(--color-clay)" />
    </svg>
  )
}

/** A sprout that draws itself: the calm end-of-survey moment. */
export function Bloom({ className = '' }: { className?: string }) {
  const draw = (delay: number) => ({ initial: { pathLength: 0, opacity: 0 }, animate: { pathLength: 1, opacity: 1 }, transition: { duration: 1.1, delay, ease: 'easeOut' as const } })
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true" focusable="false">
      <motion.path d="M60 112 V58" stroke="var(--color-sage-deep)" strokeWidth="3" strokeLinecap="round" fill="none" {...draw(0)} />
      <motion.path d="M60 86 C46 82 38 70 40 58 C52 62 60 72 60 86Z" fill="var(--art-leaf)" stroke="var(--color-sage-deep)" strokeWidth="1.5" {...draw(0.5)} />
      <motion.path d="M60 76 C74 72 82 60 80 48 C68 52 60 62 60 76Z" fill="var(--color-sage)" stroke="var(--color-sage-deep)" strokeWidth="1.5" {...draw(0.8)} />
      <motion.circle cx="60" cy="44" r="9" fill="var(--art-sun)" stroke="var(--color-clay)" strokeWidth="2"
        initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1.4, type: 'spring', stiffness: 120, damping: 12 }} />
    </svg>
  )
}

/** A4: a simple map tile where the natural areas read as green. */
export function GreenMap({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 150" className={className} aria-hidden="true" focusable="false">
      <rect x="1" y="1" width="318" height="148" rx="16" fill="var(--art-ground)" stroke="var(--art-ground-edge)" />
      {/* streets */}
      <g stroke="var(--color-card)" strokeWidth="7" strokeLinecap="round">
        <path d="M0 52 H320" /><path d="M0 112 H320" /><path d="M96 0 V150" /><path d="M214 0 V150" />
      </g>
      {/* river */}
      <path d="M0 132 C60 120 110 142 170 128 S270 110 320 124" fill="none" stroke="var(--art-water)" strokeWidth="9" strokeLinecap="round" />
      {/* blocks */}
      <g fill="var(--art-field)">
        <rect x="14" y="10" width="70" height="32" rx="5" /><rect x="228" y="64" width="78" height="38" rx="5" /><rect x="108" y="64" width="40" height="38" rx="5" />
      </g>
      {/* green: park, preserve, playing field */}
      <path d="M110 10 H200 Q206 10 206 16 V38 Q206 44 200 44 H116 Q110 44 110 38Z" fill="var(--art-hill-2)" />
      <path d="M160 64 H204 V102 H166 Q158 102 158 94 V70 Q158 64 164 64Z" fill="var(--art-leaf)" />
      <path d="M228 10 C260 4 300 8 308 20 C314 34 296 44 268 42 C244 41 226 34 228 10Z" fill="var(--art-hill-2)" />
      <path d="M14 64 H84 V102 H14Z" fill="var(--art-plot)" rx="5" />
      <g fill="var(--color-sage-deep)">
        {[[132, 27], [150, 22], [176, 30], [181, 82], [262, 24], [284, 30], [40, 80], [62, 88]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="5" />
        ))}
      </g>
    </svg>
  )
}

/** Drinking water: a single drop, outlined in white like the stickers. */
export function WaterDrop({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 80" className={className} aria-hidden="true" focusable="false">
      <path d="M32 6 C32 6 10 34 10 50 A22 22 0 0 0 54 50 C54 34 32 6 32 6Z" fill="var(--art-water)" stroke="#fff" strokeWidth="7" strokeLinejoin="round" paintOrder="stroke" />
      <path d="M32 6 C32 6 10 34 10 50 A22 22 0 0 0 54 50 C54 34 32 6 32 6Z" fill="none" stroke="var(--art-hill-2)" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M20 50 A12 12 0 0 0 26 61" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  )
}

export type StuckSpot = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'

const SPOT_CLASS: Record<StuckSpot, string> = {
  'top-left': 'top-0 left-5 -translate-y-1/2 -rotate-[4deg] sm:left-7',
  'top-right': 'top-0 right-5 -translate-y-1/2 rotate-[5deg] sm:right-7',
  'bottom-left': 'bottom-0 left-6 translate-y-1/2 rotate-[4deg] sm:left-8',
  'bottom-right': 'bottom-0 right-6 translate-y-1/2 -rotate-[5deg] sm:right-8',
}

/** Extra room a card gives the half of the sticker that sits inside it. */
export const stuckRoom = (spot: StuckSpot) => (spot.startsWith('top') ? 'pt-14' : 'pb-14')

/**
 * The picture a question asks for by name in questions.json ("illustration"), as a small sticker stuck across
 * an edge of its card (half on the card, half on the page). The card needs `relative` and some room on that
 * edge (stuckRoom) so the sticker doesn't cover the question.
 */
export function StuckSticker({ name, spot = 'top-left', className = '' }: { name?: string; spot?: StuckSpot; className?: string }) {
  if (!name) return null
  const body =
    name === 'greenMap' ? <Sticker name="mountain-sunrise" className="h-auto w-[112px]" />
    : name === 'places' ? (
      // a town, a park and a village, none favoured
      <span className="flex items-end">
        <Sticker name="shopfront" className="relative z-[1] h-auto w-[64px] -rotate-6" />
        <Sticker name="oak-tree" className="relative z-[2] -mx-2 h-auto w-[58px]" />
        <Sticker name="cottage" className="relative z-[1] h-auto w-[64px] rotate-6" />
      </span>
    )
    // no water sticker in the pack, so a drop drawn to match
    : name === 'waterDrop' ? <WaterDrop className="h-auto w-[56px]" />
    : null
  if (!body) return null
  return (
    <span aria-hidden="true"
      className={`pointer-events-none absolute z-[1] drop-shadow-[0_2px_2px_rgba(31,29,26,0.18)] ${SPOT_CLASS[spot]} ${className}`}>
      {body}
    </span>
  )
}
