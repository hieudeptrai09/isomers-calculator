import type { FunctionalGroup } from './functionalGroups.ts'
import { formulaToGraph, type Adjacency } from './moleculeGraph.ts'

/** One formula per line, CRLF endings. */
export function toIsomerListFile(formulas: readonly string[]): string {
  return formulas.map((formula) => `${formula}\r\n`).join('')
}

export function isomerListFileName(group: FunctionalGroup, carbons: number): string {
  return `${group.id}-${carbons}.txt`
}

export interface GraphListJson {
  /** Name and pattern of the class, e.g. "Alcohols: R–OH" */
  group: string
  carbons: number
  count: number
  format: string
  /** One adjacency list per isomer, in the same order as the formula list (see formatNote) */
  isomers: Adjacency[]
}

/**
 * How to read the file, without needing anything else, e.g.
 * "… Vertices: 0 = OH; 1, 2, … = the carbons of the alkyl groups."
 */
function formatNote(group: FunctionalGroup): string {
  const vertices = group.graphVertices.map((vertex, id) => `${id} = ${vertex}`)
  const firstCarbon = group.graphVertices.length
  const carbons = firstCarbon > 0 ? 'the carbons of the alkyl groups' : 'the carbons'
  vertices.push(`${firstCarbon}, ${firstCarbon + 1}, … = ${carbons}`)
  const note =
    'Each entry of isomers is the skeleton graph of one isomer (hydrogen atoms left out), ' +
    'written as an adjacency list: entry[i] lists the neighbors of vertex i. ' +
    `Vertices: ${vertices.join('; ')}.`
  return group.graphNote ? `${note} ${group.graphNote}` : note
}

/** One isomer per line, to stay compact for lists of tens of thousands of isomers. */
export function toGraphListJson(
  group: FunctionalGroup,
  carbons: number,
  formulas: readonly string[],
): string {
  const info: Omit<GraphListJson, 'isomers'> = {
    group: `${group.name}: ${group.pattern}`,
    carbons,
    count: formulas.length,
    format: formatNote(group),
  }
  const head = Object.entries(info).map(
    ([key, value]) => `  ${JSON.stringify(key)}: ${JSON.stringify(value)},`,
  )
  const isomers = formulas.map((formula) => `    ${JSON.stringify(formulaToGraph(formula))}`)
  return ['{', ...head, '  "isomers": [', ...(isomers.length ? [isomers.join(',\n')] : []), '  ]', '}', ''].join('\n')
}

export function graphListFileName(group: FunctionalGroup, carbons: number): string {
  return `${group.id}-${carbons}-graphs.json`
}
