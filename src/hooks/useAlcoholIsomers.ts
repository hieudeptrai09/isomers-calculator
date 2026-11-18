import { useMemo } from 'react'
import { alkylCount } from '../logic/alkylCounts.ts'
import { getAlkylGroups, toAlcohol, type AlkylGroup } from '../logic/alkylEnumeration.ts'

export interface AlcoholIsomer {
  /** 1-based position in the full list (stays the same when filtering) */
  number: number
  formula: string
}

/** Lists the alcohols with `carbons` carbons, optionally filtered by a text query. */
export function useAlcoholIsomers(carbons: number, query: string) {
  const groups: readonly AlkylGroup[] = useMemo(() => getAlkylGroups(carbons), [carbons])

  const all: AlcoholIsomer[] = useMemo(
    () => groups.map((group, i) => ({ number: i + 1, formula: toAlcohol(group) })),
    [groups],
  )

  const visible = useMemo(() => {
    const needle = query.trim().toUpperCase()
    return needle ? all.filter((isomer) => isomer.formula.toUpperCase().includes(needle)) : all
  }, [all, query])

  // Count from the formula, to check the list against
  const expectedCount = alkylCount(carbons)

  return { groups, all, visible, expectedCount }
}
