'use client'

import React from 'react'
import { useAuthForm } from '@/hooks'
import { AuthTabs } from './AuthTabs'
import { AuthPage, FormCard, FormControl, FormTitle, LimitText } from './styles'
import { Input, ButtonTinted } from '@/app/styles'
import { AuthMode } from '@/types'

interface AuthFormProps {
  title: string
  submitText: string
  limitText: string
  mode: AuthMode
}

export const AuthForm: React.FC<AuthFormProps> = ({
  title,
  submitText,
  limitText,
  mode,
}) => {
  const { register, errors, onSubmit, isSubmitting, isTooManyAttempts } =
    useAuthForm(mode)

  return (
    <AuthPage>
      <FormCard onSubmit={onSubmit}>
        <FormTitle>{title}</FormTitle>
        <AuthTabs mode={mode} />

        <FormControl $invalid={!!errors.email}>
          <label htmlFor={`${mode}-email`}>Email</label>
          <Input
            id={`${mode}-email`}
            type='email'
            autoComplete='email'
            placeholder='name@mail.ru'
            {...register('email')}
          />
          {errors.email && <small>{errors.email.message}</small>}
        </FormControl>

        <FormControl $invalid={!!errors.password}>
          <label htmlFor={`${mode}-password`}>Пароль</label>
          <Input
            id={`${mode}-password`}
            type='password'
            autoComplete={
              mode === 'login' ? 'current-password' : 'new-password'
            }
            {...register('password')}
          />
          {errors.password && <small>{errors.password.message}</small>}
        </FormControl>

        <ButtonTinted
          type='submit'
          disabled={isSubmitting || isTooManyAttempts}
        >
          {submitText}
        </ButtonTinted>

        {isTooManyAttempts && <LimitText>{limitText}</LimitText>}
      </FormCard>
    </AuthPage>
  )
}
