import { PersonsMap, ScoreStats } from '@/types'

/**
 * Вычисляет общую статистику по игре: минимальный, максимальный и средний результат.
 * Определяет игроков с минимальным и максимальным результатом для отображения их цветов.
 *
 * @param map - Карта игроков с их результатами
 * @returns Объект со статистикой: min, max, avg (с цветами и именами игроков)
 */
export const getGameScoreStats = (map: PersonsMap<number>): ScoreStats => {
  // Для вычисления min и max
  let minScore = Infinity
  let maxScore = -Infinity
  let minColor = ''
  let maxColor = ''
  let minName = ''
  let maxName = ''

  // Для вычисления среднего
  let totalScores = 0
  let totalGames = 0

  for (const person in map) {
    const currentItem = map[person]

    currentItem?.scores?.forEach((score) => {
      totalGames++

      if (typeof score === 'number') {
        totalScores += score

        if (score < minScore) {
          minScore = score
          minColor = currentItem.color
          minName = currentItem.name
        }
        if (score > maxScore) {
          maxScore = score
          maxColor = currentItem.color
          maxName = currentItem.name
        }
      }
    })
  }

  const avgScore = totalGames > 0 ? Math.floor(totalScores / totalGames) : 0

  return {
    min: {
      color: minColor,
      name: minName,
      score: minScore !== Infinity ? minScore : 0,
    },
    avg: {
      color: 'white',
      score: avgScore,
    },
    max: {
      color: maxColor,
      name: maxName,
      score: maxScore !== -Infinity ? maxScore : 0,
    },
  }
}
