import { useMemo } from 'react'
import {
  canListIsomers,
  countIsomers,
  listIsomers,
  type FunctionalGroup,
} from '../logic/functionalGroups.ts'
import { useIsomerNames } from './useIsomerNames.ts'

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

  const needle = query.trim().toLowerCase()

  // Every isomer is named the first time someone filters, so names can match too
  const names = useIsomerNames(group, formulas, available && needle !== '')

  /** null while the names needed for the filter are still being made */
  const visible = useMemo(() => {
    if (!needle) return all
    if (!names) return null
    return all.filter(
      (isomer, i) => isomer.formula.toLowerCase().includes(needle) || names[i].includes(needle),
    )
  }, [all, names, needle])

  const expectedCount = countIsomers(group, carbons)

  return { available, formulas, all, visible, expectedCount }
}
