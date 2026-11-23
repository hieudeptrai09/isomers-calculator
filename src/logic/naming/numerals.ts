/**
 * Numerical terms of Table 1.4 [P-14.2.1, p.69] and the names built from them:
 * alkane stems, and the multiplying prefixes di/tri/… and bis/tris/….
 */

const UNITS = ['', 'hen', 'do', 'tri', 'tetra', 'penta', 'hexa', 'hepta', 'octa', 'nona']
const TENS = ['', 'deca', 'icosa', 'triaconta', 'tetraconta', 'pentaconta', 'hexaconta', 'heptaconta', 'octaconta', 'nonaconta']

/** Retained stems of methane … butane [P-21.2.1, p.145] */
const RETAINED_STEMS = ['', 'meth', 'eth', 'prop', 'but']

/** 5 → "penta", 11 → "undeca", 21 → "henicosa", 22 → "docosa" [P-14.2.1.1.1, P-14.2.1.2, p.69] */
function numericalTerm(n: number): string {
  if (!Number.isInteger(n) || n < 2 || n > 99) throw new RangeError(`No numerical term for ${n}`)
  if (n === 2) return 'di'
  if (n < 10) return UNITS[n]
  if (n === 11) return 'undeca'
  const unit = UNITS[n % 10]
  let tens = TENS[Math.floor(n / 10)]
  // The "i" of "icosa" is elided after a vowel: docosa, tricosa
  if (tens === 'icosa' && /[aeiou]$/.test(unit)) tens = 'cosa'
  return unit + tens
}

/** Alkane name without "ane": "meth", "but", "pent", "undec", "icos" */
export function alkaneStem(carbons: number): string {
  if (carbons >= 1 && carbons < RETAINED_STEMS.length) return RETAINED_STEMS[carbons]
  return numericalTerm(carbons).slice(0, -1)
}

export function alkaneName(carbons: number): string {
  return `${alkaneStem(carbons)}ane`
}

/**
 * Alkane name with a suffix that starts with a vowel, so the final "e" is elided
 * [P-16.7.1 (a), p.137]: ("prop", 2, "ol") → "propan-2-ol"; locant null → "methanol".
 */
export function withVowelSuffix(carbons: number, locant: number | null, suffix: string): string {
  return `${alkaneStem(carbons)}an${locant === null ? '' : `-${locant}-`}${suffix}`
}

/** For simple substituents: "", di, tri, tetra, … [P-14.2.1, p.68–69] */
export function basicMultiplier(count: number): string {
  return count === 1 ? '' : numericalTerm(count)
}

/** For substituted substituents: "", bis, tris, tetrakis, … [P-14.2.2, p.69] */
export function complexMultiplier(count: number): string {
  if (count === 1) return ''
  if (count === 2) return 'bis'
  if (count === 3) return 'tris'
  return `${numericalTerm(count)}kis`
}

const STEMS_FROM_TEN = Array.from({ length: 90 }, (_, i) => alkaneStem(i + 10))

/**
 * Simple prefixes that start with a multiplying term (dodecyl, tridecyl) or with "dec"
 * are enclosed after di, tri, …: di(dodecyl) [P-16.3.4 (c),(d), p.125–126].
 */
export function startsWithNumericalTerm(name: string): boolean {
  return STEMS_FROM_TEN.some((stem) => name.startsWith(stem))
}
