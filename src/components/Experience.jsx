import { Section, Glass, CardLabel } from './Section'
import { timeline, awards } from '../data'

function Entry({ item }) {
  return (
    <li className="relative pl-6">
      <span
        className={`absolute left-0 top-[7px] h-2.5 w-2.5 rounded-full ring-4 ring-[var(--glass-strong)] ${
          item.kind === 'education' ? 'bg-lilac' : 'bg-mint'
        }`}
        aria-hidden="true"
      />
      <p className="font-mono text-[11.5px] text-muted">{item.period}</p>
      <h3 className="mt-1 font-display text-[19px] font-[650] leading-snug tracking-[-0.01em] text-ink">{item.title}</h3>
      <p className="text-[14px] text-muted">{item.org}</p>
      {item.detail && <p className="mt-2 text-[15px] leading-[1.65] text-ink-soft">{item.detail}</p>}
      {item.points && (
        <ul className="mt-2.5 space-y-2">
          {item.points.map((pt) => (
            <li key={pt} className="text-[15px] leading-[1.62] text-ink-soft">
              {pt}
            </li>
          ))}
        </ul>
      )}
    </li>
  )
}

function Timeline({ items }) {
  return (
    <ol className="relative space-y-8 before:absolute before:bottom-2 before:left-[4.5px] before:top-2 before:w-px before:bg-line-strong">
      {items.map((item) => (
        <Entry key={`${item.org}-${item.period}`} item={item} />
      ))}
    </ol>
  )
}

export default function Experience() {
  const work = timeline.filter((t) => t.kind === 'work')
  const school = timeline.filter((t) => t.kind === 'education')

  return (
    <Section id="experience" title="Experience">
      <div className="grid gap-4 lg:grid-cols-12">
        <Glass className="p-7 sm:p-8 lg:col-span-7">
          <CardLabel>Industry</CardLabel>
          <Timeline items={work} />
        </Glass>
        <Glass className="flex flex-col p-7 sm:p-8 lg:col-span-5">
          <CardLabel>Education</CardLabel>
          <Timeline items={school} />
          {awards.length > 0 && (
            <div className="mt-auto pt-8">
              <CardLabel>Awards</CardLabel>
              <ul className="space-y-1">
                {awards.map((a) => (
                  <li key={a} className="text-[15px] text-ink-soft">
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Glass>
      </div>
    </Section>
  )
}
