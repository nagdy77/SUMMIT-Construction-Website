export function isHistoryNavigation() {
  if (typeof window === 'undefined') return false
  const navigation = window.performance
    .getEntriesByType('navigation')
    .at(0) as PerformanceNavigationTiming | undefined
  return navigation?.type === 'back_forward'
}

const INTRO_SEEN_KEY = 'summit-intro-seen'

/** The intro plays once per browser, on the first page the visitor opens. */
export function shouldPlayEntrance() {
  if (typeof window === 'undefined') return false
  if (isHistoryNavigation() || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  try {
    return window.localStorage.getItem(INTRO_SEEN_KEY) === null
  } catch {
    // Without storage the visit cannot be remembered, so never repeat the intro on every page.
    return false
  }
}

export function markEntranceSeen() {
  try { window.localStorage.setItem(INTRO_SEEN_KEY, '1') } catch { /* Storage is unavailable. */ }
}
