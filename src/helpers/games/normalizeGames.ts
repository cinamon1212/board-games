import { FirebaseGame, GameInfo, Games, PlayerScore } from '@/types'

import { toArray } from '../db/toArray'

export const isFirebaseGame = (value: unknown): value is FirebaseGame =>
  typeof value === 'object' && value !== null

const isPlayerScoreObject = (
  value: unknown,
): value is PlayerScore<number | boolean> =>
  typeof value === 'object' && value !== null

/** Нормализует узел results/boolean или results/numeric: ключ — slug, значение — игра */
const normalizeGamesNode = (data: unknown, isBoolean: boolean): Games => {
  if (data === null || typeof data !== 'object') return []

  return Object.entries(data).flatMap(([slug, game]): Games => {
    if (!isFirebaseGame(game) || typeof game.title !== 'string') {
      console.warn('[normalizeGames] Skipping invalid game:', slug, game)
      return []
    }

    const info: GameInfo = {
      slug,
      title: game.title,
      imgPath: typeof game.imgPath === 'string' ? game.imgPath : '',
      games: toArray(game.games).filter(isPlayerScoreObject),
      isBoolean,
      params: Array.isArray(game.params) ? game.params : undefined,
    }

    return [info]
  })
}

/**
 * Нормализует данные из Firebase (results/boolean и results/numeric) в формат Games
 */
export const normalizeGames = (
  booleanData: unknown,
  numericData: unknown,
): Games => [
  ...normalizeGamesNode(booleanData, true),
  ...normalizeGamesNode(numericData, false),
]
