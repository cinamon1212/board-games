import { PlayerScores, PlayersById, ScoreStats, TableDataArr } from '@/types'

export type NumGamePageProps = {
  numGames: PlayerScores<number>
  title: string
  slug: string
  playersById: PlayersById
}

export type BoolGamePageProps = {
  boolGames: PlayerScores<boolean>
  title: string
  slug: string
  playersById: PlayersById
}

export type StatisticContainerProps = {
  title: string
  tableDataArr: TableDataArr
  scoreStats?: ScoreStats
}
