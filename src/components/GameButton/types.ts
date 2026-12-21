import { PlayerId, PlayersById } from '@/types'

/**
 * Строка формы ввода результата: `id` — стабильный ключ строки для React.
 * `player` — пустая строка, пока игрок не выбран; `score` есть только в числовых играх.
 */
export type Row = {
  id: string
  player: PlayerId
  score?: string
}

export type GameResultForm = {
  rows: Row[]
  winner: PlayerId
  selectedPlayers: PlayerId[]
  isValid: boolean
  addRow: () => void
  removeRow: (rowId: string) => void
  updatePlayer: (rowId: string, value: PlayerId) => void
  updateScore: (rowId: string, score: string) => void
  setWinner: (value: PlayerId) => void
  resetForm: () => void
}

export type PlayerFormRowProps = {
  row: Row
  title: string
  isBoolean: boolean | undefined
  isSubmitting: boolean
  winner: PlayerId
  playersById: PlayersById
  selectedPlayers: PlayerId[]
  onUpdatePlayer: (rowId: string, value: PlayerId) => void
  onUpdateScore: (rowId: string, score: string) => void
  onRemove: (rowId: string) => void
  onSetWinner: (value: PlayerId) => void
}
