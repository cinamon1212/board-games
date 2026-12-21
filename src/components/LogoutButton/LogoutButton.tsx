'use client'

import { useState } from 'react'

import { AUTH_REQUEST_ERRORS } from '@/constants'
import { logout, setMessage, useAppDispatch } from '@/store'

import { LogoutButtonStyled } from './styles'

/** Выход из аккаунта; на страницу входа после него переводит AuthGuard */
export const LogoutButton = () => {
  const dispatch = useAppDispatch()
  const [isPending, setIsPending] = useState(false)

  const handleLogout = async () => {
    setIsPending(true)
    try {
      await dispatch(logout()).unwrap()
    } catch {
      dispatch(
        setMessage({ type: 'danger', value: AUTH_REQUEST_ERRORS.logoutFailed }),
      )
    } finally {
      setIsPending(false)
    }
  }

  return (
    <LogoutButtonStyled
      type='button'
      onClick={handleLogout}
      disabled={isPending}
    >
      Выйти
    </LogoutButtonStyled>
  )
}
