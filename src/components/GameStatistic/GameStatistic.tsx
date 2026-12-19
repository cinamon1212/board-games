import { GameStatisticsWrapper } from './styles'

import { ScoreStats, ScoreStatsKeys } from '@/types'

import GameStatisticsValue from './GameStatisticsValue'

type GameStatisticProps = {
  scoreStats: ScoreStats
}

// Счётчик партий ('count') сейчас не выводится — как и до рефакторинга
const SHOWN_STATS: Array<Exclude<ScoreStatsKeys, 'count'>> = [
  'max',
  'min',
  'avg',
]

export const GameStatistic = ({ scoreStats }: GameStatisticProps) => (
  <GameStatisticsWrapper>
    {SHOWN_STATS.map((key) => {
      const value = scoreStats[key]

      return value ? (
        <GameStatisticsValue value={value} valueTitle={key} key={key} />
      ) : null
    })}
  </GameStatisticsWrapper>
)
