import { Layout } from 'antd'
import { AppHeader } from './components/layout/AppHeader.tsx'
import { CalculatorPanel } from './features/calculator/CalculatorPanel.tsx'

function App() {
  return (
    <Layout className="min-h-screen">
      <Layout.Content className="mx-auto w-full max-w-5xl px-4 pt-8 pb-16">
        <AppHeader />
        <main>
          <CalculatorPanel />
        </main>
      </Layout.Content>
    </Layout>
  )
}

export default App
