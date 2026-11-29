type ScrollStyles = {
  bodyOverflow: string
  htmlOverflow: string
}

const activeLocks = new Set<symbol>()
let savedStyles: ScrollStyles | null = null

function restoreScrollStyles() {
  if (!savedStyles || typeof document === 'undefined') return
  document.body.style.overflow = savedStyles.bodyOverflow
  document.documentElement.style.overflow = savedStyles.htmlOverflow
  document.documentElement.removeAttribute('data-scroll-locked')
  savedStyles = null
}

/**
 * Owns the global document scroll lock. Locks are reference-counted so an
 * overlay cannot restore another overlay's `overflow: hidden` snapshot.
 */
export function acquireScrollLock() {
  if (typeof document === 'undefined') return () => undefined

  const token = Symbol('scroll-lock')
  if (activeLocks.size === 0) {
    savedStyles = {
      bodyOverflow: document.body.style.overflow,
      htmlOverflow: document.documentElement.style.overflow,
    }
    document.body.style.overflow = 'hidden'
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
