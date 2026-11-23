/**
 * Choosing a chain and its numbering (Steps 1–2 of the docs).
 *
 * Each candidate is one chain read in one direction, so a chain criterion and a
 * numbering criterion are the same kind of thing: a key, lowest wins. Every group
 * lists its own criteria (length, the suffix, the multiple bond, …) and ends with
 * the common ones of P-45 (seniorityCriteria).
 */
import { citationLocants, compareAlphanumeric, compareNumbers, locantSet, type Prefix, type Substituent } from './prefixes.ts'
import type { Tree } from './tree.ts'

export interface ChainCandidate {
  /** In numbering order: chain[0] has locant 1 */
  readonly chain: readonly number[]
  /** 1-based locant of `vertex`, or 0 when it is not on the chain */
  locant(vertex: number): number
  /** Every prefix on this chain, worked out on first use */
  prefixes(): readonly Prefix[]
}

export interface ChainPrefixRules {
  tree: Tree
  /** Name of the carbon branch from chain atom `atom` into `root` */
  nameBranch: (atom: number, root: number) => Substituent
  /** Prefixes on an atom that are not carbon branches, e.g. chloro */
  atomPrefixes?: (atom: number) => readonly Substituent[]
  /** A vertex next to the chain that is not a branch: the atom this substituent hangs from */
  exclude?: number
  /** Prefixes that do not sit on the chain, e.g. the N-substituents of an amine */
  extra?: readonly Prefix[]
}

export function chainCandidate(chain: readonly number[], rules: ChainPrefixRules): ChainCandidate {
  const position = new Map(chain.map((vertex, i) => [vertex, i + 1]))
  let prefixes: Prefix[] | null = null
  return {
    chain,
    locant: (vertex) => position.get(vertex) ?? 0,
    prefixes() {
      if (prefixes) return prefixes
      prefixes = [...(rules.extra ?? [])]
      chain.forEach((atom, i) => {
        for (const root of rules.tree.neighbors[atom]) {
          if (root !== rules.exclude && !position.has(root)) {
            prefixes!.push({ ...rules.nameBranch(atom, root), locant: i + 1 })
          }
        }
        for (const prefix of rules.atomPrefixes?.(atom) ?? []) prefixes!.push({ ...prefix, locant: i + 1 })
      })
      return prefixes
    },
  }
}

/** Lowest wins. Strings are names, compared alphanumerically. */
export type Key = number | string | readonly number[]

export type Criterion<T> = (candidate: T) => Key

function compareKeys(a: Key, b: Key): number {
  if (typeof a === 'number' && typeof b === 'number') return a - b
  if (typeof a === 'string' && typeof b === 'string') return compareAlphanumeric(a, b)
  if (Array.isArray(a) && Array.isArray(b)) return compareNumbers(a, b)
  throw new TypeError('Cannot compare keys of different kinds')
}

/**
 * Applies the criteria in order, keeping the candidates with the lowest key, until
 * one is left. Later (costlier) keys are only worked out while there is still a tie.
 * Candidates still tied at the end are equivalent by symmetry.
 */
export function keepBest<T>(candidates: readonly T[], criteria: readonly Criterion<T>[]): T {
  if (candidates.length === 0) throw new Error('No candidate chain')
  let left = candidates
  for (const criterion of criteria) {
    if (left.length === 1) break
    const keys = left.map(criterion)
    let best = keys[0]
    for (const key of keys) if (compareKeys(key, best) < 0) best = key
    left = left.filter((_, i) => compareKeys(keys[i], best) === 0)
  }
  return left[0]
}

export const longestChain: Criterion<ChainCandidate> = (c) => -c.chain.length

/**
 * P-45.2.1 more prefixes, P-45.2.2 lowest locant set, P-45.2.3 lowest locants in order
 * of citation, P-45.5 earlier name [p.415–424]. On one chain read both ways they are
 * also the numbering rules P-14.4 (f),(g) [p.77].
 */
export function seniorityCriteria(name: (c: ChainCandidate) => string): Criterion<ChainCandidate>[] {
  return [
    (c) => -c.prefixes().length,
    (c) => locantSet(c.prefixes()),
    (c) => citationLocants(c.prefixes()),
    name,
  ]
}
