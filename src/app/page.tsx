'use client'

import React, { useCallback, useMemo } from 'react'
import { useSelector } from 'react-redux'

import {
  GamesList,
  NotFound,
  HomeHero,
  AuthGuard,
  Loader,
  LogoutButton,
} from '@/components'

import {
  selectGames,
  selectGamesLoading,
  selectSearchQuery,
  setSearchQuery,
  useAppDispatch,
} from '@/store'
import { sortGamesByCount, filterGamesByTitle } from '@/helpers'
import { useDebounce } from '@/hooks'
import { Games } from '@/types'

const Home = () => {
  const dispatch = useAppDispatch()
  // Запрос в сторе: сохраняется при переходе на страницу игры и обратно
  const inputValue = useSelector(selectSearchQuery)
  const setInputValue = useCallback(
    (value: string) => dispatch(setSearchQuery(value)),
    [dispatch],
  )

  // Получаем игры из Redux (Firebase) - стабильный мемоизированный селектор
  const baseGames = useSelector(selectGames)
  const loading = useSelector(selectGamesLoading)

  const debouncedValue = useDebounce<string>(inputValue, 300)

  // Сортируем игры по количеству результатов (сначала с результатами)
  const sortedGames: Games = useMemo(() => {
    if (!Array.isArray(baseGames)) {
      console.warn('[Home] baseGames is not an array:', baseGames)
      return []
    }
    return sortGamesByCount(baseGames)
  }, [baseGames])

  // Фильтруем по поисковому запросу
  const games: Games = useMemo(() => {
    if (!Array.isArray(sortedGames)) {
      return []
    }
    return filterGamesByTitle(sortedGames, debouncedValue)
  }, [sortedGames, debouncedValue])

  // Карусель всегда по полному списку (поиск не влияет на неё)
  const carouselGames = useMemo(() => {
    return sortedGames.slice(0, 15)
  }, [sortedGames])

  // Показываем лоадер пока данные загружаются
  if (loading) {
    return (
      <AuthGuard>
        <Loader label='Загрузка игр' />
      </AuthGuard>
    )
  }

  return (
    <AuthGuard>
      <LogoutButton />

      <HomeHero
        games={carouselGames}
        inputValue={inputValue}
        setInputValue={setInputValue}
      />

      {Array.isArray(games) && games.length > 0 ? (
        <GamesList games={games} />
      ) : (
        <NotFound />
      )}
    </AuthGuard>
  )
}

export default Home
