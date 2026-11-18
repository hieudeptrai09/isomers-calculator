import { Empty, Table, type TableColumnsType } from 'antd'
import { Formula } from '../../components/common/Formula.tsx'
import type { AlcoholIsomer } from '../../hooks/useAlcoholIsomers.ts'
import { formatCount } from '../../utils/formatCount.ts'

const PAGE_SIZE = 100

const COLUMNS: TableColumnsType<AlcoholIsomer> = [
  {
    key: 'number',
    title: '#',
    dataIndex: 'number',
    width: 88,
    align: 'right',
    className: 'tabular-nums opacity-60',
  },
  {
    key: 'formula',
    title: 'Formula (R–OH)',
    dataIndex: 'formula',
    render: (formula: string) => <Formula value={formula} />,
  },
]

interface IsomerListProps {
  isomers: readonly AlcoholIsomer[]
}

/** Paged, numbered table of formulas. Give it a new `key` to go back to page 1. */
export function IsomerList({ isomers }: IsomerListProps) {
  return (
    <Table<AlcoholIsomer>
      size="small"
      bordered
      sticky
      rowKey="number"
      columns={COLUMNS}
      dataSource={isomers}
      locale={{
        emptyText: (
          <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="No formula matches the search." />
        ),
      }}
      pagination={{
        pageSize: PAGE_SIZE,
        showSizeChanger: false,
        showQuickJumper: isomers.length > PAGE_SIZE * 5,
        hideOnSinglePage: true,
        placement: ['bottomCenter'],
        showTotal: (total, [from, to]) =>
          `${formatCount(from)}–${formatCount(to)} of ${formatCount(total)}`,
      }}
    />
  )
}
