/** 3057n -> "3,057" */
export function formatCount(value: bigint | number): string {
  return value.toLocaleString('en-US')
}
