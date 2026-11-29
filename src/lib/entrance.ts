export function isHistoryNavigation() {
  if (typeof window === 'undefined') return false
  const navigation = window.performance
    .getEntriesByType('navigation')
    .at(0) as PerformanceNavigationTiming | undefined
  return navigation?.type === 'back_forward'
}

export function shouldPlayEntrance() {
  if (typeof window === 'undefined') return false
  return !isHistoryNavigation() && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
}
