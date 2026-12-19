'use client'

import React, { useState, useMemo } from 'react'
import { useSelector } from 'react-redux'

import {
  GamesList,
  NotFound,
  HomeCarousel,
  Header,
  AuthGuard,
  Loader,
  LogoutButton,
} from '@/components'

import { RadialBackground } from './styles'
import { selectGames, selectGamesLoading } from '@/store'
import { sortGamesByCount, filterGamesByTitle } from '@/helpers'
import { useDebounce } from '@/hooks'
import { Games } from '@/types'

const Home = () => {
  const [inputValue, setInputValue] = useState('')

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
        <RadialBackground $top={'-50px'} $left={'-30%'} />
        <Loader label='Загрузка игр' />
        <RadialBackground $bottom={'-50px'} $right={'-30%'} />
      </AuthGuard>
    )
  }

  return (
    <AuthGuard>
      <RadialBackground $top={'-50px'} $left={'-30%'} />

      <LogoutButton />

      <HomeCarousel games={carouselGames} />

      <Header inputValue={inputValue} setInputValue={setInputValue} />

      {Array.isArray(games) && games.length > 0 ? (
        <GamesList games={games} />
      ) : (
        <NotFound />
      )}

      <RadialBackground $bottom={'-50px'} $right={'-30%'} />
    </AuthGuard>
  )
}

export default Home
