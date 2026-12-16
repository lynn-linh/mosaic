import { useEffect, useRef } from 'react'

/** A soft orange dot that follows the mouse with a slight lag, like the orb in the About art.
 *  The normal pointer stays visible underneath. Mouse and trackpad only: hidden on touch screens.
 *  Under reduced motion it follows without lag. */
export function CursorDot() {
  const el = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)')
    if (!fine.matches || !el.current) return
    const dot = el.current
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let x = -100, y = -100, tx = -100, ty = -100, raf = 0

    const draw = () => {
      x += (tx - x) * 0.22
      y += (ty - y) * 0.22
      dot.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.1 ? requestAnimationFrame(draw) : 0
    }
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      tx = e.clientX; ty = e.clientY
      if (dot.style.opacity !== '1') { x = tx; y = ty; dot.style.opacity = '1' }
      if (still) { x = tx; y = ty; dot.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`; return }
      if (!raf) raf = requestAnimationFrame(draw)
    }
    const hide = () => { dot.style.opacity = '0' }

    window.addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('pointerleave', hide)
    window.addEventListener('blur', hide)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', hide)
      window.removeEventListener('blur', hide)
    }
  }, [])

  return (
    <div ref={el} aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[3000] h-3 w-3 rounded-full bg-clay opacity-0 transition-opacity duration-200"
      style={{ boxShadow: '0 0 0 5px rgba(201, 123, 90, 0.28)' }} />
  )
}
