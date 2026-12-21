'use client'

import React from 'react'
import { AuthForm } from '../../components'

export default function RegistrationPage() {
  return (
    <AuthForm
      mode='registration'
      title='Регистрация'
      submitText='Зарегистрироваться'
      limitText='Вы превысили количество попыток. Попробуйте позже.'
    />
  )
}
