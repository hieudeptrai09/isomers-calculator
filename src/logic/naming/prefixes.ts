/**
 * Substituent prefixes: grouping with multiplying prefixes (Step 4 of the docs),
 * alphanumerical order (Step 5) and punctuation (Step 6).
 */
import { basicMultiplier, complexMultiplier, startsWithNumericalTerm } from './numerals.ts'

/** A number on the chain, or the italic N of amines and amides */
export type Locant = number | 'N'

export interface Substituent {
  /** Without enclosing marks: "methyl", "propan-2-yl", "2-methylpropyl", "chloro", "(propan-2-yl)oxy" */
  name: string
  /** Unsubstituted: multiplied with di, tri, …. Otherwise (compound or complex) bis, tris, … and enclosed. */
  simple: boolean
}

export interface Prefix extends Substituent {
  locant: Locant
}

interface PrefixGroup extends Substituent {
  locants: Locant[]
}

/** N is lower than any number [P-14.3.5, p.74–75] */
const locantValue = (locant: Locant) => (locant === 'N' ? 0 : locant)

const romanLetters = (name: string) => name.replace(/tert-/g, '').replace(/[^a-z]/g, '')
const italicCount = (name: string) => (name.match(/tert-/g) ?? []).length
const startsWithItalic = (name: string) => name.startsWith('tert-')
const innerLocants = (name: string) => (name.match(/\d+/g) ?? []).map(Number)

/**
 * Alphanumerical order [P-14.5, p.80–82]: Roman letters first (multiplying prefixes in
 * front of the name are not part of it), then italics (butyl < tert-butyl), then the
 * lower locant at the first point of difference (2-methylbutyl < 3-methylbutyl).
 */
export function compareAlphanumeric(a: string, b: string): number {
  const [lettersA, lettersB] = [romanLetters(a), romanLetters(b)]
  if (lettersA !== lettersB) return lettersA < lettersB ? -1 : 1
  return italicCount(a) - italicCount(b) || compareNumbers(innerLocants(a), innerLocants(b))
}

/** Term by term; at the first point of difference the lower one wins [P-14.3.5, p.74]. */
export function compareNumbers(a: readonly number[], b: readonly number[]): number {
  for (let i = 0; i < Math.min(a.length, b.length); i++) {
    if (a[i] !== b[i]) return a[i] - b[i]
  }
  return a.length - b.length
}

/** Identical substituents together, in alphanumerical order, each with its locants in increasing order. */
function groupPrefixes(prefixes: readonly Prefix[]): PrefixGroup[] {
  const groups = new Map<string, PrefixGroup>()
  for (const { name, simple, locant } of prefixes) {
    const group = groups.get(name)
    if (group) group.locants.push(locant)
    else groups.set(name, { name, simple, locants: [locant] })
  }
  for (const group of groups.values()) group.locants.sort((a, b) => locantValue(a) - locantValue(b))
  return [...groups.values()].sort((a, b) => compareAlphanumeric(a.name, b.name))
}

/** Every locant, sorted: the "locant set" of P-14.3.5 */
export function locantSet(prefixes: readonly Prefix[]): number[] {
  return prefixes.map((prefix) => locantValue(prefix.locant)).sort((a, b) => a - b)
}

/** The locants in the order they are cited in the name [P-45.2.3, p.419; P-14.4 (g), p.77] */
export function citationLocants(prefixes: readonly Prefix[]): number[] {
  return groupPrefixes(prefixes).flatMap((group) => group.locants.map(locantValue))
}

const MARKS = ['()', '[]', '{}']

/** ( ) around a name without marks, [ ] around one with ( ), { } around one with [ ] [P-16.5.4, p.134] */
export function enclose(name: string): string {
  let depth = 0
  let deepest = 0
  for (const char of name) {
    if ('([{'.includes(char)) deepest = Math.max(deepest, ++depth)
    else if (')]}'.includes(char)) depth--
  }
  const [open, close] = MARKS[deepest % MARKS.length]
  return `${open}${name}${close}`
}

/** A name with a locant in it, e.g. propan-2-yl */
const hasLocant = (name: string) => /\d/.test(name)

function formatGroup({ name, simple, locants }: PrefixGroup): string {
  const count = locants.length
  if (!simple) return `${complexMultiplier(count)}${enclose(name)}` // [P-16.3.5 (a), p.126; P-16.5.1.1, p.129]
  const enclosed =
    hasLocant(name) || (count > 1 && startsWithNumericalTerm(name)) // [P-16.3.4, p.125–126; P-16.5.1.3, p.130]
  const multiplier = basicMultiplier(count)
  // A multiplier before an italic prefix takes a hyphen: di-tert-butyl, tri-tert-butoxy
  const joiner = multiplier && !enclosed && startsWithItalic(name) ? '-' : ''
  return `${multiplier}${joiner}${enclosed ? enclose(name) : name}`
}

/**
 * "3-ethyl-2,2-dimethyl", "N,N-diethyl", "4-(propan-2-yl)". With `omitLocants`
 * (methanol, chloromethyl, methoxyethane, …) the locants are left out.
 */
export function formatPrefixes(prefixes: readonly Prefix[], omitLocants = false): string {
  const groups = groupPrefixes(prefixes)
  if (omitLocants) return groups.map(formatGroup).join('')
  return groups.map((group) => `${group.locants.join(',')}-${formatGroup(group)}`).join('-')
}
