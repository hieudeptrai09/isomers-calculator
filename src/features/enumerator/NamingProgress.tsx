import { Spin, Typography } from 'antd'

/**
 * Shown while every isomer is named for the filter. It fades in after a short wait,
 * so short lists, named in a moment, do not flash it. It is as tall as the window to
 * keep the page from shrinking, which would lose the scroll position.
 */
export function NamingProgress() {
  return (
    <div
      role="status"
      className="flex min-h-screen animate-[appear_0.2s_ease-out_0.3s_both] flex-col items-center gap-3 py-10"
    >
      <Spin />
      <Typography.Text type="secondary">Naming isomers…</Typography.Text>
    </div>
  )
}
