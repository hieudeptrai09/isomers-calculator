import { Alert, Typography } from 'antd'
import { TriangleAlert } from 'lucide-react'
import { MolecularFormula } from '../../components/common/MolecularFormula.tsx'
import type { FunctionalGroup } from '../../logic/functionalGroups.ts'
import type { FormulaPart } from '../../logic/molecularFormula.ts'

interface ResultHeaderProps {
  group: FunctionalGroup
  carbons: number
  generalFormula: readonly FormulaPart[]
  formula: readonly FormulaPart[]
}

/** What the chosen compound is: name, molecular formula, structure and general formula. */
export function ResultHeader({ group, carbons, generalFormula, formula }: ResultHeaderProps) {
  const tooFewCarbons = carbons < group.minCarbons

  return (
    <header aria-live="polite" className="flex flex-col gap-1.5 px-1">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h2 className="m-0 text-xl font-semibold">
            {group.name} with {carbons} carbon{carbons === 1 ? '' : 's'}
          </h2>
          <span className="text-lg text-teal-700 dark:text-teal-400">
            <MolecularFormula parts={formula} />
          </span>
        </div>

        <Typography.Text type="secondary" className="text-sm">
          {group.pattern}
          <span aria-hidden className="mx-2">
            ·
          </span>
          General formula <MolecularFormula parts={generalFormula} />
        </Typography.Text>
      </div>

      {group.note && (
        <Typography.Text type="secondary" className="text-sm">
          {group.note}
        </Typography.Text>
      )}

      {tooFewCarbons && (
        <Alert
          type="warning"
          showIcon
          icon={<TriangleAlert className="size-4" />}
          title={`${group.name} need at least ${group.minCarbons} carbon atoms.`}
          className="mt-2"
        />
      )}
    </header>
  )
}
