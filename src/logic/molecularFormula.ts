import type { FormulaRule } from './functionalGroups.ts'

/** One element of a formula; `count` is "" when it is 1, e.g. C4H10O -> C "4", H "10", O "". */
export interface FormulaPart {
  symbol: string
  count: string
}

const countText = (count: number) => (count === 1 ? '' : String(count))

/** General formula, e.g. alcohols -> CnH2n+2O */
export function generalFormula(rule: FormulaRule): FormulaPart[] {
  const { perCarbon, offset } = rule.hydrogen
  const hydrogen =
    `${perCarbon === 1 ? '' : perCarbon}n` +
    (offset > 0 ? `+${offset}` : offset < 0 ? `−${-offset}` : '')
  return [
    { symbol: 'C', count: 'n' },
    { symbol: 'H', count: hydrogen },
    ...rule.others.map(([symbol, count]) => ({ symbol, count: countText(count) })),
  ]
}

/** Formula for a given carbon count, e.g. alcohols with 4 carbons -> C4H10O */
export function formulaFor(rule: FormulaRule, carbons: number): FormulaPart[] {
  const hydrogens = rule.hydrogen.perCarbon * carbons + rule.hydrogen.offset
  return [
    { symbol: 'C', count: countText(carbons) },
    ...(hydrogens > 0 ? [{ symbol: 'H', count: countText(hydrogens) }] : []),
    ...rule.others.map(([symbol, count]) => ({ symbol, count: countText(count) })),
  ]
}
