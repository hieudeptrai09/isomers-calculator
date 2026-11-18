import { Tag, Typography } from 'antd'
import { CircleCheck, CircleX } from 'lucide-react'
import { formatCount } from '../../utils/formatCount.ts'

interface ListSummaryProps {
  total: number
  shown: number
  /** Count predicted by the calculator, used as a cross-check */
  expected: bigint
}

export function ListSummary({ total, shown, expected }: ListSummaryProps) {
  const matches = BigInt(total) === expected

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Typography.Text strong>
        {shown === total
          ? `${formatCount(total)} isomers`
          : `${formatCount(shown)} of ${formatCount(total)} isomers match`}
      </Typography.Text>
      <Tag
        color={matches ? 'success' : 'error'}
        icon={matches ? <CircleCheck className="size-3.5" /> : <CircleX className="size-3.5" />}
        className="m-0 inline-flex items-center gap-1 rounded-full px-2.5"
      >
        {matches ? 'Matches the calculator' : `Calculator expects ${formatCount(expected)}`}
      </Tag>
    </div>
  )
}
