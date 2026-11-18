import { Alert, Card, Descriptions, Statistic, Tag, Typography } from 'antd'
import { Info, TriangleAlert } from 'lucide-react'
import { MolecularFormula } from '../../components/common/MolecularFormula.tsx'
import type { FunctionalGroup } from '../../logic/functionalGroups.ts'
import type { FormulaPart } from '../../logic/molecularFormula.ts'
import { formatCount } from '../../utils/formatCount.ts'

interface ResultCardProps {
  group: FunctionalGroup
  carbons: number
  count: bigint
  generalFormula: readonly FormulaPart[]
  formula: readonly FormulaPart[]
  breakdown: readonly { group: FunctionalGroup; count: bigint }[]
}

export function ResultCard({ group, carbons, count, generalFormula, formula, breakdown }: ResultCardProps) {
  const tooFewCarbons = carbons < group.minCarbons

  return (
    <Card
      aria-live="polite"
      title={
        <h2 className="text-lg font-semibold whitespace-normal">
          {group.name} with {carbons} carbon{carbons === 1 ? '' : 's'}
        </h2>
      }
      extra={
        <Tag color="cyan" variant="outlined" className="m-0 px-2.5 py-0.5 text-base">
          <MolecularFormula parts={formula} />
        </Tag>
      }
      className="border-l-4 border-l-teal-700 dark:border-l-teal-500"
      classNames={{ body: 'flex flex-col gap-5' }}
    >
      <Statistic
        title="Structural isomers"
        // bigint: format it ourselves instead of letting Statistic parse a number
        value={count.toString()}
        formatter={() => formatCount(count)}
        suffix={`isomer${count === 1n ? '' : 's'}`}
        classNames={{
          value: 'text-5xl font-bold tabular-nums wrap-anywhere',
          suffix: 'text-lg font-medium opacity-60',
        }}
      />

      {tooFewCarbons && (
        <Alert
          type="warning"
          showIcon
          icon={<TriangleAlert className="size-4" />}
          title={`${group.name} need at least ${group.minCarbons} carbon atoms.`}
        />
      )}

      {breakdown.length > 0 && (
        <Descriptions
          title="Breakdown"
          size="small"
          bordered
          column={{ xs: 1, sm: 2, md: 3 }}
          items={breakdown.map((part) => ({
            key: part.group.id,
            label: part.group.name,
            children: <strong className="tabular-nums">{formatCount(part.count)}</strong>,
          }))}
        />
      )}

      <Descriptions
        size="small"
        column={{ xs: 1, sm: 2 }}
        items={[
          { key: 'pattern', label: 'Structure', children: group.pattern },
          {
            key: 'formula',
            label: 'General formula',
            children: <MolecularFormula parts={generalFormula} />,
          },
        ]}
      />

      {group.note && (
        <Typography.Paragraph type="secondary" className="mb-0 flex gap-2 text-sm">
          <Info className="mt-0.5 size-4 shrink-0" aria-hidden />
          {group.note}
        </Typography.Paragraph>
      )}
    </Card>
  )
}
