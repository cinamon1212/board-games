'use client'

import { COLORS } from '@/constants'
import { PlayerId } from '@/types'

type BooleanInputProps = {
  name: string
  value: PlayerId
  checked: boolean
  onChange: (value: PlayerId) => void
  disabled?: boolean
}

export const BooleanInput = ({
  name,
  value,
  checked,
  onChange,
  disabled,
}: BooleanInputProps) => {
  return (
    <input
      type='radio'
      name={name}
      value={value}
      checked={checked}
      onChange={(e) => onChange(e.target.value)}
      disabled={disabled}
      style={{
        marginTop: '15px',
        width: '20px',
        height: '20px',
        accentColor: COLORS.accent,
        cursor: disabled ? 'not-allowed' : 'pointer',
      }}
    />
  )
}
