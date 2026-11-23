import { useEffect, useState } from 'react'
import type { FunctionalGroup } from '../logic/functionalGroups.ts'
import { tryNameFromFormula } from '../logic/naming/index.ts'

/** How long one batch of naming may hold the page before it lets the browser draw and react */
const BATCH_MS = 25

/** Names made so far for a formula list; kept when the filter is cleared, so naming picks up where it stopped */
interface NamingJob {
  names: string[]
}

/** One job per formula list (the list itself is memoized per group and carbon number) */
const jobs = new WeakMap<readonly string[], NamingJob>()

interface NamingState {
  formulas: readonly string[]
  /** Lower-case names of every isomer */
  names: readonly string[]
}

/**
 * Lower-case IUPAC names of a whole formula list, made in small batches so the page
 * stays responsive: naming the longest lists takes about a second. Nothing is named
 * until `wanted` is true.
 */
export function useIsomerNames(group: FunctionalGroup, formulas: readonly string[], wanted: boolean) {
  const [state, setState] = useState<NamingState | null>(null)

  useEffect(() => {
    if (!wanted) return

    let job = jobs.get(formulas)
    if (!job) {
      job = { names: [] }
      jobs.set(formulas, job)
    }
    const { names } = job

    let timer: ReturnType<typeof setTimeout>
    const runBatch = () => {
      const stopAt = performance.now() + BATCH_MS
      while (names.length < formulas.length && performance.now() < stopAt) {
        names.push(tryNameFromFormula(group.id, formulas[names.length]).toLowerCase())
      }
      // State is set once, at the end, so the page does not re-render after every batch
      if (names.length === formulas.length) setState({ formulas, names })
      else timer = setTimeout(runBatch, 0)
    }
    // Started from a timer, also when the names are already there, so the effect itself never sets state
    timer = setTimeout(runBatch, 0)

    return () => clearTimeout(timer)
  }, [group, formulas, wanted])

  /** null until every isomer of this list is named */
  return state?.formulas === formulas ? state.names : null
}
