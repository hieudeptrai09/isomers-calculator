import type { FunctionalGroup } from './functionalGroups.ts'

/** Text file content: one formula per line, CRLF endings. */
export function toIsomerListFile(formulas: readonly string[]): string {
  return formulas.map((formula) => `${formula}\r\n`).join('')
}

/** Download file name, e.g. "alcohol-4.txt". */
export function isomerListFileName(group: FunctionalGroup, carbons: number): string {
  return `${group.id}-${carbons}.txt`
}
