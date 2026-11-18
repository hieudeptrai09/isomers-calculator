import { useMemo } from 'react'
import { countIsomers, getGroup } from '../logic/functionalGroups.ts'
import { formulaFor, generalFormula } from '../logic/molecularFormula.ts'

/** Isomer count for one functional group and carbon number, with what the UI shows around it. */
export function useIsomerCount(groupId: string, carbons: number) {
  return useMemo(() => {
    const group = getGroup(groupId)
    return {
      group,
      count: countIsomers(group, carbons),
      generalFormula: generalFormula(group.formula),
      formula: formulaFor(group.formula, carbons),
      // For a combined class, the count of each class it adds up
      breakdown: (group.parts ?? []).map((id) => {
        const part = getGroup(id)
        return { group: part, count: countIsomers(part, carbons) }
      }),
    }
  }, [groupId, carbons])
}
