import { useLayoutEffect, useRef } from 'react'

/**
 * When `key` changes, scrolls back to the start of the element if it was scrolled past.
 * The element's scroll margin sets how far below the top of the window it lands.
 */
export function useScrollBackOnChange<T extends HTMLElement>(key: string) {
  const ref = useRef<T>(null)
  const previousKey = useRef(key)

  useLayoutEffect(() => {
    if (previousKey.current === key) return
    previousKey.current = key

    const element = ref.current
    if (!element) return
    const margin = parseFloat(getComputedStyle(element).scrollMarginTop)
    if (element.getBoundingClientRect().top < margin) element.scrollIntoView({ block: 'start' })
  }, [key])

  return ref
}
