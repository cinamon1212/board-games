'use client'

import { useMemo } from 'react'

import { Select } from '../Select'
import { BooleanInput } from '../BooleanInput'
import { NumericInput } from '../NumericInput'

import { Field, FieldLabel, PlayerRow, RemovePlayerButton } from './styles'
import { PlayerFormRowProps } from './types'

export const PlayerFormRow = ({
  index,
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
        <FieldLabel htmlFor={`player-${index}`}>Игрок</FieldLabel>

        <Select
          value={row.player}
          onChange={(value) => onUpdatePlayer(index, value)}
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
          <FieldLabel htmlFor={`score-${index}`}>Результат</FieldLabel>

          <NumericInput
            id={`score-${index}`}
            type='number'
            inputMode='numeric'
            placeholder='0'
            value={row.score ?? ''}
            onChange={(e) => onUpdateScore(index, e.target.value)}
            disabled={isSubmitting}
          />
        </Field>
      )}

      <RemovePlayerButton
        type='button'
        onClick={() => onRemove(index)}
        disabled={isSubmitting}
      >
        Удалить
      </RemovePlayerButton>
    </PlayerRow>
  )
}
