/** docs/alkane.md: graph vertices are the carbons, from 0. */
import type { Adjacency } from '../../moleculeGraph.ts'
import { alkylNamer } from '../alkyl.ts'
import { chainCandidate, keepBest, longestChain, seniorityCriteria, type ChainCandidate } from '../chain.ts'
import { alkaneName } from '../numerals.ts'
import { formatPrefixes } from '../prefixes.ts'
import { carbonTree, endToEndChains } from '../tree.ts'

export function nameAlkane(adjacency: Adjacency): string {
  const tree = carbonTree(adjacency)
  const nameBranch = alkylNamer({ tree })

  const assemble = (c: ChainCandidate) => `${formatPrefixes(c.prefixes())}${alkaneName(c.chain.length)}`

  const candidates = endToEndChains(tree, tree.vertices).map((chain) => chainCandidate(chain, { tree, nameBranch }))
  const best = keepBest(candidates, [
    longestChain, // Step 1.1
    ...seniorityCriteria(assemble), // Steps 1.4–1.7 and 2.1–2.2
  ])
  return assemble(best)
}
