import { setUnits, useUnits, type Units } from '../units'

/** Miles / Kilometers switch, shown right under a question that mentions a distance. */
export function UnitToggle({ className = '' }: { className?: string }) {
  const units = useUnits()
  const opts: { u: Units; label: string }[] = [{ u: 'miles', label: 'Miles' }, { u: 'km', label: 'Kilometers' }]
  return (
    <div role="group" aria-label="Distance units"
      className={`inline-flex self-start rounded-full border border-line bg-card p-1 text-[14px] ${className}`}>
      {opts.map(({ u, label }) => (
        <button key={u} type="button" aria-pressed={units === u} onClick={() => setUnits(u)}
          className={`min-h-[36px] rounded-full px-4 transition-colors ${units === u ? 'bg-sage-tint font-medium text-ink' : 'text-ink-soft hover:text-ink'}`}>
          {label}
        </button>
      ))}
    </div>
  )
}
