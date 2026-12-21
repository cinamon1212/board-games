'use client'

import { useEffect } from 'react'
import { useSelector } from 'react-redux'

import { DB_PATHS } from '@/constants'
import { normalizeGames, normalizePlayers, readCachedNode } from '@/helpers'
import {
  fetchGames,
  fetchPlayers,
  selectAuthInitialized,
  setGames,
  setMessage,
  setPlayers,
  useAppDispatch,
} from '@/store'
import type { RootState } from '@/store'

/**
 * Сразу показывает данные прошлого визита из кэша, затем один раз загружает свежие.
 * Ошибка показывается тостом без повтора (иначе бесконечные запросы при Permission denied).
 */
export function ResultsInitializer() {
  const dispatch = useAppDispatch()
  const authInitialized = useSelector(selectAuthInitialized)
  const uid = useSelector((state: RootState) => state.auth.user?.uid ?? null)

  useEffect(() => {
    if (!authInitialized || !uid) return

    const showError = (message: unknown) => {
      if (typeof message === 'string') {
        dispatch(setMessage({ type: 'danger', value: message }))
      }
    }

    const cachedGames = normalizeGames(
      readCachedNode(uid, DB_PATHS.booleanResults),
      readCachedNode(uid, DB_PATHS.numericResults),
    )
    const cachedPlayers = normalizePlayers(
      readCachedNode(uid, DB_PATHS.players),
    )

    // Игры без игроков показывать нельзя: вместо имён были бы id
    if (cachedGames.length && Object.keys(cachedPlayers).length) {
      dispatch(setPlayers(cachedPlayers))
      dispatch(setGames(cachedGames))
    }

    dispatch(fetchGames()).unwrap().catch(showError)
    dispatch(fetchPlayers()).unwrap().catch(showError)
  }, [authInitialized, uid, dispatch])

  return null
}
