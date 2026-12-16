import { useEffect, useState } from 'react'
import { Icon } from './Icon'

/** Top of every page: the sprout (the site's favicon) takes you to the start page of the version you're on,
 *  and a sun/moon button switches between day and night colors. The choice is remembered in this browser;
 *  until someone picks, the page follows their device setting (see the script in index.html). */
export function TopBar({ onHome }: { onHome: () => void }) {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#101D17' : '#F7F3EC')
  }, [dark])
  const flip = () => {
    const next = !dark
    setDark(next)
    try { localStorage.setItem('merq-theme', next ? 'dark' : 'light') } catch { /* private mode */ }
  }
  return (
    <div className="mx-auto flex w-full max-w-[920px] items-center justify-between px-4 pt-3 sm:px-5">
      <button type="button" onClick={onHome} aria-label="Home: back to the start page"
        className="press flex h-11 w-11 items-center justify-center rounded-[10px] border border-line bg-card">
        <Sprout />
      </button>
      <button type="button" onClick={flip} aria-label={dark ? 'Switch to day colors' : 'Switch to night colors'}
        className="press flex h-11 w-11 items-center justify-center rounded-[10px] border border-line bg-card text-ink">
        <Icon name={dark ? 'sun' : 'moon'} size={20} />
      </button>
    </div>
  )
}

/** The favicon, drawn with the page's color variables so it follows day and night. */
function Sprout() {
  return (
    <svg viewBox="20 30 80 84" width="26" height="26" aria-hidden="true">
      <path d="M60 112V58" stroke="var(--color-sage-deep)" strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M60 86C46 82 38 70 40 58C52 62 60 72 60 86Z" fill="var(--art-leaf)" stroke="var(--color-sage-deep)" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M60 76C74 72 82 60 80 48C68 52 60 62 60 76Z" fill="var(--color-sage)" stroke="var(--color-sage-deep)" strokeWidth="2.5" strokeLinejoin="round" />
      <circle cx="60" cy="42" r="10" fill="var(--art-sun)" stroke="var(--color-clay)" strokeWidth="3" />
    </svg>
  )
}
