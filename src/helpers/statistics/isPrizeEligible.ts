import { TableData } from '@/types'

/**
 * Может ли игрок попасть в призёры: в играх на очки — сыграл хотя бы партию,
 * в играх на победу — хотя бы раз победил (0% побед призёром не делает).
 */
export const isPrizeEligible = ({ scoresCount, avg, winRate }: TableData) => {
  if (!scoresCount) return false
  if (avg !== undefined) return true

  return Number.parseFloat(winRate ?? '0') > 0
}
