import { Empty, Pagination } from 'antd'
import { useState } from 'react'
import { Formula } from '../../components/common/Formula.tsx'
import type { ListedIsomer } from '../../hooks/useIsomerList.ts'
import type { FunctionalGroup } from '../../logic/functionalGroups.ts'
import { isomerName } from '../../logic/isomerNames.ts'
import { formatCount } from '../../utils/formatCount.ts'

const PAGE_SIZE = 100

interface IsomerListProps {
  group: FunctionalGroup
  /** The full list the isomers' numbers point into */
  formulas: readonly string[]
  isomers: readonly ListedIsomer[]
}

/** Give it a new `key` to go back to page 1. */
export function IsomerList({ group, formulas, isomers }: IsomerListProps) {
  const [page, setPage] = useState(1)

  if (isomers.length === 0) {
    return <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="No formula or name matches the filter." />
  }

  const shown = isomers.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)
  // Room for the widest number on this page, its dot and a gap
  const markerWidth = String(shown[shown.length - 1].number).length + 2

  return (
    <div className="flex flex-col gap-4">
      <ol
        className="m-0 list-decimal divide-y divide-black/5 tabular-nums marker:text-black/45 dark:divide-white/10 dark:marker:text-white/45"
        style={{ paddingLeft: `${markerWidth}ch` }}
      >
        {shown.map((isomer) => (
          // `value` keeps each isomer's number from the full list when filtering
          <li key={isomer.number} value={isomer.number} className="py-1.5 pl-2">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
              <Formula value={isomer.formula} />
              {/* Only the isomers on the current page are named, each once, so long lists stay fast */}
              <span className="text-sm wrap-anywhere opacity-70">
                {isomerName(group.id, formulas, isomer.number - 1)}
              </span>
            </div>
          </li>
        ))}
      </ol>

      <Pagination
        align="center"
        current={page}
        pageSize={PAGE_SIZE}
        total={isomers.length}
        onChange={setPage}
        showSizeChanger={false}
        showQuickJumper={isomers.length > PAGE_SIZE * 5}
        hideOnSinglePage
        showTotal={(total, [from, to]) =>
          `${formatCount(from)}–${formatCount(to)} of ${formatCount(total)}`
        }
      />
    </div>
  )
}
