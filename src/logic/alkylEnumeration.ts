/**
 * Lists every alkyl group with n carbons as a condensed structural formula.
 *
 * Each group is stored twice:
 *  - `forward`:  attachment carbon on the RIGHT,  e.g. "(CH3)2CH-CH2"
 *  - `reversed`: attachment carbon on the LEFT,   e.g. "CH2-CH(CH3)2"
 * A larger group writes its main chain with `forward` and its branches in
 * parentheses with `reversed`, so both forms are needed.
 *
 * Order within a size: one branch (CH2) first, then two branches (CH),
 * then three branches (C), each by increasing size of the smallest branch.
 */

export interface AlkylGroup {
  forward: string
  reversed: string
}

/** Largest carbon count the UI offers. */
export const MAX_ENUM_CARBONS = 15

// ---- Formula builders for the attachment carbon --------------------------

/** Root is CH2 with one branch: R-CH2 */
function withOneBranch(branch: AlkylGroup): AlkylGroup {
  return {
    forward: `${branch.forward}-CH2`,
    reversed: `CH2-${branch.reversed}`,
  }
}

/** Root is CH with two identical branches: (R)2CH */
function withTwoSameBranches(branch: AlkylGroup): AlkylGroup {
  return {
    forward: `(${branch.forward})2CH`,
    reversed: `CH(${branch.reversed})2`,
  }
}

/** Root is CH, written along `main`, with `side` in parentheses: R-CH(R') */
function withTwoBranches(main: AlkylGroup, side: AlkylGroup): AlkylGroup {
  return {
    forward: `${main.forward}-CH(${side.reversed})`,
    reversed: `CH(${side.reversed})-${main.reversed}`,
  }
}

/** Root is C with three identical branches: (R)3C */
function withThreeSameBranches(branch: AlkylGroup): AlkylGroup {
  return {
    forward: `(${branch.forward})3C`,
    reversed: `C(${branch.reversed})3`,
  }
}

/** Root is C, written along `main`, with two identical side branches: R-C(R')2 */
function withTwinSideBranches(main: AlkylGroup, side: AlkylGroup): AlkylGroup {
  return {
    forward: `${main.forward}-C(${side.reversed})2`,
    reversed: `C(${side.reversed})2-${main.reversed}`,
  }
}

/** Root is C, written along `main`, with two different side branches: R-C(R')(R'') */
function withTwoSideBranches(main: AlkylGroup, first: AlkylGroup, second: AlkylGroup): AlkylGroup {
  return {
    forward: `${main.forward}-C(${first.reversed})(${second.reversed})`,
    reversed: `C(${second.reversed})(${first.reversed})-${main.reversed}`,
  }
}

// ---- Enumeration --------------------------------------------------------

type GroupTable = AlkylGroup[][]

/** Root carbon bonded to two branches with `left` + `right` carbons (left <= right). */
function* rootWithTwoBranches(table: GroupTable, left: number, right: number) {
  const sameSize = left === right
  const lefts = table[left]
  const rights = table[right]
  for (let a = 0; a < lefts.length; a++) {
    // When sizes match, take b >= a so each unordered pair appears once
    for (let b = sameSize ? a : 0; b < rights.length; b++) {
      if (sameSize && a === b) yield withTwoSameBranches(lefts[a])
      else if (sameSize) yield withTwoBranches(lefts[a], rights[b])
      else yield withTwoBranches(rights[b], lefts[a])
    }
  }
}

/** Root carbon bonded to three branches with left <= mid <= right carbons. */
function* rootWithThreeBranches(table: GroupTable, left: number, mid: number, right: number) {
  const lefts = table[left]
  const mids = table[mid]
  const rights = table[right]
  for (let a = 0; a < lefts.length; a++) {
    for (let m = left === mid ? a : 0; m < mids.length; m++) {
      for (let r = mid === right ? m : 0; r < rights.length; r++) {
        const leftEqualsMid = left === mid && a === m
        const midEqualsRight = mid === right && m === r
        if (leftEqualsMid && midEqualsRight) yield withThreeSameBranches(lefts[a])
        else if (leftEqualsMid) yield withTwinSideBranches(rights[r], lefts[a])
        else if (midEqualsRight) yield withTwinSideBranches(lefts[a], rights[r])
        else yield withTwoSideBranches(rights[r], lefts[a], mids[m])
      }
    }
  }
}

/** All alkyl groups with `carbons` carbons, given the groups for every smaller size. */
function* groupsOfSize(table: GroupTable, carbons: number) {
  const remaining = carbons - 1 // carbons left after the attachment carbon

  for (const branch of table[remaining]) yield withOneBranch(branch)

  for (let left = 1; left <= Math.floor(remaining / 2); left++) {
    yield* rootWithTwoBranches(table, left, remaining - left)
  }

  for (let left = 1; left <= Math.floor(remaining / 3); left++) {
    for (let mid = left; mid <= remaining - left - mid; mid++) {
      yield* rootWithThreeBranches(table, left, mid, remaining - left - mid)
    }
  }
}

// Each size is built from smaller ones, so the table grows on demand.
const cache: GroupTable = [
  [{ forward: 'H', reversed: 'H' }],
  [{ forward: 'CH3', reversed: 'CH3' }],
]

/** Returns every alkyl group with `carbons` carbons (0 gives just H). */
export function getAlkylGroups(carbons: number): readonly AlkylGroup[] {
  if (!Number.isInteger(carbons) || carbons < 0) {
    throw new RangeError(`carbons must be a non-negative integer, got ${carbons}`)
  }
  for (let n = cache.length; n <= carbons; n++) {
    cache[n] = [...groupsOfSize(cache, n)]
  }
  return cache[carbons]
}

/** Alcohol formula of a group: R-OH */
export function toAlcohol(group: AlkylGroup): string {
  return `${group.forward}-OH`
}
