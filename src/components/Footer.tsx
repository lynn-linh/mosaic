export function Footer({ onAbout }: { onAbout: () => void }) {
  return (
    <footer className="mx-auto flex w-full max-w-[560px] flex-wrap items-center justify-center gap-x-4 gap-y-1 px-5 py-6 text-[13px] text-ink-soft">
      <span>Your answers stay on this device.</span>
      <button type="button" onClick={onAbout} className="min-h-[44px] underline underline-offset-4 hover:text-ink">About this project</button>
    </footer>
  )
}
