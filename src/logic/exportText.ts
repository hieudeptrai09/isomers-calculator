import type { FunctionalGroup } from './functionalGroups.ts'
import { formulaToGraph, type Element } from './moleculeGraph.ts'

/** One formula per line, CRLF endings. */
export function toIsomerListFile(formulas: readonly string[]): string {
  return formulas.map((formula) => `${formula}\r\n`).join('')
}

export function isomerListFileName(group: FunctionalGroup, carbons: number): string {
  return `${group.id}-${carbons}.txt`
}

export interface AtomJson {
  /** 0-based; equals the atom's index in `atoms` */
  id: number
  element: Element
  /** Increasing; a neighbour bonded with order k is listed k times */
  neighbors: number[]
}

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

/** One isomer per line, to stay compact for lists of tens of thousands of isomers. */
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

export function graphListFileName(group: FunctionalGroup, carbons: number): string {
  return `${group.id}-${carbons}-graphs.json`
}
