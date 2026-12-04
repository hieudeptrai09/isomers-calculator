import { Card, Form } from 'antd'
import { NumberStepper } from '../../components/common/NumberStepper.tsx'
import { useCalculatorParams } from '../../hooks/useCalculatorParams.ts'
import { useIsomerCount } from '../../hooks/useIsomerCount.ts'
import { MAX_COUNT_CARBONS } from '../../logic/functionalGroups.ts'
import { EnumeratorPanel } from '../enumerator/EnumeratorPanel.tsx'
import { GroupPicker } from './GroupPicker.tsx'
import { ResultHeader } from './ResultHeader.tsx'

export function CalculatorPanel() {
  const { carbons, groupId, setCarbons, setGroupId } = useCalculatorParams()
  const result = useIsomerCount(groupId, carbons)

  return (
    <section className="flex flex-col gap-5">
      <Card>
        <Form layout="vertical" component={false}>
          <div className="flex flex-col gap-5">
            <NumberStepper
              label="Carbon atoms (n)"
              value={carbons}
              min={1}
              max={MAX_COUNT_CARBONS}
              onChange={setCarbons}
            />
            <GroupPicker value={groupId} onChange={setGroupId} />
          </div>
        </Form>
      </Card>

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
