import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Section, Glass } from './Section'
import PaperVisual from './PaperVisual'
import { papers, profile } from '../data'
import { GOTO_EVENT } from '../nav'

const ease = [0.22, 0.61, 0.36, 1]

const chipTone = {
  lilac: 'bg-lilac-soft text-lilac',
  sky: 'bg-sky-soft text-sky',
  mint: 'bg-mint-soft text-mint',
  peach: 'bg-peach-soft text-peach',
  rose: 'bg-rose-soft text-rose',
}

const LEAD_ROLES = new Set(['First author', 'Sole author', 'Equal contribution'])

function toBibtex(p) {
  const etAl = /,?\s*et al\.?$/
  const names = p.authors.replace(etAl, '').split(', ')
  if (etAl.test(p.authors)) names.push('others')
  const { type, key, booktitle, eprint, url } = p.bib
  const fields = [
    ['title', `{${p.title}}`],
    ['author', names.join(' and ')],
    booktitle && ['booktitle', booktitle],
    ['year', p.year],
    eprint && ['eprint', eprint],
    eprint && ['archivePrefix', 'arXiv'],
    url && ['url', url],
  ].filter(Boolean)
  const body = fields.map(([k, v]) => `  ${k.padEnd(13)} = {${v}}`).join(',\n')
  return `@${type}{${key},\n${body}\n}`
}

function Authors({ authors }) {
  const list = authors.split(', ')
  return (
    <p className="mt-2 text-[13.5px] leading-relaxed text-muted">
      {list.map((a, i) => (
        <span key={a}>
          <span className={a.startsWith('Harsh') ? 'text-ink' : undefined}>{a}</span>
          {i < list.length - 1 && ', '}
        </span>
      ))}
    </p>
  )
}

function CopyButton({ text }) {
  const [done, setDone] = useState(false)
  useEffect(() => {
    if (!done) return
    const t = setTimeout(() => setDone(false), 1600)
    return () => clearTimeout(t)
  }, [done])

  return (
    <button
      onClick={() => navigator.clipboard?.writeText(text).then(() => setDone(true))}
      className="rounded-full border border-line-strong bg-panel px-3 py-1 text-[12.5px] text-ink-soft transition-colors hover:border-lilac hover:text-ink"
    >
      {done ? 'Copied' : 'Copy BibTeX'}
    </button>
  )
}

function Toggle({ on, onClick, children }) {
  return (
    <button
      onClick={onClick}
      aria-expanded={on}
      className={`rounded-full border px-3.5 py-1.5 text-[13.5px] transition-colors ${
        on ? 'border-lilac bg-lilac-soft text-ink' : 'border-line-strong text-muted hover:border-lilac hover:text-ink'
      }`}
    >
      {children}
    </button>
  )
}

function Paper({ paper, flash }) {
  const [panel, setPanel] = useState(null) // null | 'method' | 'cite'
  const bibtex = useMemo(() => toBibtex(paper), [paper])
  const flip = (name) => setPanel((p) => (p === name ? null : name))

  return (
    <Glass
      as="article"
      id={`paper-${paper.id}`}
      className={`scroll-mt-28 p-6 transition-[border-color] duration-700 sm:p-8 ${flash ? '!border-lilac' : ''}`}
    >
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_380px]">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className={`rounded-full px-3 py-1 text-[12.5px] font-medium ${chipTone[paper.accent]}`}>
              {paper.venue} {paper.year}
            </span>
            <span className="chip">{paper.role}</span>
          </div>

          <h3 className="mt-4 max-w-[34ch] font-display text-[clamp(21px,2.2vw,26px)] font-[650] leading-[1.15] tracking-[-0.015em] text-ink">
            {paper.title}
          </h3>
          <Authors authors={paper.authors} />

          <p className="mt-4 max-w-[66ch] text-[16px] leading-[1.68] text-ink-soft">{paper.description}</p>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            {paper.links.map((l) => (
              <a
                key={l.label}
                href={l.url}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-ink px-3.5 py-1.5 text-[13.5px] font-medium text-bg transition-opacity hover:opacity-85"
              >
                {l.label}
              </a>
            ))}
            <Toggle on={panel === 'method'} onClick={() => flip('method')}>
              Method
            </Toggle>
            <Toggle on={panel === 'cite'} onClick={() => flip('cite')}>
              Cite
            </Toggle>
          </div>

          <AnimatePresence initial={false} mode="wait">
            {panel && (
              <motion.div
                key={panel}
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease }}
                className="overflow-hidden"
              >
                {panel === 'method' ? (
                  <div className="mt-5 max-w-[66ch] rounded-2xl border border-line bg-panel p-5">
                    <p className="text-[15px] leading-[1.68] text-ink-soft">{paper.detail}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {paper.tags.map((t) => (
                        <span key={t} className="chip">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="mt-5 rounded-2xl border border-line bg-panel">
                    <div className="flex items-center justify-between gap-3 px-4 pt-3">
                      <span className="font-mono text-[11.5px] text-muted">BibTeX</span>
                      <CopyButton text={bibtex} />
                    </div>
                    <pre className="overflow-x-auto px-4 pb-4 pt-2 font-mono text-[11.5px] leading-[1.6] text-ink-soft">
                      {bibtex}
                    </pre>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="lg:pt-1">
          <PaperVisual id={paper.id} />
        </div>
      </div>
    </Glass>
  )
}

function Filters({ areas, active, setActive }) {
  return (
    <div className="glass no-scrollbar flex max-w-full gap-1 overflow-x-auto !rounded-full p-1" role="tablist" aria-label="Filter papers by area">
      {areas.map(({ name, count }) => {
        const on = active === name
        return (
          <button
            key={name}
            role="tab"
            aria-selected={on}
            onClick={() => setActive(name)}
            className={`relative shrink-0 rounded-full px-3.5 py-1.5 text-[13.5px] transition-colors ${
              on ? 'text-white dark:text-[#101113]' : 'text-muted hover:text-ink'
            }`}
          >
            {on && (
              <motion.span
                layoutId="paper-filter"
                className="absolute inset-0 rounded-full bg-lilac"
                transition={{ type: 'spring', stiffness: 420, damping: 34 }}
              />
            )}
            <span className="relative">
              {name}
              <span className={`ml-1.5 ${on ? 'opacity-70' : 'text-faint'}`}>{count}</span>
            </span>
          </button>
        )
      })}
    </div>
  )
}

export default function Research() {
  const [active, setActive] = useState('All')
  const [flash, setFlash] = useState(null)

  const areas = useMemo(() => {
    const counts = new Map()
    papers.forEach((p) => p.areas.forEach((a) => counts.set(a, (counts.get(a) ?? 0) + 1)))
    const sorted = [...counts].sort((a, b) => b[1] - a[1]).map(([name, count]) => ({ name, count }))
    return [{ name: 'All', count: papers.length }, ...sorted]
  }, [])

  const shown = active === 'All' ? papers : papers.filter((p) => p.areas.includes(active))
  const lead = papers.filter((p) => LEAD_ROLES.has(p.role)).length

  // a jump to a paper hidden by the filter clears the filter, then highlights it
  useEffect(() => {
    const onGo = (e) => {
      const m = /^#paper-(.+)$/.exec(e.detail ?? '')
      if (!m) return
      setActive((cur) => {
        if (cur === 'All') return cur
        const p = papers.find((x) => x.id === m[1])
        return p && p.areas.includes(cur) ? cur : 'All'
      })
      setFlash(m[1])
    }
    window.addEventListener(GOTO_EVENT, onGo)
    return () => window.removeEventListener(GOTO_EVENT, onGo)
  }, [])

  useEffect(() => {
    if (!flash) return
    const t = setTimeout(() => setFlash(null), 1800)
    return () => clearTimeout(t)
  }, [flash])

  return (
    <Section
      id="research"
      title="Research"
      intro={`${papers.length} papers, ${lead} as lead or sole author. ${profile.bio[1]}`}
      right={<Filters areas={areas} active={active} setActive={setActive} />}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={active}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="space-y-4"
        >
          {shown.map((p) => (
            <Paper key={p.id} paper={p} flash={flash === p.id} />
          ))}
        </motion.div>
      </AnimatePresence>
    </Section>
  )
}
