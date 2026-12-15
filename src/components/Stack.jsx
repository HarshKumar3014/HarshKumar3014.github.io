import { Section, Glass } from './Section'
import { skillGroups } from '../data'

export default function Stack() {
  return (
    <Section id="stack" title="Toolkit">
      <Glass className="divide-y divide-line px-7 sm:px-8">
        {skillGroups.map((g) => (
          <div key={g.label} className="grid gap-3 py-5 sm:grid-cols-[150px_1fr] sm:gap-8">
            <p className="font-mono text-[11.5px] text-muted sm:pt-1.5">{g.label}</p>
            <div className="flex flex-wrap gap-2">
              {g.items.map((s) => (
                <span key={s} className="chip">
                  {s}
                </span>
              ))}
            </div>
          </div>
        ))}
      </Glass>
    </Section>
  )
}
