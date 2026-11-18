import { App, Button, Card, Form, Tooltip } from 'antd'
import { Download } from 'lucide-react'
import { useState } from 'react'
import { NumberStepper } from '../../components/common/NumberStepper.tsx'
import { SearchBox } from '../../components/common/SearchBox.tsx'
import { useAlcoholIsomers } from '../../hooks/useAlcoholIsomers.ts'
import { MAX_ENUM_CARBONS } from '../../logic/alkylEnumeration.ts'
import { alcoholListFileName, toAlcoholListFile } from '../../logic/exportText.ts'
import { downloadText } from '../../utils/downloadText.ts'
import { formatCount } from '../../utils/formatCount.ts'
import { IsomerList } from './IsomerList.tsx'
import { ListSummary } from './ListSummary.tsx'

/** Lists every alcohol isomer R-OH for n carbons. */
export function EnumeratorPanel() {
  const { message } = App.useApp()
  const [carbons, setCarbons] = useState(4)
  const [query, setQuery] = useState('')

  const { groups, all, visible, expectedCount } = useAlcoholIsomers(carbons, query)
  const fileName = alcoholListFileName(carbons)

  const handleDownload = () => {
    downloadText(fileName, toAlcoholListFile(groups))
    message.success(`Saved ${formatCount(groups.length)} formulas to ${fileName}`)
  }

  return (
    <section className="flex flex-col gap-5">
      <Card>
        <Form layout="vertical" component={false}>
          <div className="flex flex-wrap items-end gap-4">
            <NumberStepper
              label="Carbon atoms (n)"
              value={carbons}
              min={1}
              max={MAX_ENUM_CARBONS}
              onChange={setCarbons}
            />
            <SearchBox
              label="Filter formulas"
              value={query}
              placeholder="e.g. C(CH3)3"
              onChange={setQuery}
            />
            <Tooltip title="Every alcohol, one formula per line (the filter is ignored)">
              <Button type="primary" icon={<Download className="size-4" />} onClick={handleDownload}>
                Download {fileName}
              </Button>
            </Tooltip>
          </div>
        </Form>
      </Card>

      <ListSummary total={all.length} shown={visible.length} expected={expectedCount} />

      {/* A new key resets the table to page 1 when the input changes */}
      <IsomerList key={`${carbons}|${query}`} isomers={visible} />
    </section>
  )
}
