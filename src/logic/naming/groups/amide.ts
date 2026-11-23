/** docs/amide.md: vertex 0 = C=O (bonded to R), vertex 1 = N (bonded to R′ and R″), the carbons follow. */
import type { Adjacency } from '../../moleculeGraph.ts'
import { alkylNamer } from '../alkyl.ts'
import type { ChainCandidate } from '../chain.ts'
import { alkaneStem } from '../numerals.ts'
import { formatPrefixes, type Prefix } from '../prefixes.ts'
import { carbonTree } from '../tree.ts'
import { acylChain } from './acyl.ts'

const C_STAR = 0
const N = 1

export function nameAmide(adjacency: Adjacency): string {
  const tree = carbonTree(adjacency, [N]) // the parent is always the acyl side

  // R′ and R″ (when not H) are prefixes with locant N (Step 3)
  const nameAlkyl = alkylNamer({ tree })
  const nPrefixes: Prefix[] = adjacency[N]
    .filter((v) => v !== C_STAR)
    .map((root) => ({ ...nameAlkyl(N, root), locant: 'N' }))

  // N- and C-prefixes are ordered together: N,2-dimethylpropanamide (Steps 4–5);
  // methanamide and ethanamide instead of formamide and acetamide (Step 0)
  const assemble = (c: ChainCandidate) => `${formatPrefixes(c.prefixes())}${alkaneStem(c.chain.length)}anamide`
  return assemble(acylChain(tree, C_STAR, assemble, nPrefixes))
}
