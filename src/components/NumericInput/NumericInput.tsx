'use client'

import { InputHTMLAttributes, useRef } from 'react'

import {
  NumericField,
  NumericInputWrapper,
  StepperButton,
  StepperButtons,
} from './styles'

type NumericInputProps = InputHTMLAttributes<HTMLInputElement>

const Chevron = ({ up }: { up?: boolean }) => (
  <svg viewBox='0 0 10 10' aria-hidden>
    <path
      d={up ? 'M2 6.5 5 3.5 8 6.5' : 'M2 3.5 5 6.5 8 3.5'}
      fill='none'
      stroke='currentColor'
      strokeWidth='1.6'
      strokeLinecap='round'
      strokeLinejoin='round'
    />
  </svg>
)

/** Числовое поле со стрелками в цветах темы вместо системных */
export const NumericInput = (props: NumericInputProps) => {
  const inputRef = useRef<HTMLInputElement>(null)

  const step = (direction: 1 | -1) => {
    const input = inputRef.current
    if (!input) return
    if (direction === 1) input.stepUp()
    else input.stepDown()
    // stepUp меняет значение в обход React: событие input доводит его до onChange
    input.dispatchEvent(new Event('input', { bubbles: true }))
  }

  return (
    <NumericInputWrapper>
      <NumericField {...props} type='number' ref={inputRef} />
      <StepperButtons>
        <StepperButton
          type='button'
          tabIndex={-1}
          aria-label='Увеличить'
          disabled={props.disabled}
          onClick={() => step(1)}
        >
          <Chevron up />
        </StepperButton>
        <StepperButton
          type='button'
          tabIndex={-1}
          aria-label='Уменьшить'
          disabled={props.disabled}
          onClick={() => step(-1)}
        >
          <Chevron />
        </StepperButton>
      </StepperButtons>
    </NumericInputWrapper>
  )
}
