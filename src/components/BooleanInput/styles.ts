import { styled } from 'styled-components'

import { secondaryButtonStyles } from '@/app/styles'
import { COLORS } from '@/constants'

/** Квадратная кнопка-корона: внутри скрытая радиокнопка группы победителя */
export const WinnerToggle = styled.label<{
  $checked: boolean
  $disabled?: boolean
}>`
  ${secondaryButtonStyles}
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 41px;
  height: 41px;
  padding: 0;
  color: ${COLORS.muted};

  ${({ $checked }) =>
    $checked &&
    `
    &&& {
      border-color: rgba(242, 153, 74, 0.5);
      background: rgba(242, 153, 74, 0.16);
      color: ${COLORS.accentText};
    }
  `}

  ${({ $disabled }) =>
    $disabled &&
    `
    opacity: 0.6;
    cursor: not-allowed;
    pointer-events: none;
  `}

  &:has(input:focus-visible) {
    border-color: ${COLORS.accent};
  }
`

export const HiddenRadio = styled.input`
  position: absolute;
  width: 1px;
  height: 1px;
  opacity: 0;
  pointer-events: none;
`

export const HiddenText = styled.span`
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
`
