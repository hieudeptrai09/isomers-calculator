import type { FunctionalGroup } from './functionalGroups.ts'
import { formulaToGraph } from './moleculeGraph.ts'
import { nameIsomers } from './isomerNames.ts'

/** One entry per line, CRLF endings. */
function toLines(entries: readonly string[]): string {
  return entries.map((entry) => `${entry}\r\n`).join('')
}

/** One formula per line. */
export function toIsomerListFile(formulas: readonly string[]): string {
  return toLines(formulas)
}

export function isomerListFileName(group: FunctionalGroup, carbons: number): string {
  return `${group.id}-${carbons}.txt`
}

/**
 * One name per line, in the same order as the formula list. Names every isomer not
 * named yet, so it can take a few seconds. Throws if any isomer could not be named.
 */
export function toNameListFile(group: FunctionalGroup, formulas: readonly string[]): string {
  const names = nameIsomers(group.id, formulas)!
  const failed = names.indexOf('')
  if (failed >= 0) throw new Error(`No name for isomer ${failed + 1}: ${formulas[failed]}`)
  return toLines(names)
}

export function nameListFileName(group: FunctionalGroup, carbons: number): string {
  return `${group.id}-${carbons}-names.txt`
}

/**
 * What the data itself does not say: which vertex is which atom. How the file relates
 * to the formula list is said by the download button instead. E.g.
 *   // Alcohols: R–OH, hydrogen atoms left out
 *   // vertex 0 = OH
 *   // vertex 1, 2, … = the carbons of the alkyl groups
 */
function graphHeader(group: FunctionalGroup): string[] {
  const firstCarbon = group.graphVertices.length
  const carbons = firstCarbon > 0 ? 'the carbons of the alkyl groups' : 'the carbons'
  return [
    `// ${group.name}: ${group.pattern}, hydrogen atoms left out`,
    ...group.graphVertices.map((vertex, id) => `// vertex ${id} = ${vertex}`),
    `// vertex ${firstCarbon}, ${firstCarbon + 1}, … = ${carbons}`,
    ...(group.graphNote ? [`// ${group.graphNote}`] : []),
  ]
}

/** The header, then one adjacency list per line, e.g. [[1],[0,2],[1,3],[2]]. */
export function toGraphListFile(group: FunctionalGroup, formulas: readonly string[]): string {
  return toLines([...graphHeader(group), ...formulas.map((formula) => JSON.stringify(formulaToGraph(formula)))])
}

export function graphListFileName(group: FunctionalGroup, carbons: number): string {
  return `${group.id}-${carbons}-graphs.txt`
}
