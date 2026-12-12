import { useCalculatorParams } from '../../hooks/useCalculatorParams.ts'
import { useIsomerCount } from '../../hooks/useIsomerCount.ts'
import { EnumeratorPanel } from '../enumerator/EnumeratorPanel.tsx'
import { ControlBar } from './ControlBar.tsx'
import { ResultHeader } from './ResultHeader.tsx'

export function CalculatorPanel() {
  const { carbons, groupId, setCarbons, setGroupId } = useCalculatorParams()
  const result = useIsomerCount(groupId, carbons)

  return (
    <section className="flex flex-col gap-5">
      <ControlBar
        groupId={groupId}
        carbons={carbons}
        formula={result.formula}
        count={result.count}
        onGroupChange={setGroupId}
        onCarbonsChange={setCarbons}
      />

      <ResultHeader
        group={result.group}
        carbons={carbons}
        generalFormula={result.generalFormula}
        formula={result.formula}
      />

      <EnumeratorPanel
        group={result.group}
        carbons={carbons}
        count={result.count}
        breakdown={result.breakdown}
      />
    </section>
  )
}
