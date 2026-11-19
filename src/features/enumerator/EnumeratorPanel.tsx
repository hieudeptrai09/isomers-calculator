import { Alert, App, Button, Card, Form, Tooltip } from 'antd'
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
}

/** Lists every isomer of the chosen group and carbon number, with a filter and a download. */
export function EnumeratorPanel({ group, carbons }: EnumeratorPanelProps) {
  const { message } = App.useApp()
  const [query, setQuery] = useState('')

  const { available, formulas, all, visible, expectedCount } = useIsomerList(group, carbons, query)
  const fileName = isomerListFileName(group, carbons)
  const graphFileName = graphListFileName(group, carbons)

  // Below the group's minimum the result card already explains why there is nothing
  if (carbons < group.minCarbons) return null

  if (!available) {
    return (
      <Alert
        type="info"
        showIcon
        icon={<Info className="size-4" />}
        title={`The full list of isomers is available up to ${MAX_LIST_CARBONS} carbon atoms.`}
      />
    )
  }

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
    <section className="flex flex-col gap-5" aria-label="All isomers">
      <Card>
        <Form layout="vertical" component={false}>
          <div className="flex flex-wrap items-end gap-4">
            <SearchBox
              label="Filter formulas"
              value={query}
              placeholder="e.g. C(CH3)3"
              onChange={setQuery}
            />
            <Tooltip title="Every isomer, one formula per line (the filter is ignored)">
              <Button type="primary" icon={<Download className="size-4" />} onClick={handleDownload}>
                Download {fileName}
              </Button>
            </Tooltip>
            <Tooltip title="JSON: skeleton graph of every isomer as an adjacency list, hydrogen atoms left out (the filter is ignored)">
              <Button icon={<Network className="size-4" />} onClick={handleGraphDownload}>
                Download {graphFileName}
              </Button>
            </Tooltip>
          </div>
        </Form>
      </Card>

      <ListSummary total={all.length} shown={visible.length} expected={expectedCount} />

      {/* A new key resets the table to page 1 when the input changes */}
      <IsomerList key={`${group.id}|${carbons}|${query}`} isomers={visible} />
    </section>
  )
}
