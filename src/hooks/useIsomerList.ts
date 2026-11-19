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

  const expectedCount = countIsomers(group, carbons)

  return { available, formulas, all, visible, expectedCount }
}
