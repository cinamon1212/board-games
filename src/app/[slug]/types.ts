import { PlayerScores, PlayersById, TableDataArr } from '@/types'

export type NumGamePageProps = {
  numGames: PlayerScores<number>
  title: string
  playersById: PlayersById
}

export type BoolGamePageProps = {
  boolGames: PlayerScores<boolean>
  title: string
  playersById: PlayersById
}

export type StatisticContainerProps = {
  title: string
  tableDataArr: TableDataArr
}
