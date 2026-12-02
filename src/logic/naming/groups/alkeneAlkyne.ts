/**
 * docs/alkene-alkyne.md: graph vertices are the carbons, from 0; the two carbons of
 * the C=C (C≡C) list each other twice (three times).
 *
 * The multiple bond ends up in the chain (A: hex-2-ene), between the chain and a
 * substituent (B: methylidene) or inside a substituent (C: ethenyl, prop-1-en-2-yl).
 */
import type { Adjacency } from '../../moleculeGraph.ts'
import { alkylNamer } from '../alkyl.ts'
import {
  chainCandidate,
  keepBest,
  longestChain,
  seniorityCriteria,
  type ChainCandidate,
  type Criterion,
} from '../chain.ts'
import { alkaneName, alkaneStem } from '../numerals.ts'
import { formatPrefixes, type Substituent } from '../prefixes.ts'
import { bondOrder, carbonTree, component, endToEndChains } from '../tree.ts'

function findMultipleBond(adjacency: Adjacency): [number, number, number] {
  for (let a = 0; a < adjacency.length; a++) {
    for (const b of adjacency[a]) {
      const order = bondOrder(adjacency, a, b)
      if (a < b && order > 1) return [a, b, order]
    }
  }
  throw new Error('No double or triple bond in the graph')
}

export function nameAlkeneOrAlkyne(adjacency: Adjacency): string {
  const tree = carbonTree(adjacency)
  const [u, v, order] = findMultipleBond(adjacency)
  const ending = order === 2 ? 'ene' : 'yne'

  const hasBond = (c: ChainCandidate) => c.locant(u) > 0 && c.locant(v) > 0
  /** Lower locant of the bond when it is in the chain, else 0 for every chain */
  const bondLocant = (c: ChainCandidate) => (hasBond(c) ? Math.min(c.locant(u), c.locant(v)) : 0)
  const bondFirst: Criterion<ChainCandidate>[] = [(c) => (hasBond(c) ? 0 : 1), bondLocant]

  const saturated = alkylNamer({ tree })
  const cache = new Map<string, Substituent>()

  /** The branch from chain atom `atom` into `root` (Step 3) */
  function nameBranch(atom: number, root: number): Substituent {
    const key = `${atom}>${root}`
    let result = cache.get(key)
    if (!result) cache.set(key, (result = buildBranch(atom, root)))
    return result
  }

  function buildBranch(atom: number, root: number): Substituent {
    const vertices = component(tree, root, atom)
    const isYlidene = (atom === u && root === v) || (atom === v && root === u)
    if (!isYlidene && !(vertices.includes(u) && vertices.includes(v))) return saturated(atom, root) // 3A

    const assemble = (c: ChainCandidate) => {
      const length = c.chain.length
      const k = c.locant(root)
      const prefixes = formatPrefixes(c.prefixes(), length === 1)
      const stem = alkaneStem(length)
      // 3B: methylidene, propan-2-ylidene
      if (isYlidene) return `${prefixes}${k === 1 ? `${stem}ylidene` : `${stem}an-${k}-ylidene`}`
      // 3C: ethenyl, ethynyl; prop-2-en-1-yl (the free-valence locant is always cited)
      if (hasBond(c)) {
        const bond = ending.slice(0, -1) // "en", "yn": the final "e" is elided before "yl"
        return length === 2 ? `eth${bond}yl` : `${prefixes}${stem}-${bondLocant(c)}-${bond}-${k}-yl`
      }
      // 3C with the bond further out, in a branch of this substituent
      return `${prefixes}${k === 1 ? `${stem}yl` : `${stem}an-${k}-yl`}`
    }

    const candidates = endToEndChains(tree, vertices)
      .filter((chain) => chain.includes(root))
      .map((chain) => chainCandidate(chain, { tree, nameBranch, exclude: atom }))
    const best = keepBest(candidates, [
      longestChain, // 3B: 3A.2 a); 3C.1 a)
      ...(isYlidene ? [] : [bondFirst[0]]), // 3C.1 b)
      (c) => c.locant(root), // 3C.1 c), 3C.2
      ...(isYlidene ? [] : [bondFirst[1]]), // 3C.1 d), 3C.2
      ...seniorityCriteria(assemble), // 3C.1 e)
    ])
    return { name: assemble(best), simple: best.prefixes().length === 0 }
  }

  const assemble = (c: ChainCandidate) => {
    const length = c.chain.length
    const prefixes = c.prefixes()
    let parent = alkaneName(length) // cases B and C
    if (hasBond(c)) {
      // The locant is left out only for unsubstituted ethene, ethyne, propene, propyne (Step 6.1)
      const noLocant = length === 2 || (length === 3 && prefixes.length === 0)
      parent = noLocant ? `${alkaneStem(length)}${ending}` : `${alkaneStem(length)}-${bondLocant(c)}-${ending}`
    }
    return `${formatPrefixes(prefixes)}${parent}`
  }

  const candidates = endToEndChains(tree, tree.vertices).map((chain) => chainCandidate(chain, { tree, nameBranch }))
  const best = keepBest(candidates, [
    longestChain, // Step 1.1
    ...bondFirst, // Steps 1.3–1.4 and 2.1
    ...seniorityCriteria(assemble), // Steps 1.5–1.8 and 2.2–2.3
  ])
  return assemble(best)
}
