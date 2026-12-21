import { css, styled } from 'styled-components'

import { ButtonTinted, secondaryButtonStyles } from '@/app/styles'
import { BREAK_POINTS, COLORS } from '@/constants'

/** Подпись колонки видна только у первой строки, у остальных остаётся для чтения с экрана */
const visuallyHidden = css`
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
`

export const ModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px 16px;
  background: rgba(7, 8, 12, 0.62);
  backdrop-filter: blur(14px);
`

/** Карточка в стиле формы входа: та же рамка, фон и скругление */
export const ModalCard = styled.div`
  width: min(100%, 560px);
  max-height: min(90vh, 760px);
  overflow: auto;
  padding: 24px;
  border: 1px solid ${COLORS.border};
  border-radius: 16px;
  background: ${COLORS.card};
  box-shadow: 0 24px 64px rgba(0, 0, 0, 0.45);
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }
`

export const FormHeader = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 20px;
`

export const FormTitle = styled.h3`
  font-size: 20px;
  font-weight: 700;
  color: ${COLORS.text};
`

export const FormSubtitle = styled.p`
  margin-top: 4px;
  font-size: 14px;
  color: ${COLORS.muted};
  line-height: 1.5;
`

/** Квадратная кнопка-иконка высотой с поле: закрыть окно, удалить игрока */
const iconButtonStyles = css`
  ${secondaryButtonStyles}
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 41px;
  height: 41px;
  padding: 0;
  color: ${COLORS.muted};

  &:hover:not(:disabled) {
    color: ${COLORS.text};
  }
`

export const CloseButton = styled.button`
  ${iconButtonStyles}
`

export const FormContent = styled.form`
  display: flex;
  flex-direction: column;
  gap: 20px;
`

export const FieldGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`

export const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
`

export const FieldLabel = styled.label`
  font-size: 13px;
  color: ${COLORS.label};
`

export const ScoreField = styled(Field)`
  width: 120px;

  @media (max-width: ${BREAK_POINTS.sm}) {
    width: 96px;
  }
`

export const AddPlayerButton = styled.button`
  ${secondaryButtonStyles}
  border-style: dashed;
  color: ${COLORS.accentText};
`

export const RemovePlayerButton = styled.button`
  ${iconButtonStyles}
`

/** Строка игрока: поле на всю ширину, справа компактные колонки одинаковой ширины во всех строках */
export const PlayerRow = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto auto;
  gap: 8px;
  align-items: end;

  &:not(:first-of-type) ${FieldLabel} {
    ${visuallyHidden}
  }
`

export const ButtonDescription = styled.p`
  font-size: 13px;
  color: ${COLORS.muted};
  line-height: 1.5;
`

export const SubmitButton = styled(ButtonTinted)`
  width: 100%;
`
