import { useSyncExternalStore } from 'react'

/** Distance units for "about a mile" questions. Stored on this device; the saved answers don't change. */
export type Units = 'miles' | 'km'

const KEY = 'merq-units'
const EVENT = 'merq-units-change'

/** Miles by default in the US (and Liberia, Myanmar), kilometers elsewhere, until the person picks. */
function read(): Units {
  try {
    const v = localStorage.getItem(KEY)
    if (v === 'miles' || v === 'km') return v
  } catch { /* private mode */ }
  return /-(US|LR|MM)$/i.test(navigator.language) ? 'miles' : 'km'
}

export function setUnits(u: Units) {
  try { localStorage.setItem(KEY, u) } catch { /* private mode */ }
  window.dispatchEvent(new Event(EVENT))
}

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb)
  window.addEventListener('storage', cb)
  return () => { window.removeEventListener(EVENT, cb); window.removeEventListener('storage', cb) }
}

export function useUnits(): Units {
  return useSyncExternalStore(subscribe, read, () => 'miles')
}

/** Questions that mention a distance get the toggle. */
export const hasDistance = (text: string) => text.includes('about a mile')

/** 1 mile ≈ 1.6 km, said as the easier "about 1.5 kilometers". */
export function inUnits(text: string, u: Units) {
  return u === 'km' ? text.replaceAll('about a mile', 'about 1.5 kilometers') : text
}
