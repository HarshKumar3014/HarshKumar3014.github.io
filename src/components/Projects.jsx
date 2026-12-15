import { GithubIcon } from './BrandIcons'
import { Section, Glass } from './Section'
import ProjectVisual from './ProjectVisual'
import { profile, projects } from '../data'

export default function Projects() {
  return (
    <Section
      id="projects"
      title="Projects"
      right={
        <a href={profile.socials.github} target="_blank" rel="noreferrer" className="link text-[14.5px] text-ink-soft">
          More experiments on GitHub
        </a>
      }
    >
      <div className="grid gap-4 lg:grid-cols-3">
        {projects.map((p) => (
          <Glass key={p.title} as="article" className="flex flex-col p-6">
            <ProjectVisual name={p.title} />

            <div className="mt-6 flex items-center gap-2.5">
              <h3 className="font-display text-[24px] font-[700] tracking-[-0.02em] text-ink">{p.title}</h3>
              {p.note && <span className="chip !py-0.5 !text-[11.5px]">{p.note}</span>}
            </div>
            <p className="mt-0.5 text-[14px] text-muted">{p.subtitle}</p>
            <p className="mt-4 text-[15px] leading-[1.65] text-ink-soft">{p.blurb}</p>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {p.tags.map((t) => (
                <span key={t} className="chip !text-[12px]">
                  {t}
                </span>
              ))}
            </div>

            {p.github && (
              <a
                href={p.github}
                target="_blank"
                rel="noreferrer"
                className="mt-auto inline-flex w-fit items-center gap-2 pt-6 text-[14px] text-ink-soft transition-colors hover:text-ink"
              >
                <GithubIcon size={15} />
                View source
              </a>
            )}
          </Glass>
        ))}
      </div>
    </Section>
  )
}
