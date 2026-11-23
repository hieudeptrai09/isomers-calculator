/**
 * Saturated substituent groups: methyl, propan-2-yl, 2-methylpropyl, tert-butyl, …
 * (Step 3 of the docs, P-29). Used for side chains, for N-substituents and for the
 * alcohol part of esters. Optional `atomPrefixes` decorate them, e.g. chloromethyl.
 */
import { chainCandidate, keepBest, longestChain, seniorityCriteria, type ChainCandidate } from './chain.ts'
import { alkaneStem } from './numerals.ts'
import { formatPrefixes, type Substituent } from './prefixes.ts'
import { component, endToEndChains, type Tree } from './tree.ts'

export interface AlkylName extends Substituent {
  /** Carbons in the substituent's own chain */
  chainLength: number
  /** Locant of the free valence: 1 for "alkyl" names, more for "alkanyl" names */
  attachLocant: number
  /** The prefixes in front of the stem, e.g. "2-methyl"; empty when simple */
  prefixText: string
  tertButyl: boolean
}

export interface AlkylRules {
  tree: Tree
  /** Prefixes on a carbon that are not carbon branches, e.g. chloro on the C–Cl carbon */
  atomPrefixes?: (atom: number) => readonly Substituent[]
}

export type AlkylNamer = (attach: number, root: number) => AlkylName

const TERT_BUTYL: AlkylName = {
  name: 'tert-butyl',
  simple: true,
  chainLength: 3,
  attachLocant: 2,
  prefixText: '',
  tertButyl: true,
}

/**
 * Returns a function that names the branch from `attach` into `root` (attach may be
 * an atom outside the tree, such as O or N, or -1). Names are cached per branch.
 */
export function alkylNamer(rules: AlkylRules): AlkylNamer {
  const { tree, atomPrefixes } = rules
  const cache = new Map<string, AlkylName>()

  const decorated = (vertices: readonly number[]) =>
    atomPrefixes !== undefined && vertices.some((v) => atomPrefixes(v).length > 0)

  function name(attach: number, root: number): AlkylName {
    const key = `${attach}>${root}`
    let result = cache.get(key)
    if (!result) cache.set(key, (result = build(attach, root)))
    return result
  }

  function build(attach: number, root: number): AlkylName {
    const vertices = component(tree, root, attach)

    // –C(CH3)3, which may not be substituted [P-29.6.1, p.312–313]
    const rootBranches = tree.neighbors[root].filter((w) => w !== attach)
    if (vertices.length === 4 && rootBranches.length === 3 && !decorated(vertices)) return TERT_BUTYL

    const assemble = (c: ChainCandidate) => {
      const length = c.chain.length
      const k = c.locant(root)
      // A one-carbon chain has one position only: chloromethyl [P-14.3.4.2 (a), p.71]
      const prefixes = formatPrefixes(c.prefixes(), length === 1)
      return `${prefixes}${k === 1 ? `${alkaneStem(length)}yl` : `${alkaneStem(length)}an-${k}-yl`}`
    }

    const candidates = endToEndChains(tree, vertices)
      .filter((chain) => chain.includes(root))
      .map((chain) => chainCandidate(chain, { tree, nameBranch: name, atomPrefixes, exclude: attach }))

    const best = keepBest(candidates, [
      longestChain, // [P-29.4.1, p.310]
      (c) => c.locant(root), // free valence lowest [P-29.3.2.2, p.304]
      ...seniorityCriteria(assemble), // [P-29.4.1, p.310; P-45.2]
    ])
    const prefixes = best.prefixes()
    return {
      name: assemble(best),
      simple: prefixes.length === 0,
      chainLength: best.chain.length,
      attachLocant: best.locant(root),
      prefixText: formatPrefixes(prefixes, best.chain.length === 1),
      tertButyl: false,
    }
  }

  return name
}
