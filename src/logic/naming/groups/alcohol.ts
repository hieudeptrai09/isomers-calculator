/** docs/alcohol.md: vertex 0 = OH, the carbons follow. */
import type { Adjacency } from '../../moleculeGraph.ts'
import { alkylNamer } from '../alkyl.ts'
import { chainCandidate, keepBest, longestChain, seniorityCriteria, type ChainCandidate } from '../chain.ts'
import { withVowelSuffix } from '../numerals.ts'
import { formatPrefixes } from '../prefixes.ts'
import { carbonTree, endToEndChains } from '../tree.ts'

const OH = 0

export function nameAlcohol(adjacency: Adjacency): string {
  const tree = carbonTree(adjacency, [OH])
  const nameBranch = alkylNamer({ tree })
  const carbinol = adjacency[OH][0] // the carbon that bears the OH

  const assemble = (c: ChainCandidate) => {
    const length = c.chain.length
    // Only methanol and ethanol leave out the locant (Step 6.2)
    const locant = length <= 2 ? null : c.locant(carbinol)
    return `${formatPrefixes(c.prefixes())}${withVowelSuffix(length, locant, 'ol')}`
  }

  const candidates = endToEndChains(tree, tree.vertices)
    .filter((chain) => chain.includes(carbinol)) // Step 1.1
    .map((chain) => chainCandidate(chain, { tree, nameBranch }))
  const best = keepBest(candidates, [
    longestChain, // Step 1.2
    (c) => c.locant(carbinol), // Steps 1.4 and 2.1
    ...seniorityCriteria(assemble), // Steps 1.6–1.9 and 2.2–2.3
  ])
  return assemble(best)
}
