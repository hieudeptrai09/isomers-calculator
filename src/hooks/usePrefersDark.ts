import { useSyncExternalStore } from 'react'

const query = window.matchMedia('(prefers-color-scheme: dark)')

const subscribe = (onChange: () => void) => {
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

/** True while the OS / browser is in dark mode; updates live when it changes. */
export function usePrefersDark(): boolean {
  return useSyncExternalStore(subscribe, () => query.matches)
}
