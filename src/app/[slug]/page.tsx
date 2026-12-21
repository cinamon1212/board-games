'use client'

import { useMemo } from 'react'
import { useSelector } from 'react-redux'

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  BarElement,
} from 'chart.js'

import { usePathname } from 'next/navigation'

import { getGameByPath, isBooleanScore, isNumericScore } from '@/helpers'
import {
  selectGames,
  selectGamesLoading,
  selectPlayersById,
  selectPlayersLoading,
} from '@/store'
import { AuthGuard, GameButton, HomeLink, Loader } from '@/components'

import { NumGamePage } from './NumGamePage'
import { BoolGamePage } from './BoolGamePage'
import { EmptyGameResults } from './EmptyGameResults'
import { PageToolbar } from './styles'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  BarElement,
)

const GameContent = () => {
  const path = usePathname()

  const allGames = useSelector(selectGames)
  const gamesLoading = useSelector(selectGamesLoading)
  const playersById = useSelector(selectPlayersById)
  const playersLoading = useSelector(selectPlayersLoading)

  const game = useMemo(() => getGameByPath(path, allGames), [allGames, path])

  // Партии чужого формата (битые записи в базе) отбрасываем, а не падаем на них
  const boolGames = useMemo(
    () => game?.games.filter(isBooleanScore) ?? [],
    [game],
  )
  const numGames = useMemo(
    () => game?.games.filter(isNumericScore) ?? [],
    [game],
  )

  // Без профилей вместо имён и цветов в статистике были бы id
  if (gamesLoading || playersLoading) {
    return (
      <>
        <PageToolbar>
          <HomeLink />
        </PageToolbar>
        <Loader label='Загрузка игры' />
      </>
    )
  }

  if (!game) {
    return (
      <>
        <PageToolbar>
          <HomeLink />
        </PageToolbar>
        <div>Игра не найдена</div>
      </>
    )
  }

  // Фильтр по параметрам партий (DropdownFilter) скрыт по решению автора: показываем все партии
  const { title, slug, isBoolean } = game

  const hasResults = isBoolean ? boolGames.length > 0 : numGames.length > 0

  const content = !hasResults ? (
    <EmptyGameResults title={title} />
  ) : isBoolean ? (
    <BoolGamePage
      boolGames={boolGames}
      title={title}
      playersById={playersById}
    />
  ) : (
    <NumGamePage title={title} numGames={numGames} playersById={playersById} />
  )

  return (
    <>
      <PageToolbar>
        <HomeLink />
        <GameButton title={title} slug={slug} isBoolean={isBoolean} />
      </PageToolbar>
      {content}
    </>
  )
}

// AuthGuard снаружи: иначе неавторизованный пользователь видел «Игра не найдена» вместо входа
const GamePage = () => (
  <AuthGuard>
    <GameContent />
  </AuthGuard>
)

export default GamePage
