/**
 * Counting building blocks.
 *
 * An alkyl group with n carbons is a rooted tree: the attachment carbon
 * carries 1, 2 or 3 smaller alkyl branches (the rest of its bonds are H).
 * Almost every compound class is "some alkyl groups around a functional
 * group", so its isomer count is a combination of these numbers.
 *
 * Values grow quickly (≈ 10¹⁹ at n = 49), so everything is BigInt.
 */

/** Number of kinds of thing with a given carbon count. */
export type CountBySize = (carbons: number) => bigint

/** Ways to choose `items` things from `kinds` kinds, repetition allowed: C(kinds+items-1, items). */
export function multichoose(kinds: bigint, items: number): bigint {
  let result = 1n
  for (let i = 0; i < items; i++) {
    result = (result * (kinds + BigInt(i))) / BigInt(i + 1)
  }
  return result
}

/** Unordered pairs {X, Y} with size(X) + size(Y) = total and both sizes >= minSize. */
export function unorderedPairs(count: CountBySize, total: number, minSize: number): bigint {
  let sum = 0n
  for (let i = minSize; i <= total - i; i++) {
    const j = total - i
    sum += i === j ? multichoose(count(i), 2) : count(i) * count(j)
  }
  return sum
}

/** Unordered triples {X, Y, Z} with sizes adding up to `total`, every size >= minSize. */
export function unorderedTriples(count: CountBySize, total: number, minSize: number): bigint {
  let sum = 0n
  // Sizes i <= j <= k
  for (let i = minSize; 3 * i <= total; i++) {
    for (let j = i; j <= total - i - j; j++) {
      const k = total - i - j
      if (i === j && j === k) sum += multichoose(count(i), 3)
      else if (i === j) sum += multichoose(count(i), 2) * count(k)
      else if (j === k) sum += multichoose(count(j), 2) * count(i)
      else sum += count(i) * count(j) * count(k)
    }
  }
  return sum
}

/** Ordered pairs (X, Y) with size(X) + size(Y) = total, size(X) >= minFirst, size(Y) >= minSecond. */
export function orderedPairs(
  first: CountBySize,
  second: CountBySize,
  total: number,
  minFirst: number,
  minSecond: number,
): bigint {
  let sum = 0n
  for (let i = minFirst; total - i >= minSecond; i++) {
    sum += first(i) * second(total - i)
  }
  return sum
}

// ---- Alkyl groups ---------------------------------------------------------

// alkyl[0] = 1 stands for H. Grows on demand, so only the sizes asked for are computed.
const alkylCache: bigint[] = [1n]

/** Number of alkyl groups CnH2n+1– with `carbons` carbons (0 gives 1, for H). */
export function alkylCount(carbons: number): bigint {
  for (let n = alkylCache.length; n <= carbons; n++) {
    // The attachment carbon carries 1, 2 or 3 branches with n-1 carbons in total
    alkylCache[n] =
      alkylCache[n - 1] +
      unorderedPairs(alkylCount, n - 1, 1) +
      unorderedTriples(alkylCount, n - 1, 1)
  }
  return alkylCache[carbons]
}

// ---- Alkanes --------------------------------------------------------------

/**
 * Multisets of at most `maxItems` alkyl groups, each with 1..maxSize carbons,
 * adding up to exactly `total` carbons.
 */
function alkylMultisets(maxItems: number, total: number, maxSize: number): bigint {
  // ways[j][t]: ways to pick j groups with t carbons in total
  let ways = Array.from({ length: maxItems + 1 }, () => new Array<bigint>(total + 1).fill(0n))
  ways[0][0] = 1n

  for (let size = 1; size <= maxSize; size++) {
    const kinds = alkylCount(size)
    const next = Array.from({ length: maxItems + 1 }, () => new Array<bigint>(total + 1).fill(0n))
    for (let j = 0; j <= maxItems; j++) {
      for (let t = 0; t <= total; t++) {
        if (ways[j][t] === 0n) continue
        // Take `c` groups of this size
        for (let c = 0; j + c <= maxItems && t + c * size <= total; c++) {
          next[j + c][t + c * size] += ways[j][t] * multichoose(kinds, c)
        }
      }
    }
    ways = next
  }

  return ways.reduce((sum, row) => sum + row[total], 0n)
}

/**
 * Number of alkanes CnH2n+2.
 *
 * Each alkane is counted once from its centroid: either one carbon whose
 * up to 4 branches are each at most (n-1)/2 carbons, or (n even) a C–C bond
 * that splits the molecule into two halves of n/2 carbons.
 */
export function alkaneCount(carbons: number): bigint {
  if (carbons < 1) return 0n
  const centroidCarbon = alkylMultisets(4, carbons - 1, Math.floor((carbons - 1) / 2))
  const centroidBond = carbons % 2 === 0 ? multichoose(alkylCount(carbons / 2), 2) : 0n
  return centroidCarbon + centroidBond
}
