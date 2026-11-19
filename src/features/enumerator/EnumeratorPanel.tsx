import { Alert, App, Button, Card, Form, Tooltip, Typography } from 'antd'
import { Download, Info, Network } from 'lucide-react'
import { useState } from 'react'
import { SearchBox } from '../../components/common/SearchBox.tsx'
import { useIsomerList } from '../../hooks/useIsomerList.ts'
import {
  graphListFileName,
  isomerListFileName,
  toGraphListJson,
  toIsomerListFile,
} from '../../logic/exportText.ts'
import { MAX_LIST_CARBONS, type FunctionalGroup } from '../../logic/functionalGroups.ts'
import { downloadText } from '../../utils/downloadText.ts'
import { formatCount } from '../../utils/formatCount.ts'
import { IsomerList } from './IsomerList.tsx'
import { ListSummary } from './ListSummary.tsx'

interface EnumeratorPanelProps {
  group: FunctionalGroup
  carbons: number
  count: bigint
  /** For a combined class, the count of each class it adds up */
  breakdown: readonly { group: FunctionalGroup; count: bigint }[]
}

/** The isomer count, and the list of every isomer with a filter and downloads. */
export function EnumeratorPanel({ group, carbons, count, breakdown }: EnumeratorPanelProps) {
  const { message } = App.useApp()
  const [query, setQuery] = useState('')

  const { available, formulas, all, visible, expectedCount } = useIsomerList(group, carbons, query)
  const fileName = isomerListFileName(group, carbons)
  const graphFileName = graphListFileName(group, carbons)

  // Below the group's minimum the header already explains why there is nothing
  if (carbons < group.minCarbons) return null

  const handleDownload = () => {
    downloadText(fileName, toIsomerListFile(formulas))
    message.success(`Saved ${formatCount(formulas.length)} formulas to ${fileName}`)
  }

  // Built on click only: the file can be a few MB for 13 carbons
  const handleGraphDownload = () => {
    downloadText(graphFileName, toGraphListJson(group, carbons, formulas), 'application/json')
    message.success(`Saved ${formatCount(formulas.length)} graphs to ${graphFileName}`)
  }

  return (
    <Card classNames={{ body: 'flex flex-col gap-4' }}>
      {available && (
        <div className="flex flex-wrap items-center gap-2">
          <Form layout="vertical" component={false}>
            <SearchBox
              label="Filter formulas"
              hideLabel
              value={query}
              placeholder="Filter, e.g. C(CH3)3"
              onChange={setQuery}
            />
          </Form>
          <Tooltip title={`${fileName}: every isomer, one formula per line (the filter is ignored)`}>
            <Button icon={<Download className="size-4" />} onClick={handleDownload}>
              Formulas
            </Button>
          </Tooltip>
          <Tooltip
            title={`${graphFileName}: skeleton graph of every isomer as an adjacency list, hydrogen atoms left out (the filter is ignored)`}
          >
            <Button icon={<Network className="size-4" />} onClick={handleGraphDownload}>
              Graphs
            </Button>
          </Tooltip>
        </div>
      )}

      <h2 aria-live="polite" className="m-0 font-normal">
        <span className="text-3xl font-bold tabular-nums wrap-anywhere">{formatCount(count)}</span>{' '}
        <span className="text-base opacity-60">structural isomer{count === 1n ? '' : 's'}</span>
      </h2>

      {breakdown.length > 0 && (
        <Typography.Text type="secondary" className="text-sm">
          {breakdown.map((part, i) => (
            <span key={part.group.id}>
              {i > 0 && (
                <span aria-hidden className="mx-2">
                  ·
                </span>
              )}
              {part.group.name}{' '}
              <strong className="tabular-nums">{formatCount(part.count)}</strong>
            </span>
          ))}
        </Typography.Text>
      )}

      {available ? (
        <>
          <ListSummary total={all.length} shown={visible.length} expected={expectedCount} />

          {/* A new key resets the list to page 1 when the input changes */}
          <IsomerList key={`${group.id}|${carbons}|${query}`} isomers={visible} />
        </>
      ) : (
        <Alert
          type="info"
          showIcon
          icon={<Info className="size-4" />}
          title={`The full list of isomers is available up to ${MAX_LIST_CARBONS} carbon atoms.`}
        />
      )}
    </Card>
  )
}
