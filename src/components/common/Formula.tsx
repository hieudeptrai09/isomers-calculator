interface FormulaProps {
  /** Condensed formula such as "(CH3)2CH-CH2-OH" */
  value: string
}

/** Renders a condensed formula with the atom counts as subscripts. */
export function Formula({ value }: FormulaProps) {
  // In these formulas every digit is a count, e.g. CH3 or (CH3)2
  const parts = value.split(/(\d+)/)
  return (
    <span className="font-mono wrap-anywhere">
      {parts.map((part, i) => (i % 2 === 1 ? <sub key={i}>{part}</sub> : part))}
    </span>
  )
}
