/** docs/haloalkane.md: vertex 0 = the halogen, the carbons follow. */
import type { Adjacency } from '../../moleculeGraph.ts'
import { alkylNamer } from '../alkyl.ts'
import { chainCandidate, keepBest, longestChain, seniorityCriteria, type ChainCandidate } from '../chain.ts'
import { alkaneName } from '../numerals.ts'
import { formatPrefixes, type Substituent } from '../prefixes.ts'
import { carbonTree, endToEndChains } from '../tree.ts'

const HALOGEN = 0

export type HaloPrefix = 'fluoro' | 'chloro' | 'bromo' | 'iodo'

export function nameHaloalkane(adjacency: Adjacency, halogen: HaloPrefix = 'chloro'): string {
  const tree = carbonTree(adjacency, [HALOGEN])
  const haloCarbon = adjacency[HALOGEN][0]

  // The halogen is one more prefix, on the chain or on a branch (2-bromoethyl)
  const halo: readonly Substituent[] = [{ name: halogen, simple: true }]
  const atomPrefixes = (atom: number) => (atom === haloCarbon ? halo : [])
  const nameBranch = alkylNamer({ tree, atomPrefixes })

  // Only halomethane and haloethane leave out the locant (Step 6.3)
  const assemble = (c: ChainCandidate) =>
    `${formatPrefixes(c.prefixes(), c.chain.length <= 2)}${alkaneName(c.chain.length)}`

  // The chain need not hold the C–X carbon (Step 1.1)
  const candidates = endToEndChains(tree, tree.vertices).map((chain) =>
    chainCandidate(chain, { tree, nameBranch, atomPrefixes }),
  )
  const best = keepBest(candidates, [
    longestChain, // Step 1.1
    ...seniorityCriteria(assemble), // Steps 1.3–1.6 and 2.1–2.2
  ])
  return assemble(best)
}
