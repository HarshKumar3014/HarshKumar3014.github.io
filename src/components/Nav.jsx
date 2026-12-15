import { useEffect, useState } from 'react'
import { Moon, Search, Sun } from 'lucide-react'
import { useTheme } from '../useTheme'
import { openPalette } from '../nav'

const links = [
  { label: 'Research', href: '#research' },
  { label: 'Projects', href: '#projects', hide: 'hidden sm:block' },
  { label: 'Experience', href: '#experience', hide: 'hidden md:block' },
  { label: 'Contact', href: '#contact', hide: 'hidden md:block' },
]

export default function Nav() {
  const { theme, toggle } = useTheme()
  const [active, setActive] = useState('')
  const [mac] = useState(
    () => typeof navigator === 'undefined' || /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent),
  )

  useEffect(() => {
    // #top is watched too, so the highlight clears when you scroll back up
    const sections = ['#top', ...links.map((l) => l.href)].map((h) => document.querySelector(h)).filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
        if (visible) setActive(visible.target.id === 'top' ? '' : `#${visible.target.id}`)
      },
      { rootMargin: '-25% 0px -65% 0px' },
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-4 sm:px-6">
      <nav className="glass mx-auto flex max-w-[1152px] items-center justify-between gap-3 !rounded-full py-2 pl-5 pr-2">
        <a href="#top" className="flex shrink-0 items-center gap-2 whitespace-nowrap font-display text-[16px] font-[700] tracking-[-0.02em] text-ink">
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <line x1="4" y1="13" x2="9" y2="4" stroke="var(--lilac)" strokeWidth="1.4" />
            <line x1="9" y1="4" x2="14" y2="12" stroke="var(--rose)" strokeWidth="1.4" />
            <line x1="4" y1="13" x2="14" y2="12" stroke="var(--sky)" strokeWidth="1.4" />
            <circle cx="4" cy="13" r="2.2" fill="var(--sky)" />
            <circle cx="9" cy="4" r="2.2" fill="var(--lilac)" />
            <circle cx="14" cy="12" r="2.2" fill="var(--amber)" />
          </svg>
          Harsh Kumar
        </a>

        <div className="flex items-center gap-1">
          <ul className="flex items-center">
            {links.map((l) => (
              <li key={l.href} className={l.hide}>
                <a
                  href={l.href}
                  aria-current={active === l.href ? 'true' : undefined}
                  className={`block rounded-full px-3 py-1.5 text-[14px] transition-colors ${
                    active === l.href ? 'bg-lilac-soft text-ink' : 'text-muted hover:text-ink'
                  }`}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <button
            onClick={openPalette}
            aria-label="Open the jump menu"
            className="ml-1 inline-flex items-center gap-2 rounded-full border border-line-strong bg-panel py-1.5 pl-2.5 pr-2 text-[13px] text-muted transition-colors hover:border-lilac hover:text-ink"
          >
            <Search size={13} />
            <span className="kbd hidden h-[18px] sm:inline-flex">{mac ? '⌘K' : 'Ctrl K'}</span>
          </button>
          <button
            onClick={toggle}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            className="grid h-8 w-8 place-items-center rounded-full border border-line-strong bg-panel text-muted transition-colors hover:border-lilac hover:text-ink"
          >
            {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
          </button>
        </div>
      </nav>
    </header>
  )
}
