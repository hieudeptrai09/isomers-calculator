/**
 * docs/aldehyde-carboxylic acid-acyl halide-nitrile.md: vertex 0 = the group's carbon C*
 * (CHO, COOH, COCl, CN), the other carbons follow. C* is atom 1 of the chain.
 *
 * acylChain is also the acid part of esters and amides.
 */
import type { Adjacency } from '../../moleculeGraph.ts'
import { alkylNamer } from '../alkyl.ts'
import { chainCandidate, keepBest, longestChain, seniorityCriteria, type ChainCandidate } from '../chain.ts'
import { alkaneName, alkaneStem } from '../numerals.ts'
import { formatPrefixes, type Prefix } from '../prefixes.ts'
import { carbonTree, component, endToEndChains, type Tree } from '../tree.ts'

const C_STAR = 0

/**
 * The chain that starts at `cStar` (Steps 1–2): longest, then P-45. `extra` are prefixes
 * off the chain that take part in the comparison, e.g. the N-substituents of an amide.
 */
export function acylChain(
  tree: Tree,
  cStar: number,
  name: (c: ChainCandidate) => string,
  extra: readonly Prefix[] = [],
): ChainCandidate {
  const nameBranch = alkylNamer({ tree })
  const candidates = endToEndChains(tree, component(tree, cStar, -1))
    .filter((chain) => chain[0] === cStar) // C* = 1, so there is no choice of direction
    .map((chain) => chainCandidate(chain, { tree, nameBranch, extra }))
  return keepBest(candidates, [longestChain, ...seniorityCriteria(name)])
}

/** No locant for C*: it is always 1 (Step 6.2). */
function nameWithEnding(adjacency: Adjacency, ending: (carbons: number) => string): string {
  const tree = carbonTree(adjacency)
  const assemble = (c: ChainCandidate) => `${formatPrefixes(c.prefixes())}${ending(c.chain.length)}`
  return assemble(acylChain(tree, C_STAR, assemble))
}

/** butanal; methanal and ethanal instead of formaldehyde and acetaldehyde (Step 0) */
export const nameAldehyde = (adjacency: Adjacency) => nameWithEnding(adjacency, (n) => `${alkaneStem(n)}anal`)

/** butanoic acid; methanoic and ethanoic acid instead of formic and acetic acid (Step 0) */
export const nameCarboxylicAcid = (adjacency: Adjacency) =>
  nameWithEnding(adjacency, (n) => `${alkaneStem(n)}anoic acid`)

/** butanoyl chloride; methanoyl and ethanoyl instead of formyl and acetyl (Step 0) */
export const nameAcylHalide = (adjacency: Adjacency, halide = 'chloride') =>
  nameWithEnding(adjacency, (n) => `${alkaneStem(n)}anoyl ${halide}`)

/** butanenitrile: no elision before "nitrile"; methanenitrile, ethanenitrile (Step 0) */
export const nameNitrile = (adjacency: Adjacency) => nameWithEnding(adjacency, (n) => `${alkaneName(n)}nitrile`)
