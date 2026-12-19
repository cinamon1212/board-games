import { FirebasePlayer, PlayersById } from '@/types'

const isFirebasePlayer = (value: unknown): value is FirebasePlayer =>
  typeof value === 'object' && value !== null

/**
 * Нормализует узел `players` из Firebase в словарь профилей по id.
 * Некорректные записи пропускает с предупреждением.
 */
export const normalizePlayers = (playersData: unknown): PlayersById => {
  const playersById: PlayersById = {}

  if (playersData === null || typeof playersData !== 'object') {
    return playersById
  }

  Object.entries(playersData).forEach(([id, player]) => {
    if (isFirebasePlayer(player)) {
      playersById[id] = { id, ...player }
    } else {
      console.warn('[normalizePlayers] Skipping invalid player:', id, player)
    }
  })

  return playersById
}
