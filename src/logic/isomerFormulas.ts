/**
 * Lists every isomer of a compound class as a condensed structural formula.
 *
 * Each list is built the same way its count is in functionalGroups.ts
 * (the same pairs, triples and ordered pairs of alkyl groups), so the
 * length of a list always equals the count.
 *
 * Alkyl groups R come from alkylEnumeration.ts; R with 0 carbons is H.
 * In a formula the group on the left is written with its attachment carbon
 * on the right ("CH3-CH2-"), the group on the right the other way round,
 * and side groups in parentheses, e.g. "CH3-N(CH3)-CH2-CH3".
 */
import { getAlkylGroups as alkyls, type AlkylGroup } from './alkylEnumeration.ts'

/** Things of a given carbon count, e.g. alkyl groups. */
type Table<T> = (carbons: number) => readonly T[]

export type IsomerLister = (carbons: number) => string[]

// ---- Combinations (mirror the counting helpers in alkylCounts.ts) --------

/** Unordered pairs {x, y}, sizes adding up to `total`, each >= minSize; the smaller size comes first. */
function* pairs<T>(table: Table<T>, total: number, minSize: number): Generator<[T, T]> {
  for (let i = minSize; i <= total - i; i++) {
    const sameSize = i === total - i
    const xs = table(i)
    const ys = table(total - i)
    for (let a = 0; a < xs.length; a++) {
      for (let b = sameSize ? a : 0; b < ys.length; b++) yield [xs[a], ys[b]]
    }
  }
}

/** Unordered triples {x, y, z}, sizes i <= j <= k adding up to `total`, each >= minSize. */
function* triples<T>(table: Table<T>, total: number, minSize: number): Generator<[T, T, T]> {
  for (let i = minSize; 3 * i <= total; i++) {
    for (let j = i; j <= total - i - j; j++) {
      const k = total - i - j
      const xs = table(i)
      const ys = table(j)
      const zs = table(k)
      for (let a = 0; a < xs.length; a++) {
        for (let b = i === j ? a : 0; b < ys.length; b++) {
          for (let c = j === k ? b : 0; c < zs.length; c++) yield [xs[a], ys[b], zs[c]]
        }
      }
    }
  }
}

/** Ordered pairs (x, y), sizes adding up to `total`, size(x) >= minFirst, size(y) >= minSecond. */
function* orderedPairs<A, B>(
  first: Table<A>,
  second: Table<B>,
  total: number,
  minFirst: number,
  minSecond: number,
): Generator<[A, B]> {
  for (let i = minFirst; total - i >= minSecond; i++) {
    for (const x of first(i)) for (const y of second(total - i)) yield [x, y]
  }
}

/** Remembers the list for each size, since the same sizes are asked for many times. */
function cached<T>(build: (carbons: number) => T[]): Table<T> {
  const cache = new Map<number, T[]>()
  return (carbons) => {
    let list = cache.get(carbons)
    if (!list) cache.set(carbons, (list = build(carbons)))
    return list
  }
}

// ---- Writing formulas ----------------------------------------------------

const isH = (group: AlkylGroup) => group.forward === 'H'

/** Group on the left of a functional group: "CH3-" or "H" */
const before = (group: AlkylGroup) => (isH(group) ? 'H' : `${group.forward}-`)

/** Group on the right of a functional group: "-CH3" or "H" */
const after = (group: AlkylGroup) => (isH(group) ? 'H' : `-${group.reversed}`)

/** Side groups in parentheses; identical neighbours are written once with a count: (CH3)2 */
function sides(groups: readonly AlkylGroup[]): string {
  let text = ''
  for (let i = 0; i < groups.length; ) {
    let same = 1
    while (groups[i + same] === groups[i]) same++
    text += `(${groups[i].reversed})${same > 1 ? same : ''}`
    i += same
  }
  return text
}

/** Unordered pairs of alkyl groups {R′, R″} by total carbon count. */
const alkylPairs = cached((carbons) => [...pairs(alkyls, carbons, 1)])

// ---- Compound classes ----------------------------------------------------

/** R–suffix, where the functional group itself has `groupCarbons` carbons (R may then be H). */
export const terminal =
  (suffix: string, groupCarbons = 0): IsomerLister =>
  (n) =>
    alkyls(n - groupCarbons).map((r) => `${before(r)}${suffix}`)

/** R–link–R′ with two alkyl groups, e.g. ethers (O) or ketones (CO, one carbon in the link). */
export const bridge =
  (link: string, linkCarbons = 0): IsomerLister =>
  (n) =>
    [...pairs(alkyls, n - linkCarbons, 1)].map(([a, b]) => `${before(a)}${link}${after(b)}`)

/** R–link–R′ where R may be H and R′ may not, e.g. esters (COO): one carbon in the link. */
export const hydrogenOrAlkylBridge =
  (link: string): IsomerLister =>
  (n) =>
    [...orderedPairs(alkyls, alkyls, n - 1, 0, 1)].map(([r, r2]) => `${before(r)}${link}${after(r2)}`)

/** R–N(R′)–R″ */
export const tertiaryAmines: IsomerLister = (n) =>
  [...triples(alkyls, n, 1)].map(([x, y, z]) => `${before(x)}N${sides([y])}${after(z)}`)

/** R–CO–N(R′)–R″, R may be H */
export const tertiaryAmides: IsomerLister = (n) =>
  [...orderedPairs(alkyls, alkylPairs, n - 1, 0, 2)].map(
    ([r, [a, b]]) => `${before(r)}CON${sides([a])}${after(b)}`,
  )

/** R–CO–O–CO–R′; an acyl group with c carbons is R–CO– with c − 1 carbons in R */
export const anhydrides: IsomerLister = (n) => {
  const acyl: Table<AlkylGroup> = (carbons) => alkyls(carbons - 1)
  return [...pairs(acyl, n, 1)].map(
    ([a, b]) => `${before(a)}CO-O-${isH(b) ? 'CHO' : `CO-${b.reversed}`}`,
  )
}

/** R–C≡C–R′, either may be H */
export const alkynes: IsomerLister = (n) =>
  [...pairs(alkyls, n - 2, 0)].map(([a, b]) => `${before(a)}C≡C${after(b)}`)

/** One carbon of the C=C with its two substituents (H or alkyl), smaller first. */
const alkeneHalves = cached((carbons) => [...pairs(alkyls, carbons - 1, 0)])

function leftHalf([a, b]: readonly [AlkylGroup, AlkylGroup]): string {
  if (isH(b)) return 'CH2'
  if (isH(a)) return `${b.forward}-CH`
  return a === b ? `(${a.forward})2C` : `${b.forward}-C(${a.reversed})`
}

function rightHalf([a, b]: readonly [AlkylGroup, AlkylGroup]): string {
  if (isH(b)) return 'CH2'
  if (isH(a)) return `CH-${b.reversed}`
  return a === b ? `C(${a.reversed})2` : `C(${a.reversed})-${b.reversed}`
}

/** R₂C=CR₂ */
export const alkenes: IsomerLister = (n) =>
  [...pairs(alkeneHalves, n, 1)].map(([left, right]) => `${leftHalf(left)}=${rightHalf(right)}`)

/**
 * Multisets of up to `maxItems` alkyl groups, each with 1..maxSize carbons,
 * adding up to `total` carbons; groups come out smallest first.
 */
function* alkylMultisets(maxItems: number, total: number, maxSize: number): Generator<AlkylGroup[]> {
  const pool: (readonly [AlkylGroup, number])[] = []
  for (let size = 1; size <= maxSize; size++) {
    for (const group of alkyls(size)) pool.push([group, size])
  }

  const chosen: AlkylGroup[] = []
  function* pick(start: number, left: number, slots: number): Generator<AlkylGroup[]> {
    if (left === 0) {
      yield [...chosen]
      return
    }
    if (slots === 0) return
    // `pool` is sorted by size, so stop once a group no longer fits
    for (let i = start; i < pool.length && pool[i][1] <= left; i++) {
      chosen.push(pool[i][0])
      yield* pick(i, left - pool[i][1], slots - 1)
      chosen.pop()
    }
  }
  yield* pick(0, total, maxItems)
}

const CENTRE_CARBON = ['CH4', 'CH3', 'CH2', 'CH', 'C']

/** Alkanes, each written once from its centroid (see alkaneCount). */
export const alkanes: IsomerLister = (n) => {
  const list: string[] = []

  // Centroid carbon with up to 4 branches of at most (n-1)/2 carbons
  for (const branches of alkylMultisets(4, n - 1, Math.floor((n - 1) / 2))) {
    const centre = CENTRE_CARBON[branches.length]
    if (branches.length === 0) list.push(centre)
    else if (branches.length === 1) list.push(`${branches[0].forward}-${centre}`)
    else {
      const [first, ...rest] = branches
      const last = rest.pop()!
      list.push(`${first.forward}-${centre}${sides(rest)}-${last.reversed}`)
    }
  }

  // Centroid C–C bond between two halves of n/2 carbons
  if (n % 2 === 0) {
    for (const [a, b] of pairs(alkyls, n, n / 2)) list.push(`${a.forward}-${b.reversed}`)
  }

  return list
}
