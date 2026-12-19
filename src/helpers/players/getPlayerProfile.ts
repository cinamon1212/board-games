import { PlayerId, PlayerProfile, PlayersById } from '@/types'

const UNKNOWN_PLAYER_COLOR = '#999'

/**
 * Возвращает профиль игрока по id.
 * Если игрока нет в `players` (удалён, не загрузился), отдаёт заглушку вместо падения страницы.
 */
export const getPlayerProfile = (
  playerId: PlayerId,
  playersById: PlayersById,
): PlayerProfile => {
  const profile = playersById[playerId]

  if (profile) return profile

  console.warn('[getPlayerProfile] unknown player:', playerId)

  return {
    id: playerId,
    name: playerId,
    color: UNKNOWN_PLAYER_COLOR,
    avatar: '',
    userUid: null,
    createdAt: 0,
  }
}
