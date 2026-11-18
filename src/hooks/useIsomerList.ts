import { useMemo } from 'react'
import {
  canListIsomers,
  countIsomers,
  listIsomers,
  type FunctionalGroup,
} from '../logic/functionalGroups.ts'

export interface ListedIsomer {
  /** 1-based position in the full list (stays the same when filtering) */
  number: number
  formula: string
}

/** Every isomer of `group` with `carbons` carbons, optionally filtered by a text query. */
export function useIsomerList(group: FunctionalGroup, carbons: number, query: string) {
  const available = canListIsomers(group, carbons)

  const formulas = useMemo(() => listIsomers(group, carbons), [group, carbons])

  const all: ListedIsomer[] = useMemo(
    () => formulas.map((formula, i) => ({ number: i + 1, formula })),
    [formulas],
  )

  const visible = useMemo(() => {
    const needle = query.trim().toUpperCase()
    return needle ? all.filter((isomer) => isomer.formula.toUpperCase().includes(needle)) : all
  }, [all, query])

  // Count from the formula, to check the list against
  const expectedCount = countIsomers(group, carbons)

  return { available, formulas, all, visible, expectedCount }
}
