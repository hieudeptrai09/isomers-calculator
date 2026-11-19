import { Tag, Typography } from 'antd'
import { CircleX } from 'lucide-react'
import { formatCount } from '../../utils/formatCount.ts'

interface ListSummaryProps {
  total: number
  shown: number
  /** Count predicted by the calculator, used as a cross-check */
  expected: bigint
}

/**
 * The result card already shows the count, so this only says how many match the filter,
 * and warns if the list disagrees with the calculator.
 */
export function ListSummary({ total, shown, expected }: ListSummaryProps) {
  const filtered = shown !== total
  const matches = BigInt(total) === expected

  if (!filtered && matches) return null

  return (
    <div className="flex flex-wrap items-center gap-3">
      {filtered && (
        <Typography.Text strong>
          {formatCount(shown)} of {formatCount(total)} isomers match
        </Typography.Text>
      )}
      {!matches && (
        <Tag
          color="error"
          icon={<CircleX className="size-3.5" />}
          className="m-0 inline-flex items-center gap-1 rounded-full px-2.5"
        >
          List has {formatCount(total)}, calculator expects {formatCount(expected)}
        </Tag>
      )}
    </div>
  )
}
