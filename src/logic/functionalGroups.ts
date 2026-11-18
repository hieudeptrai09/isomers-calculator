/**
 * Compound classes the calculator offers, and how to count their isomers.
 *
 * Scope of every count: structural (constitutional) isomers of open-chain
 * compounds that contain exactly one of the given group and are otherwise
 * saturated. Stereoisomers (cis/trans, enantiomers) are not counted.
 *
 * "R" below is an alkyl group; alkylCount(0) = 1 lets R be H where allowed.
 */
import {
  alkaneCount,
  alkylCount as alkyl,
  orderedPairs,
  unorderedPairs,
  unorderedTriples,
  type CountBySize,
} from './alkylCounts.ts'
import {
  alkanes,
  alkenes,
  alkynes,
  anhydrides,
  bridge,
  hydrogenOrAlkylBridge,
  terminal,
  tertiaryAmides,
  tertiaryAmines,
  type IsomerLister,
} from './isomerFormulas.ts'

/** Largest carbon count the calculator offers. */
export const MAX_COUNT_CARBONS = 50

/** Largest carbon count for which every isomer can be listed (downloaded). */
export const MAX_LIST_CARBONS = 13

export type GroupCategory = 'Hydrocarbons' | 'Oxygen' | 'Nitrogen' | 'Halogen & sulfur'

export const GROUP_CATEGORIES: readonly GroupCategory[] = [
  'Hydrocarbons',
  'Oxygen',
  'Nitrogen',
  'Halogen & sulfur',
]

/** Molecular formula CnH(a·n+b)…, e.g. alcohols: hydrogens 2n+2, plus one O. */
export interface FormulaRule {
  hydrogen: { perCarbon: number; offset: number }
  /** Other atoms in Hill order, with their counts (independent of n) */
  others: readonly (readonly [symbol: string, count: number])[]
}

export interface FunctionalGroup {
  id: string
  name: string
  category: GroupCategory
  /** Structure pattern, e.g. "R–CO–R′" */
  pattern: string
  formula: FormulaRule
  minCarbons: number
  /** Extra explanation shown with the result */
  note?: string
  /** For a combined class: the ids of the classes it adds up */
  parts?: readonly string[]
  count: (carbons: number) => bigint
  /** Every isomer as a condensed formula, in the same order the count adds them up */
  list: IsomerLister
}

const pairsOfAlkyl = (total: number) => unorderedPairs(alkyl, total, 1)
const triplesOfAlkyl = (total: number) => unorderedTriples(alkyl, total, 1)
/** R–X–R′ where the two sides play different roles; R may be H, R′ may not. */
const hydrogenOrAlkylThenAlkyl = (total: number) => orderedPairs(alkyl, alkyl, total, 0, 1)

/** One carbon of a C=C with its two substituents (H or alkyl); `carbons` includes that carbon. */
const alkeneHalf: CountBySize = (carbons) => unorderedPairs(alkyl, carbons - 1, 0)
/** Acyl group R–CO– with `carbons` carbons including the C=O carbon. */
const acyl: CountBySize = (carbons) => alkyl(carbons - 1)

const primaryAmines = terminal('NH2')
const secondaryAmines = bridge('NH')
const primaryAmides = terminal('CONH2', 1)
const secondaryAmides = hydrogenOrAlkylBridge('CONH')

const formula = (
  perCarbon: number,
  offset: number,
  ...others: (readonly [string, number])[]
): FormulaRule => ({ hydrogen: { perCarbon, offset }, others })

const GROUPS: readonly FunctionalGroup[] = [
  // ---- Hydrocarbons ----
  {
    id: 'alkane',
    name: 'Alkanes',
    category: 'Hydrocarbons',
    pattern: 'C–C single bonds only',
    formula: formula(2, 2),
    minCarbons: 1,
    count: alkaneCount,
    list: alkanes,
  },
  {
    id: 'alkene',
    name: 'Alkenes',
    category: 'Hydrocarbons',
    pattern: 'R₂C=CR₂',
    formula: formula(2, 0),
    minCarbons: 2,
    note: 'One C=C double bond. cis/trans forms are counted as one isomer.',
    count: (n) => unorderedPairs(alkeneHalf, n, 1),
    list: alkenes,
  },
  {
    id: 'alkyne',
    name: 'Alkynes',
    category: 'Hydrocarbons',
    pattern: 'R–C≡C–R′',
    formula: formula(2, -2),
    minCarbons: 2,
    note: 'One C≡C triple bond.',
    count: (n) => unorderedPairs(alkyl, n - 2, 0),
    list: alkynes,
  },

  // ---- Oxygen ----
  {
    id: 'alcohol',
    name: 'Alcohols',
    category: 'Oxygen',
    pattern: 'R–OH',
    formula: formula(2, 2, ['O', 1]),
    minCarbons: 1,
    count: alkyl,
    list: terminal('OH'),
  },
  {
    id: 'ether',
    name: 'Ethers',
    category: 'Oxygen',
    pattern: 'R–O–R′',
    formula: formula(2, 2, ['O', 1]),
    minCarbons: 2,
    count: pairsOfAlkyl,
    list: bridge('O'),
  },
  {
    id: 'aldehyde',
    name: 'Aldehydes',
    category: 'Oxygen',
    pattern: 'R–CHO',
    formula: formula(2, 0, ['O', 1]),
    minCarbons: 1,
    count: (n) => alkyl(n - 1),
    list: terminal('CHO', 1),
  },
  {
    id: 'ketone',
    name: 'Ketones',
    category: 'Oxygen',
    pattern: 'R–CO–R′',
    formula: formula(2, 0, ['O', 1]),
    minCarbons: 3,
    count: (n) => pairsOfAlkyl(n - 1),
    list: bridge('CO', 1),
  },
  {
    id: 'carboxylic-acid',
    name: 'Carboxylic acids',
    category: 'Oxygen',
    pattern: 'R–COOH',
    formula: formula(2, 0, ['O', 2]),
    minCarbons: 1,
    count: (n) => alkyl(n - 1),
    list: terminal('COOH', 1),
  },
  {
    id: 'ester',
    name: 'Esters',
    category: 'Oxygen',
    pattern: 'R–COO–R′',
    formula: formula(2, 0, ['O', 2]),
    minCarbons: 2,
    note: 'R may be H (formates); R′ is an alkyl group.',
    count: (n) => hydrogenOrAlkylThenAlkyl(n - 1),
    list: hydrogenOrAlkylBridge('COO'),
  },
  {
    id: 'anhydride',
    name: 'Acid anhydrides',
    category: 'Oxygen',
    pattern: 'R–CO–O–CO–R′',
    formula: formula(2, -2, ['O', 3]),
    minCarbons: 2,
    count: (n) => unorderedPairs(acyl, n, 1),
    list: anhydrides,
  },

  // ---- Nitrogen ----
  {
    id: 'amine',
    name: 'Amines (all)',
    category: 'Nitrogen',
    pattern: 'RNH₂, R₂NH, R₃N',
    formula: formula(2, 3, ['N', 1]),
    minCarbons: 1,
    parts: ['amine-primary', 'amine-secondary', 'amine-tertiary'],
    count: (n) => alkyl(n) + pairsOfAlkyl(n) + triplesOfAlkyl(n),
    list: (n) => [...primaryAmines(n), ...secondaryAmines(n), ...tertiaryAmines(n)],
  },
  {
    id: 'amine-primary',
    name: 'Primary amines',
    category: 'Nitrogen',
    pattern: 'R–NH₂',
    formula: formula(2, 3, ['N', 1]),
    minCarbons: 1,
    count: alkyl,
    list: primaryAmines,
  },
  {
    id: 'amine-secondary',
    name: 'Secondary amines',
    category: 'Nitrogen',
    pattern: 'R–NH–R′',
    formula: formula(2, 3, ['N', 1]),
    minCarbons: 2,
    count: pairsOfAlkyl,
    list: secondaryAmines,
  },
  {
    id: 'amine-tertiary',
    name: 'Tertiary amines',
    category: 'Nitrogen',
    pattern: 'R–N(R′)–R″',
    formula: formula(2, 3, ['N', 1]),
    minCarbons: 3,
    count: triplesOfAlkyl,
    list: tertiaryAmines,
  },
  {
    id: 'amide',
    name: 'Amides (all)',
    category: 'Nitrogen',
    pattern: 'RCONH₂, RCONHR′, RCONR′R″',
    formula: formula(2, 1, ['N', 1], ['O', 1]),
    minCarbons: 1,
    parts: ['amide-primary', 'amide-secondary', 'amide-tertiary'],
    count: (n) =>
      alkyl(n - 1) + hydrogenOrAlkylThenAlkyl(n - 1) + orderedPairs(alkyl, pairsOfAlkyl, n - 1, 0, 2),
    list: (n) => [...primaryAmides(n), ...secondaryAmides(n), ...tertiaryAmides(n)],
  },
  {
    id: 'amide-primary',
    name: 'Primary amides',
    category: 'Nitrogen',
    pattern: 'R–CO–NH₂',
    formula: formula(2, 1, ['N', 1], ['O', 1]),
    minCarbons: 1,
    count: (n) => alkyl(n - 1),
    list: primaryAmides,
  },
  {
    id: 'amide-secondary',
    name: 'Secondary amides',
    category: 'Nitrogen',
    pattern: 'R–CO–NH–R′',
    formula: formula(2, 1, ['N', 1], ['O', 1]),
    minCarbons: 2,
    note: 'R may be H (formamides).',
    count: (n) => hydrogenOrAlkylThenAlkyl(n - 1),
    list: secondaryAmides,
  },
  {
    id: 'amide-tertiary',
    name: 'Tertiary amides',
    category: 'Nitrogen',
    pattern: 'R–CO–N(R′)–R″',
    formula: formula(2, 1, ['N', 1], ['O', 1]),
    minCarbons: 3,
    note: 'R may be H (formamides).',
    count: (n) => orderedPairs(alkyl, pairsOfAlkyl, n - 1, 0, 2),
    list: tertiaryAmides,
  },
  {
    id: 'nitrile',
    name: 'Nitriles',
    category: 'Nitrogen',
    pattern: 'R–C≡N',
    formula: formula(2, -1, ['N', 1]),
    minCarbons: 1,
    count: (n) => alkyl(n - 1),
    list: terminal('CN', 1),
  },

  // ---- Halogen & sulfur ----
  {
    id: 'haloalkane',
    name: 'Haloalkanes',
    category: 'Halogen & sulfur',
    pattern: 'R–X',
    formula: formula(2, 1, ['X', 1]),
    minCarbons: 1,
    note: 'One halogen atom X (F, Cl, Br or I).',
    count: alkyl,
    list: terminal('X'),
  },
  {
    id: 'thiol',
    name: 'Thiols',
    category: 'Halogen & sulfur',
    pattern: 'R–SH',
    formula: formula(2, 2, ['S', 1]),
    minCarbons: 1,
    count: alkyl,
    list: terminal('SH'),
  },
  {
    id: 'sulfide',
    name: 'Sulfides (thioethers)',
    category: 'Halogen & sulfur',
    pattern: 'R–S–R′',
    formula: formula(2, 2, ['S', 1]),
    minCarbons: 2,
    count: pairsOfAlkyl,
    list: bridge('S'),
  },
]

const GROUPS_BY_ID = new Map(GROUPS.map((group) => [group.id, group]))

export function getGroup(id: string): FunctionalGroup {
  const group = GROUPS_BY_ID.get(id)
  if (!group) throw new Error(`Unknown functional group: ${id}`)
  return group
}

export function groupsInCategory(category: GroupCategory): readonly FunctionalGroup[] {
  return GROUPS.filter((group) => group.category === category)
}

/** Isomer count for `group` with `carbons` carbons; 0 below the group's minimum. */
export function countIsomers(group: FunctionalGroup, carbons: number): bigint {
  return carbons < group.minCarbons ? 0n : group.count(carbons)
}

/** True when the isomers of `group` with `carbons` carbons can be listed. */
export function canListIsomers(group: FunctionalGroup, carbons: number): boolean {
  return carbons >= group.minCarbons && carbons <= MAX_LIST_CARBONS
}

/** Every isomer of `group` with `carbons` carbons as a condensed formula; empty outside the listable range. */
export function listIsomers(group: FunctionalGroup, carbons: number): string[] {
  return canListIsomers(group, carbons) ? group.list(carbons) : []
}
