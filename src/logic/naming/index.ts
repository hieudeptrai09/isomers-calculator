/**
 * Names of isomers, read from their skeleton graph (see moleculeGraph.ts), by the
 * rules in docs/. Each functional group has its own naming function in groups/, so
 * the rules of one group can change without touching the others; the shared steps
 * (chain choice, substituent names, prefixes, numerals) are in this folder.
 */
import { formulaToGraph, type Adjacency } from '../moleculeGraph.ts'
import { nameAcylHalide, nameAldehyde, nameCarboxylicAcid, nameNitrile } from './groups/acyl.ts'
import { nameAlcohol } from './groups/alcohol.ts'
import { nameAlkane } from './groups/alkane.ts'
import { nameAlkeneOrAlkyne } from './groups/alkeneAlkyne.ts'
import { nameAmide } from './groups/amide.ts'
import { nameAmine } from './groups/amine.ts'
import { nameEster } from './groups/ester.ts'
import { nameEther } from './groups/ether.ts'
import { nameHaloalkane } from './groups/haloalkane.ts'
import { nameKetone } from './groups/ketone.ts'

/** `groupId` is the id of a FunctionalGroup in functionalGroups.ts. */
export function nameFromGraph(groupId: string, graph: Adjacency): string {
  switch (groupId) {
    case 'alkane':
      return nameAlkane(graph)
    case 'alkene':
    case 'alkyne':
      return nameAlkeneOrAlkyne(graph)

    case 'alcohol':
      return nameAlcohol(graph)
    case 'ether':
      return nameEther(graph)
    case 'aldehyde':
      return nameAldehyde(graph)
    case 'ketone':
      return nameKetone(graph)
    case 'carboxylic-acid':
      return nameCarboxylicAcid(graph)
    case 'ester':
      return nameEster(graph)

    case 'amine':
    case 'amine-primary':
    case 'amine-secondary':
    case 'amine-tertiary':
      return nameAmine(graph)
    case 'amide':
    case 'amide-primary':
    case 'amide-secondary':
    case 'amide-tertiary':
      return nameAmide(graph)
    case 'nitrile':
      return nameNitrile(graph)

    case 'chloroalkane':
      return nameHaloalkane(graph, 'chloro')
    case 'acyl-chloride':
      return nameAcylHalide(graph, 'chloride')

    default:
      throw new Error(`No naming rules for functional group: ${groupId}`)
  }
}

/** Name of a condensed formula as written by isomerFormulas.ts, e.g. "(CH3)2CH-OH" → "propan-2-ol". */
export function nameFromFormula(groupId: string, formula: string): string {
  return nameFromGraph(groupId, formulaToGraph(formula))
}

/** Like nameFromFormula, but "" if the naming rules fail (a bug, logged), so a list still shows. */
export function tryNameFromFormula(groupId: string, formula: string): string {
  try {
    return nameFromFormula(groupId, formula)
  } catch (error) {
    console.error(error)
    return ''
  }
}
