type ScrollStyles = {
  htmlOverflow: string
}

const activeLocks = new Set<symbol>()
let savedStyles: ScrollStyles | null = null

function restoreScrollStyles() {
  if (!savedStyles || typeof document === 'undefined') return
  document.documentElement.style.overflow = savedStyles.htmlOverflow
  document.documentElement.removeAttribute('data-scroll-locked')
  savedStyles = null
}

/**
 * Owns the global document scroll lock. Locks are reference-counted so an
 * overlay cannot restore another overlay's `overflow: hidden` snapshot.
 *
 * Only the root element is locked. Giving <body> a scrolling overflow value
 * (hidden/auto) while the root is also non-visible turns <body> into its own
 * scroll container: the sticky header then attaches to <body> instead of the
 * viewport and jumps out of view whenever the page is already scrolled.
 * <body> uses `overflow-x: clip` in CSS for the same reason.
 */
export function acquireScrollLock() {
  if (typeof document === 'undefined') return () => undefined

  const token = Symbol('scroll-lock')
  if (activeLocks.size === 0) {
    savedStyles = {
      htmlOverflow: document.documentElement.style.overflow,
    }
    document.documentElement.style.overflow = 'hidden'
    document.documentElement.setAttribute('data-scroll-locked', 'true')
  }
  activeLocks.add(token)

  let released = false
  return () => {
    if (released) return
    released = true
    activeLocks.delete(token)
    if (activeLocks.size === 0) restoreScrollStyles()
  }
}

/**
 * Browsers do not unmount React effects when placing a page in the
 * back-forward cache. Release transient locks before that snapshot and again
 * when it is restored; component cleanup remains safe because releases are
 * idempotent.
 */
export function resetScrollLocks() {
  activeLocks.clear()
  restoreScrollStyles()
}
