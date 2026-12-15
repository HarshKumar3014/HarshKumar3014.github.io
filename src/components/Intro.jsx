import { motion, useReducedMotion } from 'framer-motion'
import { FileText, Mail } from 'lucide-react'
import { GithubIcon, LinkedinIcon, ScholarIcon, XIcon } from './BrandIcons'
import { Glass, CardLabel } from './Section'
import { news, papers, profile } from '../data'
import { goTo } from '../nav'
import portrait from '../assets/harsh-columbia.jpg'

const ease = [0.22, 0.61, 0.36, 1]

const socials = [
  { label: 'Google Scholar', href: profile.socials.scholar, Icon: ScholarIcon },
  { label: 'GitHub', href: profile.socials.github, Icon: GithubIcon },
  { label: 'LinkedIn', href: profile.socials.linkedin, Icon: LinkedinIcon },
  { label: 'X', href: profile.socials.x, Icon: XIcon },
]

const dot = {
  lilac: 'bg-lilac',
  sky: 'bg-sky',
  mint: 'bg-mint',
  peach: 'bg-peach',
  rose: 'bg-rose',
}

export default function Intro() {
  const still = useReducedMotion()
  // one load sequence: the hero cards settle in, in reading order
  const enter = (i) =>
    still
      ? {}
      : {
          // no CSS filter here: it would stop the glass from blurring the backdrop
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, delay: 0.1 + i * 0.1, ease },
        }

  return (
    <section id="top" className="grid gap-4 lg:grid-cols-12">
      {/* intro */}
      <motion.div {...enter(0)} className="lg:col-span-8">
        <Glass className="flex h-full flex-col justify-between gap-10 p-7 sm:p-10">
          <span className="chip w-fit">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-mint" />
            </span>
            {profile.role}, {profile.location}
          </span>

          <div>
            <h1 className="font-display text-[clamp(56px,10vw,128px)] font-[750] leading-[0.86] tracking-[-0.045em] text-ink">
              Harsh
              <br />
              Kumar
            </h1>
            <p className="mt-6 max-w-[50ch] text-[clamp(17px,1.6vw,19px)] leading-[1.6] text-ink-soft">
              {profile.bio[0]}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-lilac px-5 py-2.5 text-[14.5px] font-medium text-white dark:text-[#101113] transition-transform hover:-translate-y-0.5"
            >
              <Mail size={15} />
              Email me
            </a>
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-panel px-5 py-2.5 text-[14.5px] text-ink transition-colors hover:border-lilac"
            >
              <FileText size={15} />
              Read my CV
            </a>
            <span className="mx-1 hidden h-6 w-px bg-line-strong sm:block" aria-hidden="true" />
            {socials.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                title={label}
                className="grid h-10 w-10 place-items-center rounded-full border border-line-strong bg-panel text-ink-soft transition-colors hover:border-lilac hover:text-ink"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </Glass>
      </motion.div>

      {/* portrait */}
      <motion.div {...enter(1)} className="lg:col-span-4">
        <Glass as="figure" className="h-full overflow-hidden p-2">
          <div className="relative h-full min-h-[320px] overflow-hidden rounded-[18px]">
            <img
              src={portrait}
              alt="Harsh Kumar on the steps of Low Library at Columbia University"
              width={1280}
              height={960}
              className="absolute inset-0 h-full w-full object-cover object-[48%_70%]"
            />
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/70 to-transparent" />
            <figcaption className="absolute bottom-3 left-4 right-4 font-mono text-[11.5px] text-white/85">
              Low Library, Columbia University
            </figcaption>
          </div>
        </Glass>
      </motion.div>

      {/* now */}
      <motion.div {...enter(2)} className="lg:col-span-5">
        <Glass className="h-full p-7">
          <CardLabel>Now</CardLabel>
          <p className="text-[16.5px] leading-[1.65] text-ink-soft">{profile.bio[2].replace(/^Currently:\s*/, '')}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {profile.interests.map((t) => (
              <span key={t} className="chip">
                {t}
              </span>
            ))}
          </div>
        </Glass>
      </motion.div>

      {/* news */}
      <motion.div {...enter(3)} className="lg:col-span-7" id="news">
        <Glass className="h-full p-7">
          <CardLabel>News</CardLabel>
          <ol className="-mx-3 space-y-0.5">
            {news.map((n) => {
              const paper = papers.find((p) => p.id === n.paper)
              const body = (
                <>
                  <span className="w-[72px] shrink-0 pt-[2px] font-mono text-[11.5px] text-muted">{n.date}</span>
                  <span className={`mt-[8px] h-1.5 w-1.5 shrink-0 rounded-full ${paper ? dot[paper.accent] : 'bg-faint'}`} />
                  <span className="text-[15px] leading-[1.55] text-ink-soft group-hover:text-ink">{n.text}</span>
                </>
              )
              return (
                <li key={n.text}>
                  {paper ? (
                    <a
                      href={`#paper-${paper.id}`}
                      onClick={(e) => {
                        e.preventDefault()
                        goTo(`#paper-${paper.id}`)
                      }}
                      className="group flex gap-3 rounded-xl px-3 py-2 transition-colors hover:bg-panel"
                    >
                      {body}
                    </a>
                  ) : (
                    <div className="group flex gap-3 px-3 py-2">{body}</div>
                  )}
                </li>
              )
            })}
          </ol>
        </Glass>
      </motion.div>
    </section>
  )
}
