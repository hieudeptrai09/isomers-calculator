import type { FormulaPart } from '../../logic/molecularFormula.ts'

interface MolecularFormulaProps {
  parts: readonly FormulaPart[]
}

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
