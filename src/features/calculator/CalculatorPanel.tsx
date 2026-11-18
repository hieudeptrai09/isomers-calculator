import { Card, Form, Typography } from 'antd'
import { Info } from 'lucide-react'
import { useState } from 'react'
import { NumberStepper } from '../../components/common/NumberStepper.tsx'
import { useIsomerCount } from '../../hooks/useIsomerCount.ts'
import { MAX_COUNT_CARBONS } from '../../logic/functionalGroups.ts'
import { EnumeratorPanel } from '../enumerator/EnumeratorPanel.tsx'
import { GroupPicker } from './GroupPicker.tsx'
import { ResultCard } from './ResultCard.tsx'

/** Number of isomers for a chosen carbon number and functional group. */
export function CalculatorPanel() {
  const [carbons, setCarbons] = useState(4)
  const [groupId, setGroupId] = useState('alcohol')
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

      <ResultCard carbons={carbons} {...result} />

      <Typography.Paragraph type="secondary" className="mb-0 flex gap-2 text-sm">
        <Info className="mt-0.5 size-4 shrink-0" aria-hidden />
        Counts structural isomers of open-chain compounds with exactly one such group and no other
        multiple bonds or rings. Stereoisomers (cis/trans, enantiomers) are not counted separately.
      </Typography.Paragraph>

      <EnumeratorPanel group={result.group} carbons={carbons} />
    </section>
  )
}
