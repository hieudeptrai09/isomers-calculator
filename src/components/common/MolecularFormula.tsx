import type { FormulaPart } from '../../logic/molecularFormula.ts'

interface MolecularFormulaProps {
  parts: readonly FormulaPart[]
}

/** Renders a molecular formula such as C4H10O or CnH2n+2O with subscripts. */
export function MolecularFormula({ parts }: MolecularFormulaProps) {
  return (
    <span className="whitespace-nowrap">
      {parts.map((part) => (
        <span key={part.symbol}>
          {part.symbol}
          {part.count && <sub>{part.count}</sub>}
        </span>
      ))}
    </span>
  )
}
