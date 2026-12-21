import { styled } from 'styled-components'

import { Input } from '@/app/styles'
import { COLORS } from '@/constants'

export const NumericInputWrapper = styled.div`
  position: relative;
  width: 100%;
`

/** Системные стрелки не красятся под тему: прячем их, вместо них свои кнопки */
export const NumericField = styled(Input)`
  padding-right: 36px;
  appearance: textfield;

  &::-webkit-inner-spin-button,
  &::-webkit-outer-spin-button {
    appearance: none;
    margin: 0;
  }
`

export const StepperButtons = styled.div`
  position: absolute;
  top: 5px;
  right: 5px;
  bottom: 5px;
  display: flex;
  flex-direction: column;
  width: 24px;
  overflow: hidden;
  border-radius: 9px;
  background: ${COLORS.surfaceHover};
`

export const StepperButton = styled.button`
  display: flex;
  flex: 1;
  align-items: center;
  justify-content: center;
  padding: 0;
  border: none;
  background: transparent;
  color: ${COLORS.muted};
  cursor: pointer;
  transition:
    background 200ms ease,
    color 200ms ease;

  &:hover:not(:disabled) {
    background: rgba(242, 153, 74, 0.16);
    color: ${COLORS.accentText};
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  svg {
    width: 10px;
    height: 10px;
  }
`
