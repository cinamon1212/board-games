'use client'

import { useMemo } from 'react'

import { Select } from '../Select'
import { BooleanInput } from '../BooleanInput'
import { NumericInput } from '../NumericInput'
import { TrashIcon } from '../Icons'

import {
  Field,
  FieldLabel,
  PlayerRow,
  ScoreField,
  RemovePlayerButton,
} from './styles'
import { PlayerFormRowProps } from './types'

export const PlayerFormRow = ({
  row,
  title,
  isBoolean,
  isSubmitting,
  winner,
  playersById,
  selectedPlayers,
  onUpdatePlayer,
  onUpdateScore,
  onRemove,
  onSetWinner,
}: PlayerFormRowProps) => {
  const options = useMemo(() => {
    const taken = new Set(selectedPlayers)
    return Object.values(playersById)
      .filter(({ id }) => id === row.player || !taken.has(id))
      .map(({ id, name }) => ({ value: id, label: name }))
      .toSorted((a, b) => a.label.localeCompare(b.label, 'ru'))
  }, [playersById, selectedPlayers, row.player])

  return (
    <PlayerRow>
      <Field>
        <FieldLabel htmlFor={`player-${row.id}`}>Игрок</FieldLabel>

        <Select
          inputId={`player-${row.id}`}
          value={row.player}
          onChange={(value) => onUpdatePlayer(row.id, value)}
          isDisabled={isSubmitting}
          options={options}
        />
      </Field>

      {isBoolean ? (
        <BooleanInput
          name={`winner-${title}`}
          value={row.player}
          // Пока игрок не выбран, его id и пустой победитель оба '' — это не победа
          checked={!!row.player && winner === row.player}
          onChange={(value) => onSetWinner(value)}
          disabled={isSubmitting || !row.player}
        />
      ) : (
        <ScoreField>
          <FieldLabel htmlFor={`score-${row.id}`}>Результат</FieldLabel>

          <NumericInput
            id={`score-${row.id}`}
            type='number'
            inputMode='numeric'
            placeholder='—'
            value={row.score ?? ''}
            onChange={(e) => onUpdateScore(row.id, e.target.value)}
            disabled={isSubmitting}
          />
        </ScoreField>
      )}

      <RemovePlayerButton
        type='button'
        onClick={() => onRemove(row.id)}
        disabled={isSubmitting}
        aria-label='Удалить игрока'
        title='Удалить игрока'
      >
        <TrashIcon />
      </RemovePlayerButton>
    </PlayerRow>
  )
}
