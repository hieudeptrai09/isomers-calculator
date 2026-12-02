/** docs/amine.md: vertex 0 = N (NH₂, NH or N), the carbons follow. */
import type { Adjacency } from '../../moleculeGraph.ts'
import { alkylNamer } from '../alkyl.ts'
import { chainCandidate, keepBest, longestChain, seniorityCriteria, type ChainCandidate } from '../chain.ts'
import { withVowelSuffix } from '../numerals.ts'
import { formatPrefixes, type Prefix } from '../prefixes.ts'
import { carbonTree, component, endToEndChains } from '../tree.ts'

const N = 0

export function nameAmine(adjacency: Adjacency): string {
  const tree = carbonTree(adjacency, [N]) // N is in no carbon chain
  const roots = adjacency[N] // the carbons bonded to N: 1, 2 or 3 of them
  const nameBranch = alkylNamer({ tree })

  // The chain holds exactly one of the roots: the carbon that carries "-amine"
  const suffixLocant = (c: ChainCandidate) => c.chain.findIndex((v) => roots.includes(v)) + 1

  const assemble = (c: ChainCandidate) => {
    const length = c.chain.length
    // Methane and ethane parents leave out the locant (Step 6.2)
    const locant = length <= 2 ? null : suffixLocant(c)
    return `${formatPrefixes(c.prefixes())}${withVowelSuffix(length, locant, 'amine')}`
  }

  // Candidate chains lie in one group on N and contain its root; the other groups are N-prefixes (Step 1.1)
  const candidates = roots.flatMap((root) => {
    const extra: Prefix[] = roots
      .filter((other) => other !== root)
      .map((other) => ({ ...nameBranch(N, other), locant: 'N' }))
    return endToEndChains(tree, component(tree, root, N))
      .filter((chain) => chain.includes(root))
      .map((chain) => chainCandidate(chain, { tree, nameBranch, extra }))
  })

  const best = keepBest(candidates, [
    longestChain, // Step 1.2
    suffixLocant, // Steps 1.3 and 2.1
    ...seniorityCriteria(assemble), // Steps 1.4–1.7 and 2.2–2.3
  ])
  return assemble(best)
}
