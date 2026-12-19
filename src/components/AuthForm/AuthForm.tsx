'use client'

import React from 'react'
import { useAuthForm } from '@/hooks'
import { FormCard, FormControl, FormTitle, LimitText } from './styles'
import { Input, ButtonPrimary } from '@/app/styles'
import { AuthMode } from '@/types'

interface AuthFormProps {
  title: string
  submitText: string
  limitText: string
  mode: AuthMode
  children?: React.ReactNode
}

export const AuthForm: React.FC<AuthFormProps> = ({
  title,
  submitText,
  limitText,
  mode,
  children,
}) => {
  const { register, errors, onSubmit, isSubmitting, isTooManyAttempts } =
    useAuthForm(mode)

  return (
    <FormCard onSubmit={onSubmit}>
      <FormTitle>{title}</FormTitle>

      <FormControl $invalid={!!errors.email}>
        <label htmlFor={`${mode}-email`}>Email</label>
        <Input
          id={`${mode}-email`}
          type='email'
          autoComplete='email'
          placeholder='Email'
          {...register('email')}
        />
        {errors.email && <small>{errors.email.message}</small>}
      </FormControl>

      <FormControl $invalid={!!errors.password}>
        <label htmlFor={`${mode}-password`}>Пароль</label>
        <Input
          id={`${mode}-password`}
          type='password'
          autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
          placeholder='Пароль'
          {...register('password')}
        />
        {errors.password && <small>{errors.password.message}</small>}
      </FormControl>

      <ButtonPrimary type='submit' disabled={isSubmitting || isTooManyAttempts}>
        {submitText}
      </ButtonPrimary>

      {children}

      {isTooManyAttempts && <LimitText>{limitText}</LimitText>}
    </FormCard>
  )
}
