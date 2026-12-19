import { PlayerId, PlayersById } from '@/types'

import { getPlayerProfile } from './getPlayerProfile'

/**
 * Получает цвет игрока или комбинацию цветов для команды.
 * Если игрок одиночный, возвращает его цвет.
 * Если это команда, возвращает цвета игроков через запятую.
 *
 * @param playerIds - Список ID игроков команды
 * @param playersById - Словарь профилей игроков
 * @returns Цвет или строка с цветами через запятую для команды
 */
export const getPlayerColor = (
  playerIds: Array<PlayerId>,
  playersById: PlayersById,
): string => {
  if (!playerIds.length) {
    console.warn('[getPlayerColor] empty playerIds')
    return '#999'
  }

  return playerIds
    .map((id) => getPlayerProfile(id, playersById).color)
    .join(', ')
}
