/** docs/ketone.md: vertex 0 = the C of C=O, the other carbons follow. */
import type { Adjacency } from '../../moleculeGraph.ts'
import { alkylNamer } from '../alkyl.ts'
import { chainCandidate, keepBest, longestChain, seniorityCriteria, type ChainCandidate } from '../chain.ts'
import { withVowelSuffix } from '../numerals.ts'
import { formatPrefixes } from '../prefixes.ts'
import { carbonTree, endToEndChains } from '../tree.ts'

const CARBONYL = 0

export function nameKetone(adjacency: Adjacency): string {
  const tree = carbonTree(adjacency) // the carbonyl carbon is part of the chain
  const nameBranch = alkylNamer({ tree })

  // The locant of "-one" is always cited, even in propan-2-one (Step 6.2)
  const assemble = (c: ChainCandidate) =>
    `${formatPrefixes(c.prefixes())}${withVowelSuffix(c.chain.length, c.locant(CARBONYL), 'one')}`

  const candidates = endToEndChains(tree, tree.vertices)
    .filter((chain) => chain.includes(CARBONYL)) // Step 1.1
    .map((chain) => chainCandidate(chain, { tree, nameBranch }))
  const best = keepBest(candidates, [
    longestChain, // Step 1.2
    (c) => c.locant(CARBONYL), // Steps 1.4 and 2.1
    ...seniorityCriteria(assemble), // Steps 1.6–1.9 and 2.2–2.3
  ])
  return assemble(best)
}
