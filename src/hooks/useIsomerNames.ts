import { useEffect, useState } from 'react'
import type { FunctionalGroup } from '../logic/functionalGroups.ts'
import { nameIsomers } from '../logic/isomerNames.ts'

/** How long one batch of naming may hold the page before it lets the browser draw and react */
const BATCH_MS = 25

interface NamingState {
  formulas: readonly string[]
  /** Lower-case names of every isomer */
  names: readonly string[]
}

/**
 * Lower-case IUPAC names of a whole formula list, made in small batches so the page
 * stays responsive: naming the longest lists takes a few seconds. Nothing is named
 * until `wanted` is true. Names already made for the list on screen or for a download
 * are not made again, and naming picks up where it stopped when the filter is cleared.
 */
export function useIsomerNames(group: FunctionalGroup, formulas: readonly string[], wanted: boolean) {
  const [state, setState] = useState<NamingState | null>(null)

  useEffect(() => {
    if (!wanted) return

    let timer: ReturnType<typeof setTimeout>
    const runBatch = () => {
      const names = nameIsomers(group.id, formulas, performance.now() + BATCH_MS)
      // State is set once, at the end, so the page does not re-render after every batch
      if (names) setState({ formulas, names: names.map((name) => name.toLowerCase()) })
      else timer = setTimeout(runBatch, 0)
    }
    // Started from a timer, also when the names are already there, so the effect itself never sets state
    timer = setTimeout(runBatch, 0)

    return () => clearTimeout(timer)
  }, [group, formulas, wanted])

  /** null until every isomer of this list is named */
  return state?.formulas === formulas ? state.names : null
}
