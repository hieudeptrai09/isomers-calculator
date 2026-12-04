/**
 * Counts are structural isomers of open-chain compounds with exactly one of the
 * given group and otherwise saturated; stereoisomers are not counted.
 * "R" is an alkyl group; alkylCount(0) = 1 lets R be H where allowed.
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
  bridge,
  hydrogenOrAlkylBridge,
  terminal,
  tertiaryAmides,
  tertiaryAmines,
  type IsomerLister,
} from './isomerFormulas.ts'

export const MAX_COUNT_CARBONS = 50

/** Default for FunctionalGroup.maxListCarbons */
export const MAX_LIST_CARBONS = 13

/** R–CHO, R–COOH, R–COCl, R–CN: the group holds one carbon, so R has the same size as at 13 elsewhere */
const MAX_LIST_CARBONS_WITH_GROUP_CARBON = 14

export type GroupCategory = 'Hydrocarbons' | 'Oxygen' | 'Nitrogen' | 'Chlorine'

export const GROUP_CATEGORIES: readonly GroupCategory[] = ['Hydrocarbons', 'Oxygen', 'Nitrogen', 'Chlorine']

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
  /**
   * Vertices of the functional group in the downloaded graph, numbered from 0, e.g. ["OH"];
   * the carbons come after them. Empty for hydrocarbons.
   */
  graphVertices: readonly string[]
  /** Anything else a reader of the graph needs to know, e.g. how a C=C is written */
  graphNote?: string
  formula: FormulaRule
  minCarbons: number
  /** Largest carbon number whose isomers are listed; MAX_LIST_CARBONS when left out */
  maxListCarbons?: number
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
  {
    id: 'alkane',
    name: 'Alkanes',
    category: 'Hydrocarbons',
    pattern: 'C–C single bonds only',
    graphVertices: [],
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
    graphVertices: [],
    graphNote: 'The C=C counts as two edges, so its two carbons list each other twice.',
    formula: formula(2, 0),
    minCarbons: 2,
    count: (n) => unorderedPairs(alkeneHalf, n, 1),
    list: alkenes,
  },
  {
    id: 'alkyne',
    name: 'Alkynes',
    category: 'Hydrocarbons',
    pattern: 'R–C≡C–R′',
    graphVertices: [],
    graphNote: 'The C≡C counts as three edges, so its two carbons list each other three times.',
    formula: formula(2, -2),
    minCarbons: 2,
    count: (n) => unorderedPairs(alkyl, n - 2, 0),
    list: alkynes,
  },

  {
    id: 'alcohol',
    name: 'Alcohols',
    category: 'Oxygen',
    pattern: 'R–OH',
    graphVertices: ['OH'],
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
    graphVertices: ['O'],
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
    graphVertices: ['CHO'],
    formula: formula(2, 0, ['O', 1]),
    minCarbons: 1,
    count: (n) => alkyl(n - 1),
    list: terminal('CHO', 1),
    maxListCarbons: MAX_LIST_CARBONS_WITH_GROUP_CARBON,
  },
  {
    id: 'ketone',
    name: 'Ketones',
    category: 'Oxygen',
    pattern: 'R–CO–R′',
    graphVertices: ['C=O'],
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
    graphVertices: ['COOH'],
    formula: formula(2, 0, ['O', 2]),
    minCarbons: 1,
    count: (n) => alkyl(n - 1),
    list: terminal('COOH', 1),
    maxListCarbons: MAX_LIST_CARBONS_WITH_GROUP_CARBON,
  },
  {
    id: 'ester',
    name: 'Esters',
    category: 'Oxygen',
    pattern: 'R–COO–R′',
    graphVertices: ['C=O (bonded to R)', 'O (bonded to R′)'],
    formula: formula(2, 0, ['O', 2]),
    minCarbons: 2,
    note: 'R may be H (formates); R′ is an alkyl group.',
    count: (n) => hydrogenOrAlkylThenAlkyl(n - 1),
    list: hydrogenOrAlkylBridge('COO'),
  },

  {
    id: 'amine',
    name: 'Amines (all)',
    category: 'Nitrogen',
    pattern: 'RNH₂, R₂NH, R₃N',
    graphVertices: ['N (NH₂, NH or N)'],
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
    graphVertices: ['NH₂'],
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
    graphVertices: ['NH'],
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
    graphVertices: ['N'],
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
    graphVertices: ['C=O (bonded to R)', 'N (bonded to R′ and R″)'],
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
    graphVertices: ['C=O (bonded to R)', 'NH₂'],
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
    graphVertices: ['C=O (bonded to R)', 'NH (bonded to R′)'],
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
    graphVertices: ['C=O (bonded to R)', 'N (bonded to R′ and R″)'],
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
    graphVertices: ['C≡N'],
    formula: formula(2, -1, ['N', 1]),
    minCarbons: 1,
    count: (n) => alkyl(n - 1),
    list: terminal('CN', 1),
    maxListCarbons: MAX_LIST_CARBONS_WITH_GROUP_CARBON,
  },

  {
    id: 'chloroalkane',
    name: 'Chloroalkanes',
    category: 'Chlorine',
    pattern: 'R–Cl',
    graphVertices: ['Cl'],
    formula: formula(2, 1, ['Cl', 1]),
    minCarbons: 1,
    note: 'The count is the same for F, Br or I.',
    count: alkyl,
    list: terminal('Cl'),
  },
  {
    id: 'acyl-chloride',
    name: 'Acyl chlorides',
    category: 'Chlorine',
    pattern: 'R–COCl',
    graphVertices: ['COCl'],
    formula: formula(2, -1, ['Cl', 1], ['O', 1]),
    minCarbons: 1,
    note: 'R may be H (formyl chloride). The count is the same for other acyl halides.',
    count: (n) => alkyl(n - 1),
    list: terminal('COCl', 1),
    maxListCarbons: MAX_LIST_CARBONS_WITH_GROUP_CARBON,
  },
]

const GROUPS_BY_ID = new Map(GROUPS.map((group) => [group.id, group]))

export function isGroupId(id: string): boolean {
  return GROUPS_BY_ID.has(id)
}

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

export function maxListCarbons(group: FunctionalGroup): number {
  return group.maxListCarbons ?? MAX_LIST_CARBONS
}

export function canListIsomers(group: FunctionalGroup, carbons: number): boolean {
  return carbons >= group.minCarbons && carbons <= maxListCarbons(group)
}

/** Empty outside the listable range. */
export function listIsomers(group: FunctionalGroup, carbons: number): string[] {
  return canListIsomers(group, carbons) ? group.list(carbons) : []
}
