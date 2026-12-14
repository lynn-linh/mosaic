import { motion } from 'framer-motion'
import info from '../data/infoSheet.json'
import { Icon } from './Icon'

/** Shown after Begin, before the first question. Text lives in src/data/infoSheet.json. */
export function InfoSheet({ onContinue, onBack }: { onContinue: () => void; onBack: () => void }) {
  return (
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mx-auto w-full max-w-[600px] flex-1 px-5 py-8">
      <button type="button" onClick={onBack} className="inline-flex min-h-[44px] items-center gap-1 text-[15px] text-ink-soft hover:text-ink">
        <Icon name="back" size={18} /> Back
      </button>
      <article className="mt-3 rounded-[20px] border border-line bg-card p-6 sm:p-9">
        <p className="text-[13px] font-medium uppercase tracking-[0.12em] text-sage-deep">{info.eyebrow}</p>
        <h1 className="mt-2 font-serif text-[30px] leading-tight font-medium sm:text-[36px]">{info.title}</h1>
        <p className="mt-4 text-[17px] leading-relaxed">{info.lead}</p>
        <div className="mt-6 space-y-5">
          {info.sections.map((s) => (
            <section key={s.heading}>
              <h2 className="font-serif text-[20px] font-medium">{s.heading}</h2>
              <p className="mt-1 text-[16px] leading-relaxed text-ink-soft">{s.body}</p>
            </section>
          ))}
        </div>
        <p className="mt-6 border-t border-line pt-5 text-[16px] leading-relaxed">
          {info.contact.text}{' '}
          <a href={`mailto:${info.contact.email}`} className="font-medium text-sage-deep underline underline-offset-4">{info.contact.email}</a>.
        </p>
        <p className="mt-4 text-[16px] font-semibold">{info.closing}</p>
        <button type="button" onClick={onContinue} autoFocus
          className="mt-6 inline-flex min-h-[52px] w-full items-center justify-center gap-1 rounded-full bg-ink px-8 text-[17px] font-medium text-paper hover:bg-[#35322D] sm:w-auto">
          {info.continueLabel} <Icon name="next" size={18} />
        </button>
      </article>
    </motion.main>
  )
}
