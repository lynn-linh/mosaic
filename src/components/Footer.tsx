export function Footer({ onAbout, onQuestions }: { onAbout: () => void; onQuestions?: () => void }) {
  return (
    <footer className="mx-auto flex w-full max-w-[560px] flex-col items-center px-5 py-6 text-[13px] text-ink-soft">
      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
        <span>Your answers stay on this device.</span>
        <button type="button" onClick={onAbout} className="min-h-[44px] underline underline-offset-4 hover:text-ink">About this project</button>
      </div>
      {onQuestions && (
        <button type="button" onClick={onQuestions} className="min-h-[44px] underline underline-offset-4 hover:text-ink">View questions</button>
      )}
    </footer>
  )
}
