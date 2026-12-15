import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  AtSign,
  CornerDownLeft,
  FileText,
  Hash,
  Moon,
  Search,
  Sun,
} from 'lucide-react'
import { GithubIcon, LinkedinIcon, ScholarIcon, XIcon } from './BrandIcons'
import { papers, profile } from '../data'
import { goTo, PALETTE_EVENT } from '../nav'
import { toggleTheme, useTheme } from '../useTheme'

const open = (url) => window.open(url, '_blank', 'noopener,noreferrer')

function buildItems(theme) {
  const sections = [
    ['Top', '#top'],
    ['News', '#news'],
    ['Research', '#research'],
    ['Projects', '#projects'],
    ['Experience', '#experience'],
    ['Toolkit', '#stack'],
    ['Get in touch', '#contact'],
  ].map(([label, hash]) => ({ group: 'Go to', label, Icon: Hash, run: () => goTo(hash) }))

  const paperItems = papers.map((p) => ({
    group: 'Papers',
    label: p.short,
    hint: `${p.venue} ${p.year}`,
    keywords: `${p.title} ${p.areas.join(' ')}`,
    Icon: ArrowRight,
    run: () => goTo(`#paper-${p.id}`),
  }))

  const actions = [
    {
      group: 'Actions',
      label: 'Copy email',
      hint: profile.email,
      Icon: AtSign,
      keepOpen: true,
      run: () => navigator.clipboard?.writeText(profile.email),
      done: 'Copied',
    },
    { group: 'Actions', label: 'Open CV', hint: 'PDF', Icon: FileText, run: () => open(profile.resumeUrl) },
    {
      group: 'Actions',
      label: theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme',
      keywords: 'theme dark light mode',
      Icon: theme === 'dark' ? Sun : Moon,
      keepOpen: true,
      run: toggleTheme,
    },
  ]

  const links = [
    ['Google Scholar', profile.socials.scholar, ScholarIcon],
    ['GitHub', profile.socials.github, GithubIcon],
    ['LinkedIn', profile.socials.linkedin, LinkedinIcon],
    ['X', profile.socials.x, XIcon],
  ].map(([label, url, Icon]) => ({ group: 'Elsewhere', label, Icon, external: true, run: () => open(url) }))

  return [...sections, ...paperItems, ...actions, ...links]
}

// lower is better, -1 is no match: label substring > keyword substring > label subsequence
function score(query, label, keywords = '') {
  const q = query.toLowerCase()
  const l = label.toLowerCase()
  const k = keywords.toLowerCase()
  if (l.includes(q)) return l.indexOf(q)
  if (k.includes(q)) return 20 + k.indexOf(q) / 100
  let li = 0
  let s = 0
  for (const ch of q) {
    const at = l.indexOf(ch, li)
    if (at === -1) return -1
    s += at - li
    li = at + 1
  }
  return 50 + s
}

export default function CommandPalette() {
  const { theme } = useTheme()
  const [isOpen, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [index, setIndex] = useState(0)
  const [flash, setFlash] = useState(null)
  const listRef = useRef(null)
  const returnFocus = useRef(null)

  const items = useMemo(() => buildItems(theme), [theme])
  const results = useMemo(() => {
    if (!query.trim()) return items
    return items
      .map((it) => ({ it, s: score(query.trim(), it.label, `${it.keywords ?? ''} ${it.group}`) }))
      .filter((r) => r.s >= 0)
      .sort((a, b) => a.s - b.s)
      .map((r) => r.it)
  }, [items, query])

  const show = useCallback(() => {
    returnFocus.current = document.activeElement
    setQuery('')
    setIndex(0)
    setOpen(true)
  }, [])

  const hide = useCallback(() => {
    setOpen(false)
    returnFocus.current?.focus?.({ preventScroll: true })
  }, [])

  // global shortcuts: ⌘K / Ctrl+K toggle, "/" opens when not typing
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        isOpen ? hide() : show()
        return
      }
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable
      if (!isOpen && e.key === '/' && !typing) {
        e.preventDefault()
        show()
      }
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener(PALETTE_EVENT, show)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener(PALETTE_EVENT, show)
    }
  }, [isOpen, show, hide])

  useEffect(() => {
    if (!isOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [isOpen])

  useEffect(() => {
    if (!flash) return
    const t = setTimeout(() => setFlash(null), 1400)
    return () => clearTimeout(t)
  }, [flash])

  useEffect(() => {
    listRef.current?.querySelector('[data-active="true"]')?.scrollIntoView({ block: 'nearest' })
  }, [index])

  const run = (item) => {
    if (!item) return
    if (item.keepOpen) {
      item.run()
      if (item.done) setFlash(item.label)
      return
    }
    setOpen(false)
    item.run()
  }

  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setIndex((i) => (results.length ? (i + 1) % results.length : 0))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setIndex((i) => (results.length ? (i - 1 + results.length) % results.length : 0))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      run(results[index])
    } else if (e.key === 'Escape') {
      e.preventDefault()
      hide()
    } else if (e.key === 'Tab') {
      e.preventDefault() // keep focus inside the dialog
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-start justify-center px-4 pt-[14vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
        >
          <div className="absolute inset-0 bg-bg/50 backdrop-blur-[2px]" onClick={hide} aria-hidden="true" />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command menu"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.22, 0.61, 0.36, 1] }}
            className="glass w-full max-w-lg overflow-hidden !rounded-2xl !bg-[var(--glass-strong)]"
          >
            <div className="flex items-center gap-2.5 border-b border-line px-4">
              <Search size={15} className="shrink-0 text-faint" />
              <input
                autoFocus
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value)
                  setIndex(0)
                }}
                onKeyDown={onKeyDown}
                placeholder="Jump to a paper, section, or action…"
                className="h-12 w-full bg-transparent text-[14.5px] text-ink outline-none placeholder:text-faint focus-visible:outline-none"
                role="combobox"
                aria-expanded="true"
                aria-controls="cmdk-list"
                aria-activedescendant={results[index] ? `cmdk-${index}` : undefined}
              />
              <span className="kbd shrink-0">esc</span>
            </div>

            <ul ref={listRef} id="cmdk-list" role="listbox" className="max-h-[52vh] overflow-y-auto p-2">
              {results.length === 0 && (
                <li className="px-3 py-8 text-center font-mono text-[12px] text-faint">Nothing matches “{query}”</li>
              )}
              {results.map((item, i) => {
                const header = !query.trim() && item.group !== results[i - 1]?.group
                const active = i === index
                const { Icon } = item
                return (
                  <li key={`${item.group}-${item.label}`} role="presentation">
                    {header && (
                      <p className="eyebrow px-3 pb-1.5 pt-3 first:pt-1.5" role="presentation">
                        {item.group}
                      </p>
                    )}
                    <div
                      id={`cmdk-${i}`}
                      role="option"
                      aria-selected={active}
                      data-active={active}
                      onMouseMove={() => setIndex(i)}
                      onClick={() => run(item)}
                      className={`flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-[14px] transition-colors ${
                        active ? 'bg-panel text-ink' : 'text-ink-soft'
                      }`}
                    >
                      <span className={`shrink-0 ${active ? 'text-ink' : 'text-faint'}`}>
                        <Icon size={14} />
                      </span>
                      <span className="flex-1 truncate">{item.label}</span>
                      {flash === item.label ? (
                        <span className="font-mono text-[11px] text-teal">{item.done ?? 'Done'}</span>
                      ) : item.hint ? (
                        <span className="truncate font-mono text-[11px] text-faint">{item.hint}</span>
                      ) : null}
                      {item.external && <ArrowUpRight size={13} className="text-faint" />}
                      {active && !item.external && <CornerDownLeft size={12} className="text-faint" />}
                    </div>
                  </li>
                )
              })}
            </ul>

            <div className="flex items-center gap-4 border-t border-line px-4 py-2 font-mono text-[10.5px] text-faint">
              <span className="inline-flex items-center gap-1">
                <span className="kbd">↑</span>
                <span className="kbd">↓</span> move
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="kbd">↵</span> select
              </span>
              <span className="ml-auto inline-flex items-center gap-1">
                <span className="kbd">/</span> or <span className="kbd">⌘K</span>
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
