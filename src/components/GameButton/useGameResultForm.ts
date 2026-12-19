'use client'

import { useCallback, useMemo, useState } from 'react'

import { PlayerId } from '@/types'

import { isResultValid } from './helpers'
import { createRow, getSelectedPlayers } from './row'
import { GameResultForm, Row } from './types'

/**
 * Состояние формы ввода результата: строки игроков, победитель (булевы игры) и их мутации.
 */
export const useGameResultForm = (
  isBoolean: boolean | undefined,
): GameResultForm => {
  const isNumeric = !isBoolean

  const [rows, setRows] = useState<Row[]>(() => [createRow(isNumeric)])
  const [selectedWinner, setWinner] = useState<PlayerId | ''>('')

  const selectedPlayers = useMemo(() => getSelectedPlayers(rows), [rows])

  // Победитель, которого убрали или заменили в строке, перестаёт считаться выбранным
  const winner = selectedPlayers.includes(selectedWinner as PlayerId)
    ? selectedWinner
    : ''

  const isValid = isResultValid(rows, winner, isBoolean)

  const addRow = useCallback(
    () => setRows((prev) => [...prev, createRow(isNumeric)]),
    [isNumeric],
  )

  const removeRow = useCallback(
    (index: number) =>
      setRows((prev) =>
        prev.length === 1
          ? [createRow(isNumeric)]
          : prev.filter((_, rowIndex) => rowIndex !== index),
      ),
    [isNumeric],
  )

  const updatePlayer = useCallback(
    (index: number, player: PlayerId | '') =>
      setRows((prev) =>
        prev.map((row, rowIndex) =>
          rowIndex === index ? { ...row, player } : row,
        ),
      ),
    [],
  )

  const updateScore = useCallback(
    (index: number, score: string) =>
      setRows((prev) =>
        prev.map((row, rowIndex) =>
          rowIndex === index ? { ...row, score } : row,
        ),
      ),
    [],
  )

  const resetForm = useCallback(() => {
    setWinner('')
    setRows([createRow(isNumeric)])
  }, [isNumeric])

  return {
    rows,
    winner,
    selectedPlayers,
    isValid,
    addRow,
    removeRow,
    updatePlayer,
    updateScore,
    setWinner,
    resetForm,
  }
}
