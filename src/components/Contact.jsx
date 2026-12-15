import { useEffect, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { GithubIcon, LinkedinIcon, ScholarIcon, XIcon } from './BrandIcons'
import { Glass } from './Section'
import { profile } from '../data'

const socials = [
  { label: 'Google Scholar', url: profile.socials.scholar, Icon: ScholarIcon },
  { label: 'GitHub', url: profile.socials.github, Icon: GithubIcon },
  { label: 'LinkedIn', url: profile.socials.linkedin, Icon: LinkedinIcon },
  { label: 'X', url: profile.socials.x, Icon: XIcon },
]

export default function Contact() {
  const [copied, setCopied] = useState(false)
  useEffect(() => {
    if (!copied) return
    const t = setTimeout(() => setCopied(false), 1600)
    return () => clearTimeout(t)
  }, [copied])

  return (
    <section id="contact" className="scroll-mt-28 pt-24 sm:pt-32">
      <Glass
        className="overflow-hidden p-8 sm:p-12"
      >
        <h2 className="font-display text-[clamp(38px,6vw,76px)] font-[750] leading-[0.92] tracking-[-0.04em] text-ink">
          Get in touch
        </h2>
        <p className="mt-5 max-w-[56ch] text-[17px] leading-[1.65] text-ink-soft">
          I’m open to research collaborations and to conversations about reasoning, interpretability,
          evaluation, and the places where language models quietly fail. Email is the fastest way to reach me.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="font-display text-[clamp(22px,3.2vw,34px)] font-[650] tracking-[-0.02em] text-ink underline decoration-lilac/50 decoration-2 underline-offset-[0.2em] transition-colors hover:decoration-lilac"
          >
            {profile.email}
          </a>
          <button
            onClick={() => navigator.clipboard?.writeText(profile.email).then(() => setCopied(true))}
            className="inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-panel px-3.5 py-1.5 text-[13.5px] text-ink-soft transition-colors hover:border-lilac hover:text-ink"
          >
            {copied ? <Check size={14} className="text-mint" /> : <Copy size={14} />}
            {copied ? 'Copied' : 'Copy address'}
          </button>
        </div>
        <p className="meta mt-3">Also at {profile.altEmail}</p>

        <div className="mt-10 flex flex-wrap gap-2">
          {socials.map(({ label, url, Icon }) => (
            <a
              key={label}
              href={url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-panel px-4 py-2 text-[14px] text-ink-soft transition-colors hover:border-lilac hover:text-ink"
            >
              <Icon size={15} />
              {label}
            </a>
          ))}
        </div>
      </Glass>
    </section>
  )
}
