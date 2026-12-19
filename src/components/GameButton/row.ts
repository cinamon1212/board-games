import { PlayerId } from '@/types'

import { Row } from './types'

export const createRow = (isNumeric: boolean): Row => ({
  player: '',
  ...(isNumeric ? { score: '' } : {}),
})

export const getSelectedPlayers = (rows: Row[]): PlayerId[] =>
  rows.flatMap(({ player }) => (player ? [player] : []))
