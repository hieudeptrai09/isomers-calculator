import { Card } from 'antd'
import { MolecularFormula } from '../../components/common/MolecularFormula.tsx'
import { NumberStepper } from '../../components/common/NumberStepper.tsx'
import { MAX_COUNT_CARBONS } from '../../logic/functionalGroups.ts'
import type { FormulaPart } from '../../logic/molecularFormula.ts'
import { formatCount } from '../../utils/formatCount.ts'
import { GroupPicker } from './GroupPicker.tsx'

interface ControlBarProps {
  groupId: string
  carbons: number
  formula: readonly FormulaPart[]
  count: bigint
  onGroupChange: (groupId: string) => void
  onCarbonsChange: (carbons: number) => void
}

/**
 * Stays at the top of the window while the list scrolls. If its height changes,
 * change the scroll margin of the list in EnumeratorPanel too.
 */
export function ControlBar({
  groupId,
  carbons,
  formula,
  count,
  onGroupChange,
  onCarbonsChange,
}: ControlBarProps) {
  return (
    <Card
      className="sticky top-0 z-10 shadow-md"
      classNames={{ body: 'flex flex-col gap-x-4 gap-y-1.5 px-4 py-3 md:flex-row md:items-center' }}
    >
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <GroupPicker value={groupId} onChange={onGroupChange} />
        <NumberStepper
          label="Carbon atoms"
          value={carbons}
          min={1}
          max={MAX_COUNT_CARBONS}
          onChange={onCarbonsChange}
        />
      </div>

      {/* Same numbers as the results below, for when those are scrolled out of view */}
      <div className="flex items-baseline gap-3 text-sm md:text-base">
        <span className="text-teal-700 dark:text-teal-400">
          <MolecularFormula parts={formula} />
        </span>
        <span className="whitespace-nowrap tabular-nums">
          <strong>{formatCount(count)}</strong> isomer{count === 1n ? '' : 's'}
        </span>
      </div>
    </Card>
  )
}
