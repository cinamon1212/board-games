'use client'

import { useMemo } from 'react'

import { Select } from '../Select'
import { BooleanInput } from '../BooleanInput'
import { NumericInput } from '../NumericInput'

import { Field, FieldLabel, PlayerRow, RemovePlayerButton } from './styles'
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
        <Field>
          <FieldLabel>Победитель</FieldLabel>
          <BooleanInput
            name={`winner-${title}`}
            value={row.player}
            checked={winner === row.player}
            onChange={(value) => onSetWinner(value)}
            disabled={isSubmitting || !row.player}
          />
        </Field>
      ) : (
        <Field>
          <FieldLabel htmlFor={`score-${row.id}`}>Результат</FieldLabel>

          <NumericInput
            id={`score-${row.id}`}
            type='number'
            inputMode='numeric'
            placeholder='0'
            value={row.score ?? ''}
            onChange={(e) => onUpdateScore(row.id, e.target.value)}
            disabled={isSubmitting}
          />
        </Field>
      )}

      <RemovePlayerButton
        type='button'
        onClick={() => onRemove(row.id)}
        disabled={isSubmitting}
      >
        Удалить
      </RemovePlayerButton>
    </PlayerRow>
  )
}
