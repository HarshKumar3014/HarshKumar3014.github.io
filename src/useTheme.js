import { useSyncExternalStore } from 'react'

const KEY = 'theme'
const listeners = new Set()

// The inline boot script in index.html sets data-theme before first paint;
// the DOM attribute is the single source of truth every hook reads.
function read() {
  if (typeof document === 'undefined') return 'light'
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
}

function write(theme) {
  document.documentElement.dataset.theme = theme
  try {
    localStorage.setItem(KEY, theme)
  } catch {
    /* private mode — the boot script falls back to light */
  }
  listeners.forEach((l) => l())
}

function subscribe(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function toggleTheme() {
  write(read() === 'dark' ? 'light' : 'dark')
}

/** Shared theme state: the nav toggle and the command palette stay in sync. */
export function useTheme() {
  const theme = useSyncExternalStore(subscribe, read, () => 'light')
  return { theme, toggle: toggleTheme }
}
