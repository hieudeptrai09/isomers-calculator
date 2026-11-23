/** docs/ether.md: vertex 0 = O, the carbons follow. */
import type { Adjacency } from '../../moleculeGraph.ts'
import { alkylNamer, type AlkylName } from '../alkyl.ts'
import { chainCandidate, keepBest, longestChain, seniorityCriteria, type ChainCandidate } from '../chain.ts'
import { alkaneName, alkaneStem } from '../numerals.ts'
import { enclose, formatPrefixes, type Substituent } from '../prefixes.ts'
import { carbonTree, component, endToEndChains } from '../tree.ts'

const O = 0

/** R–O– as a prefix (Step 3 B) */
function alkoxy(r: AlkylName): Substituent {
  if (r.tertButyl) return { name: 'tert-butoxy', simple: true }
  // Contracted forms of methyl … butyl, also when substituted: 2-methylpropoxy [P-63.2.2.2, p.541]
  if (r.attachLocant === 1 && r.chainLength <= 4) {
    return { name: `${r.prefixText}${alkaneStem(r.chainLength)}oxy`, simple: r.simple }
  }
  // Otherwise "R + oxy", a compound prefix: pentyloxy, (propan-2-yl)oxy [P-63.2.2.1.1, p.540]
  const inner = r.simple && !/\d/.test(r.name) ? r.name : enclose(r.name)
  return { name: `${inner}oxy`, simple: false }
}

export function nameEther(adjacency: Adjacency): string {
  const tree = carbonTree(adjacency, [O]) // no chain may cross the O
  const [left, right] = adjacency[O]

  const plainAlkyl = alkylNamer({ tree })
  const alkoxyOn = new Map<number, readonly Substituent[]>([
    [left, [alkoxy(plainAlkyl(O, right))]],
    [right, [alkoxy(plainAlkyl(O, left))]],
  ])
  // The carbon bonded to O carries the other side as an alkoxy prefix, on the chain or on a branch
  const atomPrefixes = (atom: number) => alkoxyOn.get(atom) ?? []
  const nameBranch = alkylNamer({ tree, atomPrefixes })

  // Only methoxymethane, methoxyethane, ethoxyethane leave out the locant (Step 6.3)
  const assemble = (c: ChainCandidate) =>
    `${formatPrefixes(c.prefixes(), c.chain.length <= 2)}${alkaneName(c.chain.length)}`

  // Chains on either side of the O (Step 1.1)
  const chains = [left, right].flatMap((root) => endToEndChains(tree, component(tree, root, O)))
  const candidates = chains.map((chain) => chainCandidate(chain, { tree, nameBranch, atomPrefixes }))
  const best = keepBest(candidates, [
    longestChain, // Step 1.1
    ...seniorityCriteria(assemble), // Steps 1.4–1.7 and 2.1–2.2
  ])
  return assemble(best)
}
