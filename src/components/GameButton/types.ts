import { GameTitles, PlayerId, PlayersById } from '@/types'

/**
 * Строка формы ввода результата.
 * `player` — пустая строка, пока игрок не выбран; `score` есть только в числовых играх.
 */
export type Row = {
  player: PlayerId | ''
  score?: string
}

export type GameResultForm = {
  rows: Row[]
  winner: PlayerId | ''
  selectedPlayers: PlayerId[]
  isValid: boolean
  addRow: () => void
  removeRow: (index: number) => void
  updatePlayer: (index: number, value: PlayerId | '') => void
  updateScore: (index: number, score: string) => void
  setWinner: (value: PlayerId | '') => void
  resetForm: () => void
}

export type PlayerFormRowProps = {
  index: number
  row: Row
  title: GameTitles
  isBoolean: boolean | undefined
  isSubmitting: boolean
  winner: PlayerId | ''
  playersById: PlayersById
  selectedPlayers: PlayerId[]
  onUpdatePlayer: (index: number, value: PlayerId | '') => void
  onUpdateScore: (index: number, score: string) => void
  onRemove: (index: number) => void
  onSetWinner: (value: PlayerId | '') => void
}
