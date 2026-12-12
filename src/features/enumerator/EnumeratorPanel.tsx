import { Alert, App, Button, Card, Form, Tooltip, Typography } from 'antd'
import { Download, Info, Network, Tag } from 'lucide-react'
import { useState } from 'react'
import { SearchBox } from '../../components/common/SearchBox.tsx'
import { useIsomerList } from '../../hooks/useIsomerList.ts'
import { useScrollBackOnChange } from '../../hooks/useScrollBackOnChange.ts'
import {
  graphListFileName,
  isomerListFileName,
  nameListFileName,
  toGraphListFile,
  toIsomerListFile,
  toNameListFile,
} from '../../logic/exportText.ts'
import { maxListCarbons, type FunctionalGroup } from '../../logic/functionalGroups.ts'
import { downloadText } from '../../utils/downloadText.ts'
import { formatCount } from '../../utils/formatCount.ts'
import { IsomerList } from './IsomerList.tsx'
import { ListSummary } from './ListSummary.tsx'
import { NamingProgress } from './NamingProgress.tsx'

interface EnumeratorPanelProps {
  group: FunctionalGroup
  carbons: number
  count: bigint
  /** For a combined class, the count of each class it adds up */
  breakdown: readonly { group: FunctionalGroup; count: bigint }[]
}

export function EnumeratorPanel({ group, carbons, count, breakdown }: EnumeratorPanelProps) {
  const { message } = App.useApp()
  const [query, setQuery] = useState('')
  const [naming, setNaming] = useState(false)

  const { available, formulas, all, visible, expectedCount } = useIsomerList(group, carbons, query)
  const listRef = useScrollBackOnChange<HTMLDivElement>(`${group.id}|${carbons}`)
  const fileName = isomerListFileName(group, carbons)
  const nameFileName = nameListFileName(group, carbons)
  const graphFileName = graphListFileName(group, carbons)

  // Below the group's minimum the header already explains why there is nothing
  if (carbons < group.minCarbons) return null

  const handleDownload = () => {
    downloadText(fileName, toIsomerListFile(formulas))
    message.success(`Saved ${formatCount(formulas.length)} formulas to ${fileName}`)
  }

  // Naming every isomer takes a few seconds for the longest lists, so it runs on click only
  const handleNameDownload = () => {
    const key = 'name-download'
    setNaming(true)
    message.loading({ key, content: `Naming ${formatCount(formulas.length)} isomers…`, duration: 0 })
    // Give the page a moment to show the message before the naming blocks it
    setTimeout(() => {
      try {
        downloadText(nameFileName, toNameListFile(group, formulas))
        message.success({ key, content: `Saved ${formatCount(formulas.length)} names to ${nameFileName}` })
      } catch (error) {
        console.error(error)
        message.error({ key, content: 'Could not name every isomer, so nothing was saved.' })
      } finally {
        setNaming(false)
      }
    }, 50)
  }

  // Built on click only: the file can be a few MB for the longest lists
  const handleGraphDownload = () => {
    downloadText(graphFileName, toGraphListFile(group, formulas))
    message.success(`Saved ${formatCount(formulas.length)} graphs to ${graphFileName}`)
  }

  return (
    <Card classNames={{ body: 'flex flex-col gap-4' }}>
      {available && (
        <div className="flex flex-wrap items-center gap-2">
          <Form layout="vertical" component={false}>
            <SearchBox
              label="Filter by formula or name"
              hideLabel
              value={query}
              placeholder="Formula or name, e.g. C(CH3)3"
              onChange={setQuery}
            />
          </Form>
          <Tooltip title={`${fileName}: every isomer, also those hidden by the filter, one formula per line`}>
            <Button icon={<Download className="size-4" />} onClick={handleDownload}>
              Formulas
            </Button>
          </Tooltip>
          <Tooltip title={`${nameFileName}: the IUPAC name of each line of ${fileName}`}>
            <Button icon={<Tag className="size-4" />} loading={naming} onClick={handleNameDownload}>
              Names
            </Button>
          </Tooltip>
          <Tooltip
            title={`${graphFileName}: the skeleton graph of each line of ${fileName}, as an adjacency list`}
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

      {/* The scroll margin leaves room for the sticky ControlBar */}
      <div ref={listRef} className="flex scroll-mt-24 flex-col gap-4 md:scroll-mt-18">
        {available ? (
          visible ? (
            <>
              <ListSummary total={all.length} shown={visible.length} expected={expectedCount} />

              {/* A new key resets the list to page 1 when the input changes */}
              <IsomerList key={`${group.id}|${carbons}|${query}`} group={group} formulas={formulas} isomers={visible} />
            </>
          ) : (
            <NamingProgress />
          )
        ) : (
          <Alert
            type="info"
            showIcon
            icon={<Info className="size-4" />}
            title={`The full list of isomers is available up to ${maxListCarbons(group)} carbon atoms.`}
          />
        )}
      </div>
    </Card>
  )
}
