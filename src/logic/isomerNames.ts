/**
 * The names of one formula list, each made once and kept for as long as the list
 * itself: the page on screen, the filter and the name download all read them here.
 */
import { tryNameFromFormula } from './naming/index.ts'

interface NameStore {
  /** names[i] is the name of formulas[i]; a hole until it is made */
  readonly names: string[]
  /** Every name before this index is made */
  complete: number
}

/** One store per formula list (each list belongs to one group and carbon number) */
const stores = new WeakMap<readonly string[], NameStore>()

function storeOf(formulas: readonly string[]): NameStore {
  let store = stores.get(formulas)
  if (!store) stores.set(formulas, (store = { names: [], complete: 0 }))
  return store
}

/** Name of formulas[index], made on first use; "" if the naming rules fail (a bug, logged). */
export function isomerName(groupId: string, formulas: readonly string[], index: number): string {
  const { names } = storeOf(formulas)
  return (names[index] ??= tryNameFromFormula(groupId, formulas[index]))
}

/**
 * Names the list in order, skipping names already made, until it is done or the clock
 * passes `deadline` (a performance.now() time). Every name once done, else null.
 */
export function nameIsomers(
  groupId: string,
  formulas: readonly string[],
  deadline = Infinity,
): readonly string[] | null {
  const store = storeOf(formulas)
  while (store.complete < formulas.length && performance.now() < deadline) {
    isomerName(groupId, formulas, store.complete++)
  }
  return store.complete === formulas.length ? store.names : null
}
