// Simple line icons. No human figures anywhere, on purpose.
const paths: Record<string, React.ReactNode> = {
  house: <><path d="M4 11.5 12 5l8 6.5" /><path d="M6.5 10v9h11v-9" /><path d="M10.5 19v-5h3v5" /></>,
  wrench: <path d="M14.5 5.5a4 4 0 0 0-4.9 5.2L4.8 15.5a1.8 1.8 0 0 0 2.6 2.6l4.8-4.8a4 4 0 0 0 5.2-4.9l-2.4 2.4-2.2-.5-.5-2.2z" />,
  drop: <path d="M12 4.5s-5.5 6.2-5.5 9.8a5.5 5.5 0 0 0 11 0C17.5 10.7 12 4.5 12 4.5z" />,
  cup: <><path d="M5.5 9h10v5.5a4 4 0 0 1-4 4h-2a4 4 0 0 1-4-4z" /><path d="M15.5 10.5h1.2a2.2 2.2 0 0 1 0 4.4h-1.4" /><path d="M9 4.5c-.6.8.6 1.6 0 2.5M12 4.5c-.6.8.6 1.6 0 2.5" /></>,
  glass: <><path d="M7 4.5h10l-1.2 7.2a3.8 3.8 0 0 1-7.6 0z" /><path d="M12 15.5v4M9 19.5h6" /></>,
  leaf: <><path d="M5.5 18.5C5 11 9.5 5.5 18.5 5.5c0 9-5.5 13.5-13 13z" /><path d="M5.5 18.5 13 11" /></>,
  seed: <><path d="M12 19.5v-7" /><path d="M12 13c0-3.5-2.5-5.5-6-5.5 0 3.5 2.5 5.5 6 5.5z" /><path d="M12 12.5c0-3 2.2-5 5.5-5 0 3-2.2 5-5.5 5z" /><path d="M8 19.5h8" /></>,
  path: <><path d="M5 19.5c3-1 2.5-4.5 6-5.5s4.5-3.5 3-6.5" /><circle cx="14.5" cy="5.5" r="1.8" /><circle cx="5" cy="19.5" r="1" /></>,
  sun: <><circle cx="12" cy="12" r="3.8" /><path d="M12 3.5v2M12 18.5v2M3.5 12h2M18.5 12h2M6 6l1.4 1.4M16.6 16.6 18 18M6 18l1.4-1.4M16.6 7.4 18 6" /></>,
  sprout: <><path d="M12 20v-8" /><path d="M12 12C12 8 9 6 5 6c0 4 3 6 7 6z" /><path d="M12 14c0-3 2.5-5 6-5 0 3-2.5 5-6 5z" /></>,
  moon: <path d="M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5z" />,
  check: <path d="m6 12.5 4 4 8-9" />,
  back: <path d="M14.5 6 8.5 12l6 6" />,
  next: <path d="m9.5 6 6 6-6 6" />,
  plus: <path d="M12 6v12M6 12h12" />,
  minus: <path d="M6 12h12" />,
  download: <><path d="M12 4.5v10M8 11l4 4 4-4" /><path d="M5 18.5h14" /></>,
  chevron: <path d="m7 10 5 5 5-5" />,
  flower: <><circle cx="12" cy="9" r="2" /><path d="M12 7a2.5 2.5 0 1 1 2-3.5A2.5 2.5 0 1 1 15.5 8 2.5 2.5 0 1 1 13.5 12 2.5 2.5 0 1 1 9 11.5 2.5 2.5 0 1 1 8.5 6.5 2.5 2.5 0 1 1 12 7" /><path d="M12 11v9M12 16c-1.5-2-3.5-2.5-5-2" /></>,
}

export function Icon({ name, size = 24, className = '', strokeWidth = 1.6 }: { name: string; size?: number; className?: string; strokeWidth?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" className={className}>
      {paths[name] ?? paths.sprout}
    </svg>
  )
}
