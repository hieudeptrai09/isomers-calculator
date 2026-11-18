import { StyleProvider } from '@ant-design/cssinjs'
import { App as AntApp, ConfigProvider, theme, type ThemeConfig } from 'antd'
import type { ReactNode } from 'react'
import { usePrefersDark } from '../../hooks/usePrefersDark.ts'

const sharedToken: ThemeConfig['token'] = {
  borderRadius: 8,
  fontFamily: "system-ui, 'Segoe UI', Roboto, sans-serif",
  fontFamilyCode: "ui-monospace, 'Cascadia Code', Consolas, monospace",
}

const lightTheme: ThemeConfig = {
  algorithm: theme.defaultAlgorithm,
  token: { ...sharedToken, colorPrimary: '#0f766e' },
}

const darkTheme: ThemeConfig = {
  algorithm: theme.darkAlgorithm,
  token: { ...sharedToken, colorPrimary: '#0d9488' },
}

/** antd theme (follows the system light / dark setting) and the antd App context. */
export function AppProviders({ children }: { children: ReactNode }) {
  const dark = usePrefersDark()

  return (
    // `layer` puts antd styles in @layer antd, ordered in index.css
    <StyleProvider layer>
      <ConfigProvider theme={dark ? darkTheme : lightTheme}>
        {/* AntApp gives text color / font to plain elements and enables App.useApp() */}
        <AntApp>{children}</AntApp>
      </ConfigProvider>
    </StyleProvider>
  )
}
