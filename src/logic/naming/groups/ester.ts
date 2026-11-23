/** docs/ester.md: vertex 0 = C=O (bonded to R), vertex 1 = O (bonded to R′), the carbons follow. */
import type { Adjacency } from '../../moleculeGraph.ts'
import { alkylNamer } from '../alkyl.ts'
import type { ChainCandidate } from '../chain.ts'
import { alkaneStem } from '../numerals.ts'
import { formatPrefixes } from '../prefixes.ts'
import { carbonTree } from '../tree.ts'
import { acylChain } from './acyl.ts'

const C_STAR = 0
const O = 1

export function nameEster(adjacency: Adjacency): string {
  // The two parts are named apart; no chain crosses the O (Step 1.4)
  const tree = carbonTree(adjacency, [O])

  // Alcohol part R′: an organyl group, a separate word without enclosing marks (Step 3)
  const rPrime = adjacency[O].find((v) => v !== C_STAR)!
  const organyl = alkylNamer({ tree })(O, rPrime).name

  // Acid part: the acid's chain, "-oic acid" → "-oate"; methanoate, ethanoate (Step 2)
  const anion = (c: ChainCandidate) => `${formatPrefixes(c.prefixes())}${alkaneStem(c.chain.length)}anoate`
  return `${organyl} ${anion(acylChain(tree, C_STAR, anion))}`
}
