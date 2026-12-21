'use client'

import { PlayerId } from '@/types'

import { CrownOutlineIcon } from '../Icons'

import { HiddenRadio, HiddenText, WinnerToggle } from './styles'

type BooleanInputProps = {
  name: string
  value: PlayerId
  checked: boolean
  onChange: (value: PlayerId) => void
  disabled?: boolean
}

/** Выбор победителя строки: радиокнопка группы в виде квадратной кнопки-короны */
export const BooleanInput = ({
  name,
  value,
  checked,
  onChange,
  disabled,
}: BooleanInputProps) => (
  <WinnerToggle
    $checked={checked}
    $disabled={disabled}
    title={checked ? 'Победитель' : 'Отметить победителем'}
  >
    <HiddenRadio
      type='radio'
      name={name}
      value={value}
      checked={checked}
      onChange={(e) => onChange(e.target.value)}
      disabled={disabled}
    />
    <CrownOutlineIcon />
    <HiddenText>Победитель</HiddenText>
  </WinnerToggle>
)
