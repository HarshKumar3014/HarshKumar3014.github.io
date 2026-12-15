// Tiny in-page navigation bus, so the command palette and news links can jump
// to a paper even when the research filter is currently hiding it.

export const GOTO_EVENT = 'site:goto'
export const PALETTE_EVENT = 'site:palette'

const reduced = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function goTo(hash) {
  window.dispatchEvent(new CustomEvent(GOTO_EVENT, { detail: hash }))
  // let listeners re-render (e.g. clear a filter and cross-fade the list) before
  // scrolling; poll briefly because the target may mount only after an exit animation
  let tries = 0
  const attempt = () => {
    const el = hash === '#top' ? document.body : document.querySelector(hash)
    if (!el) {
      if (++tries < 16) window.setTimeout(attempt, 50)
      return
    }
    el.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' })
    history.replaceState(null, '', hash === '#top' ? location.pathname + location.search : hash)
  }
  window.setTimeout(attempt, 60)
}

export function openPalette() {
  window.dispatchEvent(new CustomEvent(PALETTE_EVENT))
}
