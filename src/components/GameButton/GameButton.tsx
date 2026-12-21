'use client'

import { FormEvent, useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { useSelector } from 'react-redux'

import { useAdmin } from '@/hooks'
import { BooleanResultValue, NumericResultValue } from '@/types'
import {
  useAppDispatch,
  setMessage,
  saveGameResult,
  selectPlayersById,
} from '@/store'
import { ButtonPrimary, ButtonTinted } from '@/app/styles'
import { GAME_RESULT_MESSAGES } from '@/constants'

import {
  buildBooleanResults,
  buildNumericResults,
  getErrorMessage,
} from './helpers'
import { PlayerFormRow } from './PlayerFormRow'
import {
  AddPlayerButton,
  ButtonDescription,
  CloseButton,
  FieldGroup,
  FormActions,
  FormContent,
  FormHeader,
  FormSubtitle,
  FormTitle,
  ModalCard,
  ModalOverlay,
} from './styles'
import { useGameResultForm } from './useGameResultForm'

type GameButtonProps = {
  title: string
  slug: string
  isBoolean?: boolean
  /** compact — в одном ряду со второстепенными кнопками (панель страницы игры) */
  size?: 'default' | 'compact'
}

export const GameButton = ({
  title,
  slug,
  isBoolean,
  size = 'default',
}: GameButtonProps) => {
  const dispatch = useAppDispatch()
  const { isAdmin, isLoading, user } = useAdmin()
  const playersById = useSelector(selectPlayersById)

  const [isOpen, setIsOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const {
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
  } = useGameResultForm(isBoolean)

  const hasFreePlayers = rows.length < Object.keys(playersById).length

  // Блокируем скролл и закрываем по Esc, пока модалка открыта
  useEffect(() => {
    if (!isOpen) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !isSubmitting) setIsOpen(false)
    }
    window.addEventListener('keydown', handleEscape)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleEscape)
    }
  }, [isOpen, isSubmitting])

  const closeModal = () => {
    if (isSubmitting) return
    setIsOpen(false)
  }

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    if (!user || !isValid) return

    setIsSubmitting(true)
    try {
      const results: NumericResultValue | BooleanResultValue = isBoolean
        ? buildBooleanResults(rows, winner)
        : buildNumericResults(rows)

      await dispatch(
        saveGameResult({
          slug,
          isBoolean: !!isBoolean,
          results,
        }),
      ).unwrap()

      dispatch(
        setMessage({
          type: 'success',
          value: GAME_RESULT_MESSAGES.saved,
        }),
      )

      resetForm()
      setIsOpen(false)
    } catch (error) {
      dispatch(
        setMessage({
          type: 'danger',
          value: getErrorMessage(error),
        }),
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isLoading || !user || !isAdmin) return null

  return (
    <>
      <ButtonTinted
        type='button'
        $size={size}
        onClick={() => setIsOpen(true)}
        aria-haspopup='dialog'
        aria-expanded={isOpen}
      >
        <span aria-hidden>+</span>
        Добавить результат
      </ButtonTinted>

      {isOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <ModalOverlay onClick={closeModal}>
            <ModalCard onClick={(e) => e.stopPropagation()}>
              <FormHeader>
                <div>
                  <FormTitle>{title}</FormTitle>
                  <FormSubtitle>
                    {isBoolean
                      ? 'Добавьте игроков и выберите одного победителя.'
                      : 'Добавьте игроков и укажите их числовые результаты.'}
                  </FormSubtitle>
                </div>

                <CloseButton
                  type='button'
                  onClick={closeModal}
                  disabled={isSubmitting}
                  aria-label='Закрыть окно'
                >
                  ×
                </CloseButton>
              </FormHeader>

              <FormContent onSubmit={handleSubmit}>
                <FieldGroup>
                  {rows.map((row) => (
                    <PlayerFormRow
                      key={row.id}
                      row={row}
                      title={title}
                      isBoolean={isBoolean}
                      isSubmitting={isSubmitting}
                      winner={winner}
                      playersById={playersById}
                      selectedPlayers={selectedPlayers}
                      onUpdatePlayer={updatePlayer}
                      onUpdateScore={updateScore}
                      onRemove={removeRow}
                      onSetWinner={setWinner}
                    />
                  ))}

                  <AddPlayerButton
                    type='button'
                    onClick={addRow}
                    disabled={isSubmitting || !hasFreePlayers}
                  >
                    Добавить игрока
                  </AddPlayerButton>

                  <ButtonDescription>
                    Список игроков общий для всех игр, одного игрока нельзя
                    добавить дважды.
                    {isBoolean &&
                      ' Выберите одного победителя из добавленных игроков.'}
                  </ButtonDescription>
                </FieldGroup>

                <FormActions>
                  <ButtonPrimary
                    type='submit'
                    disabled={isSubmitting || !isValid}
                  >
                    {isSubmitting ? 'Сохраняем...' : 'Добавить результат'}
                  </ButtonPrimary>
                </FormActions>
              </FormContent>
            </ModalCard>
          </ModalOverlay>,
          document.body,
        )}
    </>
  )
}
