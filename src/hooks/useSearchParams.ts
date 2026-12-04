import { useMemo, useSyncExternalStore } from 'react'

/** pushState fires no event, so the hooks are told here when the query string changes */
const listeners = new Set<() => void>()

const subscribe = (onChange: () => void) => {
  listeners.add(onChange)
  window.addEventListener('popstate', onChange)
  return () => {
    listeners.delete(onChange)
    window.removeEventListener('popstate', onChange)
  }
}

const getSearch = () => window.location.search

/**
 * Sets the given params and keeps the others. Each change is a new history entry,
 * so Back returns to the previous choice (popstate then updates the hooks).
 */
function setSearchParams(values: Record<string, string>) {
  const url = new URL(window.location.href)
  for (const [key, value] of Object.entries(values)) url.searchParams.set(key, value)
  if (url.href === window.location.href) return
  window.history.pushState(null, '', url)
  listeners.forEach((listener) => listener())
}

/** The page's query string, kept in sync with the address bar */
export function useSearchParams() {
  const search = useSyncExternalStore(subscribe, getSearch)
  const params = useMemo(() => new URLSearchParams(search), [search])
  return [params, setSearchParams] as const
}
