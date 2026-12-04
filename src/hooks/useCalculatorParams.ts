import { isGroupId, MAX_COUNT_CARBONS } from '../logic/functionalGroups.ts'
import { useSearchParams } from './useSearchParams.ts'

const CARBONS_PARAM = 'carbons'
const GROUP_PARAM = 'group'

const DEFAULT_CARBONS = 4
const DEFAULT_GROUP_ID = 'alcohol'

/** A whole number from 1 to MAX_COUNT_CARBONS; anything else gives the default */
function parseCarbons(value: string | null): number {
  const carbons = Number(value)
  return Number.isInteger(carbons) && carbons >= 1 && carbons <= MAX_COUNT_CARBONS
    ? carbons
    : DEFAULT_CARBONS
}

function parseGroupId(value: string | null): string {
  return value !== null && isGroupId(value) ? value : DEFAULT_GROUP_ID
}

/**
 * Carbon number and functional group, kept in the URL (?carbons=5&group=ketone)
 * so a result can be bookmarked or shared.
 */
export function useCalculatorParams() {
  const [params, setParams] = useSearchParams()

  return {
    carbons: parseCarbons(params.get(CARBONS_PARAM)),
    groupId: parseGroupId(params.get(GROUP_PARAM)),
    setCarbons: (carbons: number) => setParams({ [CARBONS_PARAM]: String(carbons) }),
    setGroupId: (groupId: string) => setParams({ [GROUP_PARAM]: groupId }),
  }
}
