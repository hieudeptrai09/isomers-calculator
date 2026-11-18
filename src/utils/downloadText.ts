/** Saves `content` as a plain-text file in the browser. */
export function downloadText(fileName: string, content: string): void {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = fileName
  link.click()
  // Let the browser start the download before releasing the URL
  setTimeout(() => URL.revokeObjectURL(url), 0)
}
