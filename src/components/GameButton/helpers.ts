import { GAME_RESULT_MESSAGES } from '@/constants'
import { BooleanResultValue, NumericResultValue, PlayerId } from '@/types'

import { Row } from './types'

const isScoreValid = (score: string | undefined) =>
  !!score?.trim() && Number.isFinite(Number(score))

/**
 * Можно ли отправить результат: у каждой строки выбран игрок,
 * в числовой игре у всех указан результат, в булевой выбран победитель из добавленных.
 */
export const isResultValid = (
  rows: Row[],
  winner: PlayerId | '',
  isBoolean: boolean | undefined,
): boolean => {
  if (!rows.length || rows.some(({ player }) => !player)) return false

  if (isBoolean) return rows.some(({ player }) => player === winner)

  return rows.every(({ score }) => isScoreValid(score))
}

/** Строки валидной формы → числовой результат для сохранения */
export const buildNumericResults = (rows: Row[]): NumericResultValue =>
  Object.fromEntries(rows.map(({ player, score }) => [player, Number(score)]))

/** Строки валидной формы → булевый результат (победитель/проигравшие) */
export const buildBooleanResults = (
  rows: Row[],
  winner: PlayerId | '',
): BooleanResultValue =>
  Object.fromEntries(rows.map(({ player }) => [player, player === winner]))

/** unwrap() у thunk отклоняется строкой из rejectWithValue, а не Error */
export const getErrorMessage = (error: unknown): string => {
  if (typeof error === 'string') return error
  if (error instanceof Error) return error.message

  return GAME_RESULT_MESSAGES.sendFailed
}
