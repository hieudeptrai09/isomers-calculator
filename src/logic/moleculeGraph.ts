/**
 * Skeleton graph: one vertex per carbon, plus the functional group; hydrogens are left out.
 * The functional group is one vertex (e.g. OH, CHO, COOH, O, NH, Cl), numbered 0, except in
 * esters and amides: there C=O is vertex 0 and the O or N bonded to it is vertex 1, so the
 * groups on either side stay apart.
 *
 * The other carbons follow in the order they appear in the formula. Hydrocarbons have no
 * functional group, so their carbons start at 0.
 *
 * Only formulas written the way isomerFormulas.ts writes them are read:
 *  - atoms and groups such as CH3, CH, C, OH, NH2, CO, COO, COCl, CONH, CN, Cl
 *  - "-", "=" and "≡" between neighbours along the main chain
 *  - "(…)" right after an atom: side groups bonded to it by their first atom,
 *    e.g. CH(CH3)2
 *  - "(…)" at the start of a chain: side groups bonded to the next atom by
 *    their last atom, e.g. (CH3)2CH-
 *  - "H" next to a group, as in HCOO- or C≡CH: an implicit hydrogen
 */

export type BondOrder = 1 | 2 | 3

/**
 * adjacency[i]: neighbours of vertex i, in increasing order. A neighbour joined by a
 * double or triple bond is listed two or three times.
 */
export type Adjacency = number[][]

/**
 * - carbon: a carbon outside the functional group
 * - group: the functional group as one vertex
 * - split group: C=O as vertex 0, bonded to the O or N after it as vertex 1 (–COO–, –CON<)
 */
type Token = 'carbon' | 'group' | 'split group'

/** Tokens, longest first so that e.g. "COO" wins over "CO". `null` is an implicit hydrogen. */
const TOKENS: readonly (readonly [string, Token | null])[] = [
  ['CONH2', 'split group'],
  ['CONH', 'split group'],
  ['COOH', 'group'],
  ['COCl', 'group'],
  ['CON', 'split group'],
  ['COO', 'split group'],
  ['CHO', 'group'],
  ['CH4', 'carbon'],
  ['CH3', 'carbon'],
  ['CH2', 'carbon'],
  ['NH2', 'group'],
  ['CO', 'group'],
  ['CN', 'group'],
  ['CH', 'carbon'],
  ['OH', 'group'],
  ['NH', 'group'],
  ['Cl', 'group'],
  ['C', 'carbon'],
  ['O', 'group'],
  ['N', 'group'],
  ['H', null],
]

const BOND_SYMBOLS: Readonly<Record<string, BondOrder>> = { '-': 1, '=': 2, '≡': 3 }

/** Attachment points of a parsed chain: its first and last vertex on the main chain. */
interface Chain {
  first: number
  last: number
}

class FormulaReader {
  private pos = 0
  /** Vertices in the order they appear in the formula: their number in the functional group, or null for a carbon */
  private readonly vertices: (number | null)[] = []
  private readonly bonds: [number, number, BondOrder][] = []
  private readonly text: string

  constructor(text: string) {
    this.text = text
  }

  read(): Adjacency {
    this.readChain()
    if (this.pos < this.text.length) this.fail('unexpected ")"')

    const group = this.vertices.filter((vertex) => vertex !== null)
    if (new Set(group).size !== group.length) this.fail('more than one functional group')

    // The functional group keeps its numbers (0, or 0 and 1); the carbons follow
    let next = group.length
    const ids = this.vertices.map((vertex) => vertex ?? next++)

    const adjacency: Adjacency = this.vertices.map(() => [])
    for (const [a, b, order] of this.bonds) {
      for (let edge = 0; edge < order; edge++) {
        adjacency[ids[a]].push(ids[b])
        adjacency[ids[b]].push(ids[a])
      }
    }
    for (const neighbours of adjacency) neighbours.sort((x, y) => x - y)
    return adjacency
  }

  private readChain(): Chain {
    let first = -1
    let last = -1 // exit vertex of the previous token on the chain
    let bond: BondOrder | null = null // bond symbol waiting for the next vertex
    let prefixes: number[] = [] // side groups waiting for the next vertex

    while (this.pos < this.text.length && this.text[this.pos] !== ')') {
      const char = this.text[this.pos]

      if (char in BOND_SYMBOLS) {
        if (bond !== null || last === -1) this.fail(`misplaced "${char}"`)
        bond = BOND_SYMBOLS[char]
        this.pos++
        continue
      }

      if (char === '(') {
        const sides = this.readSideGroups()
        if (last !== -1 && bond === null) {
          for (const side of sides) this.bond(last, side.first, 1)
        } else {
          prefixes.push(...sides.map((side) => side.last))
        }
        continue
      }

      const token = this.readToken()
      if (!token) continue // implicit hydrogen

      const [entry, exit] = this.addVertices(token)
      if (last !== -1) this.bond(last, entry, bond ?? 1)
      for (const prefix of prefixes) this.bond(prefix, entry, 1)
      if (first === -1) first = entry
      last = exit
      bond = null
      prefixes = []
    }

    if (first === -1) this.fail('empty group')
    if (bond !== null) this.fail('bond without a second atom')
    if (prefixes.length > 0) this.fail('side group without an atom to attach to')
    return { first, last }
  }

  /** "(…)" with an optional count; returns one chain per copy. */
  private readSideGroups(): Chain[] {
    const start = this.pos + 1
    this.pos = start
    const chains = [this.readChain()]
    this.expect(')')

    const count = /^\d+/.exec(this.text.slice(this.pos))?.[0]
    if (count) this.pos += count.length
    const end = this.pos

    // Each copy is a new set of vertices, so read the same text again
    for (let copy = 1; copy < Number(count ?? 1); copy++) {
      this.pos = start
      chains.push(this.readChain())
    }
    this.pos = end
    return chains
  }

  /** The vertices of one token; returns the one the chain bonds to and the one it continues from. */
  private addVertices(token: Token): [entry: number, exit: number] {
    if (token === 'carbon') {
      const carbon = this.vertices.push(null) - 1
      return [carbon, carbon]
    }
    const head = this.vertices.push(0) - 1
    if (token === 'group') return [head, head]
    const link = this.vertices.push(1) - 1 // the O or N after C=O
    this.bond(head, link, 1)
    return [head, link]
  }

  private readToken(): Token | null {
    for (const [text, token] of TOKENS) {
      if (this.text.startsWith(text, this.pos)) {
        this.pos += text.length
        return token
      }
    }
    return this.fail(`unknown symbol "${this.text[this.pos]}"`)
  }

  private bond(a: number, b: number, order: BondOrder) {
    this.bonds.push([a, b, order])
  }

  private expect(char: string) {
    if (this.text[this.pos] !== char) this.fail(`expected "${char}"`)
    this.pos++
  }

  private fail(reason: string): never {
    throw new SyntaxError(`Cannot read formula "${this.text}" at position ${this.pos}: ${reason}`)
  }
}

/** Skeleton graph of a condensed formula such as "(CH3)2CH-COO-CH3". */
export function formulaToGraph(formula: string): Adjacency {
  return new FormulaReader(formula).read()
}
