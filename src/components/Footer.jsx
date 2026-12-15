import { profile } from '../data'
import { openPalette } from '../nav'

export default function Footer() {
  return (
    <footer className="mt-16 flex flex-wrap items-center justify-between gap-3 py-10 text-[13px] text-faint">
      <p>
        © {new Date().getFullYear()} Harsh Kumar. Updated {profile.updated}.
      </p>
      <button onClick={openPalette} className="no-print inline-flex items-center gap-1.5 transition-colors hover:text-ink">
        Press <span className="kbd">/</span> to jump anywhere
      </button>
    </footer>
  )
}
