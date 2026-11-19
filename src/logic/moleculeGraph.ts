/**
 * Turns a condensed formula into the graph of its skeleton.
 *
 * Vertices are the heavy atoms (C, O, N, Cl), edges are the bonds between
 * them, each with its bond order. Hydrogen atoms are left out, as in a
 * skeletal formula; they follow from the valences.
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

export type Element = 'C' | 'O' | 'N' | 'Cl'
export type BondOrder = 1 | 2 | 3

export interface Neighbour {
  /** 0-based index of the neighbouring atom */
  atom: number
  order: BondOrder
}

export interface MoleculeGraph {
  /** Element of each atom, in the order the atoms appear in the formula */
  atoms: Element[]
  /** adjacency[i]: neighbours of atom i, by increasing index */
  adjacency: Neighbour[][]
}

/** A group of atoms written as one token; the chain bonds to `entry` and continues from `exit`. */
interface Fragment {
  atoms: readonly Element[]
  bonds: readonly (readonly [number, number, BondOrder])[]
  entry: number
  exit: number
}

const atom = (element: Element): Fragment => ({ atoms: [element], bonds: [], entry: 0, exit: 0 })

/** C(=O)– bonded to the next atom by its carbon, as in ketones and aldehydes */
const carbonyl: Fragment = { atoms: ['C', 'O'], bonds: [[0, 1, 2]], entry: 0, exit: 0 }
/** –C(=O)–O–: esters and acids */
const carboxyl: Fragment = { atoms: ['C', 'O', 'O'], bonds: [[0, 1, 2], [0, 2, 1]], entry: 0, exit: 2 }
/** –C(=O)–N<: amides */
const amide: Fragment = { atoms: ['C', 'O', 'N'], bonds: [[0, 1, 2], [0, 2, 1]], entry: 0, exit: 2 }
/** –C(=O)–Cl: acyl chlorides */
const acylChloride: Fragment = { atoms: ['C', 'O', 'Cl'], bonds: [[0, 1, 2], [0, 2, 1]], entry: 0, exit: 2 }
/** –C≡N */
const nitrile: Fragment = { atoms: ['C', 'N'], bonds: [[0, 1, 3]], entry: 0, exit: 1 }

/** Tokens, longest first so that e.g. "COO" wins over "CO". `null` is an implicit hydrogen. */
const TOKENS: readonly (readonly [string, Fragment | null])[] = [
  ['CONH2', amide],
  ['CONH', amide],
  ['COOH', carboxyl],
  ['COCl', acylChloride],
  ['CON', amide],
  ['COO', carboxyl],
  ['CHO', carbonyl],
  ['CH4', atom('C')],
  ['CH3', atom('C')],
  ['CH2', atom('C')],
  ['NH2', atom('N')],
  ['CO', carbonyl],
  ['CN', nitrile],
  ['CH', atom('C')],
  ['OH', atom('O')],
  ['NH', atom('N')],
  ['Cl', atom('Cl')],
  ['C', atom('C')],
  ['O', atom('O')],
  ['N', atom('N')],
  ['H', null],
]

const BOND_SYMBOLS: Readonly<Record<string, BondOrder>> = { '-': 1, '=': 2, '≡': 3 }

/** Attachment points of a parsed chain: its first and last atom on the main chain. */
interface Chain {
  first: number
  last: number
}

class FormulaReader {
  private pos = 0
  readonly atoms: Element[] = []
  readonly bonds: [number, number, BondOrder][] = []
  private readonly text: string

  constructor(text: string) {
    this.text = text
  }

  read(): MoleculeGraph {
    this.readChain()
    if (this.pos < this.text.length) this.fail('unexpected ")"')

    const adjacency: Neighbour[][] = this.atoms.map(() => [])
    for (const [a, b, order] of this.bonds) {
      adjacency[a].push({ atom: b, order })
      adjacency[b].push({ atom: a, order })
    }
    for (const neighbours of adjacency) neighbours.sort((x, y) => x.atom - y.atom)
    return { atoms: this.atoms, adjacency }
  }

  private readChain(): Chain {
    let first = -1
    let last = -1 // exit atom of the previous group on the chain
    let bond: BondOrder | null = null // bond symbol waiting for the next group
    let prefixes: number[] = [] // side groups waiting for the next group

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

      const fragment = this.readToken()
      if (!fragment) continue // implicit hydrogen

      const offset = this.atoms.length
      this.atoms.push(...fragment.atoms)
      for (const [a, b, order] of fragment.bonds) this.bond(offset + a, offset + b, order)
      const entry = offset + fragment.entry

      if (last !== -1) this.bond(last, entry, bond ?? 1)
      for (const prefix of prefixes) this.bond(prefix, entry, 1)
      if (first === -1) first = entry
      last = offset + fragment.exit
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

    // Each copy is a new set of atoms, so read the same text again
    for (let copy = 1; copy < Number(count ?? 1); copy++) {
      this.pos = start
      chains.push(this.readChain())
    }
    this.pos = end
    return chains
  }

  private readToken(): Fragment | null {
    for (const [token, fragment] of TOKENS) {
      if (this.text.startsWith(token, this.pos)) {
        this.pos += token.length
        return fragment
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
export function formulaToGraph(formula: string): MoleculeGraph {
  return new FormulaReader(formula).read()
}
