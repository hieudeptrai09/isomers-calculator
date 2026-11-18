import { toAlcohol, type AlkylGroup } from './alkylEnumeration.ts'

/** Text file content: one "R-OH" per line, CRLF endings. */
export function toAlcoholListFile(groups: readonly AlkylGroup[]): string {
  return groups.map((group) => `${toAlcohol(group)}\r\n`).join('')
}

/** Download file name: "<carbons>.txt". */
export function alcoholListFileName(carbons: number): string {
  return `${carbons}.txt`
}
