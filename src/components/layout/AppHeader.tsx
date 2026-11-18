import { Typography } from 'antd'
import { FlaskConical } from 'lucide-react'

export function AppHeader() {
  return (
    <header className="mb-4 flex items-start gap-4">
      <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-teal-700 text-white dark:bg-teal-400/15 dark:text-teal-300">
        <FlaskConical className="size-6" aria-hidden />
      </div>
      <div>
        <Typography.Title level={1} className="mb-1 text-3xl tracking-tight">
          Isomer Calculator
        </Typography.Title>
        <Typography.Paragraph type="secondary" className="mb-0">
          Count the structural isomers of a compound class for any number of carbon atoms, and
          list and download every isomer.
        </Typography.Paragraph>
      </div>
    </header>
  )
}
