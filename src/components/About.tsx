import { Icon } from './Icon'
import { Sticker } from './Sticker'

export function About({ onBack, onQuestions }: { onBack: () => void; onQuestions: () => void }) {
  return (
    <main className="mx-auto w-full max-w-[560px] flex-1 px-5 py-8">
      <button type="button" onClick={onBack} autoFocus className="inline-flex min-h-[44px] items-center gap-1 text-[15px] text-ink-soft hover:text-ink">
        <Icon name="back" size={18} /> Back
      </button>
      <Sticker name="forest-hills" className="mt-4 h-24 w-auto" />
      <h1 className="mt-4 font-serif text-[34px] leading-tight font-medium">About this project</h1>
      <div className="mt-4 space-y-4 text-[17px] leading-relaxed">
        <p>This questionnaire asks about various aspects of your life, including your background and health history, daily habits, where you have lived, the work you have done, and other life experiences. All responses that you provide will help broaden our understanding of brain health and prevention.</p>
        <p>All responses are optional and will not be linked to your personal identity.</p>
        <p className="text-ink-soft">It is a prototype made for a course on data and the body. Your answers stay in this browser and are never sent anywhere. You can download them at the end.</p>
        <p>
          <button type="button" onClick={onQuestions}
            className="inline-flex min-h-[44px] items-center gap-1 font-medium text-moss-ink underline underline-offset-4 hover:text-ink">
            See the whole questionnaire on one page <Icon name="next" size={18} />
          </button>
        </p>
      </div>
    </main>
  )
}
