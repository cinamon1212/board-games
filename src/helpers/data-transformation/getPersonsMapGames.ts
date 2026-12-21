import {
  PersonsMapGames,
  PlayerId,
  PlayerScores,
  SingleGameResult,
  PlayersById,
} from '@/types'
import { isNumber } from '../games/scoreGuards'
import { getPlayerColor, getPlayerProfile, sortPlayerName } from '../players'

const getPlayerIdsKey = (playerIds: Array<PlayerId>) =>
  sortPlayerName(playerIds).join('&')

const isSingleGameResult = (score: unknown): score is SingleGameResult =>
  typeof score === 'number' || typeof score === 'boolean'

type ResultEntry<T> = { key: string; playerIds: Array<PlayerId>; score: T }

const getResultEntries = <T extends SingleGameResult>(
  game: PlayerScores<T>[number],
): Array<ResultEntry<T>> => {
  if (Array.isArray(game.teams)) {
    return game.teams
      .map(({ players, score }): ResultEntry<unknown> => {
        const playerIds = sortPlayerName(players)

        return { key: getPlayerIdsKey(playerIds), playerIds, score }
      })
      .filter((entry): entry is ResultEntry<T> =>
        isSingleGameResult(entry.score),
      )
  }

  return Object.entries(game)
    .filter(([key]) => key !== 'params' && key !== 'teams')
    .filter((entry): entry is [PlayerId, T] => isSingleGameResult(entry[1]))
    .map(([playerId, score]) => ({
      key: playerId,
      playerIds: [playerId],
      score,
    }))
}

const getName = (playerIds: Array<PlayerId>, playersById: PlayersById) =>
  playerIds
    .map((playerId) => getPlayerProfile(playerId, playersById).name)
    .join(' & ')

/**
 * Преобразует массив результатов партий в карту игроков или команд.
 */
export const getPersonsMapGames = <T extends SingleGameResult>(
  games: PlayerScores<T>,
  playersById: PlayersById,
): PersonsMapGames<T> => {
  const map: PersonsMapGames<T> = {}

  games.forEach((game) => {
    const entries = getResultEntries(game)
    const numericScores = entries.flatMap(({ score }) =>
      isNumber(score) ? [score] : [],
    )
    const max = numericScores.length ? Math.max(...numericScores) : null

    for (const { key, playerIds, score } of entries) {
      const fields =
        playerIds.length === 1
          ? getPlayerProfile(playerIds[0], playersById)
          : {
              id: key,
              name: getName(playerIds, playersById),
              color: getPlayerColor(playerIds, playersById),
              avatar: '',
              userUid: null,
              createdAt: 0,
            }

      const isWin =
        (typeof score === 'boolean' && score) ||
        (typeof score === 'number' && score === max)

      if (map[key] && Object.keys(map[key]).length) {
        const currentWinCount = map[key].winCount
        const winCount = isWin ? currentWinCount + 1 : currentWinCount

        map[key].scores.push(score)
        map[key].winCount = winCount
      } else {
        const winCount = isWin ? 1 : 0

        map[key] = {
          scores: [score],
          winCount,
          ...fields,
        }
      }
    }
  })

  return map
}
