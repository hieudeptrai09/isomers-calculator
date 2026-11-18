import { Layout, Tabs, type TabsProps } from 'antd'
import { Calculator, ListOrdered } from 'lucide-react'
import { AppHeader } from './components/layout/AppHeader.tsx'
import { CalculatorPanel } from './features/calculator/CalculatorPanel.tsx'
import { EnumeratorPanel } from './features/enumerator/EnumeratorPanel.tsx'

// antd keeps a tab's panel mounted once it has been opened, so each keeps its inputs
const TABS: TabsProps['items'] = [
  {
    key: 'calculator',
    label: 'Count isomers',
    icon: <Calculator className="size-4" />,
    children: <CalculatorPanel />,
  },
  {
    key: 'enumerator',
    label: 'List alcohols',
    icon: <ListOrdered className="size-4" />,
    children: <EnumeratorPanel />,
  },
]

function App() {
  return (
    <Layout className="min-h-screen">
      <Layout.Content className="mx-auto w-full max-w-5xl px-4 pt-8 pb-16">
        <AppHeader />
        <main>
          <Tabs defaultActiveKey="calculator" items={TABS} size="large" />
        </main>
      </Layout.Content>
    </Layout>
  )
}

export default App
