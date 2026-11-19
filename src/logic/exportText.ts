import type { FunctionalGroup } from './functionalGroups.ts'
import { formulaToGraph, type Element } from './moleculeGraph.ts'

/** Text file content: one formula per line, CRLF endings. */
export function toIsomerListFile(formulas: readonly string[]): string {
  return formulas.map((formula) => `${formula}\r\n`).join('')
}

/** Download file name, e.g. "alcohol-4.txt". */
export function isomerListFileName(group: FunctionalGroup, carbons: number): string {
  return `${group.id}-${carbons}.txt`
}

// ---- Skeleton graphs as JSON ------------------------------------------------

/** One atom (vertex) with its adjacency list. */
export interface AtomJson {
  /** 0-based; equals the atom's index in `atoms` */
  id: number
  element: Element
  /**
   * ids of the bonded atoms, increasing. A bond of order k counts as k edges,
   * so a double-bonded neighbour is listed twice and a triple-bonded one three times.
   */
  neighbors: number[]
}

/** One isomer in the JSON file. */
export interface IsomerGraphJson {
  formula: string
  atoms: AtomJson[]
}

export interface GraphListJson {
  group: string
  name: string
  carbons: number
  count: number
  format: string
  isomers: IsomerGraphJson[]
}

const FORMAT_NOTE =
  'Skeleton graph of each isomer as an adjacency list, hydrogen atoms left out. ' +
  'Each atom has an id (from 0, equal to its index in "atoms"), its element and the ids of ' +
  'its neighbors. A double bond counts as two edges, a triple bond as three, so such a ' +
  'neighbor is listed two or three times.'

function toIsomerGraphJson(formula: string): IsomerGraphJson {
  const { atoms, adjacency } = formulaToGraph(formula)
  return {
    formula,
    atoms: atoms.map((element, id) => ({
      id,
      element,
      neighbors: adjacency[id].flatMap(({ atom, order }) => Array<number>(order).fill(atom)),
    })),
  }
}

/**
 * JSON file with the skeleton graph of every isomer as an adjacency list.
 * Valid JSON, written with one isomer per line so it stays compact
 * (the largest lists have tens of thousands of isomers).
 */
export function toGraphListJson(
  group: FunctionalGroup,
  carbons: number,
  formulas: readonly string[],
): string {
  const info: Omit<GraphListJson, 'isomers'> = {
    group: group.id,
    name: group.name,
    carbons,
    count: formulas.length,
    format: FORMAT_NOTE,
  }
  const head = Object.entries(info).map(
    ([key, value]) => `  ${JSON.stringify(key)}: ${JSON.stringify(value)},`,
  )
  const isomers = formulas.map((formula) => `    ${JSON.stringify(toIsomerGraphJson(formula))}`)
  return ['{', ...head, '  "isomers": [', ...(isomers.length ? [isomers.join(',\n')] : []), '  ]', '}', ''].join('\n')
}

/** Download file name for the graphs, e.g. "alcohol-4-graphs.json". */
export function graphListFileName(group: FunctionalGroup, carbons: number): string {
  return `${group.id}-${carbons}-graphs.json`
}
