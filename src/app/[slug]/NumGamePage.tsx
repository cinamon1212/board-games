'use client'

import { useMemo } from 'react'
import { LineWrapper, PageWrapper } from './styles'

import { Line } from 'react-chartjs-2'

import { GameButton, Table } from '@/components'
import { getTransformedDataFromNumGames } from '@/helpers'

import { NumGamePageProps } from './types'

import { useChartData, useChartHighlight } from '@/hooks'

import { StatisticContainer } from './StatisticContainer'

export const NumGamePage = ({
  numGames,
  title,
  slug,
  playersById,
}: NumGamePageProps) => {
  // Мемоизация обязательна: новый gamesForChart на каждый рендер перерисовывал бы график по кругу
  const { gamesForChart, scoreStats, tableDataArr } = useMemo(
    () => getTransformedDataFromNumGames(numGames, playersById),
    [numGames, playersById],
  )

  const { highlightedId, options } = useChartHighlight()
  const chartData = useChartData(gamesForChart, highlightedId)

  return (
    <PageWrapper>
      <StatisticContainer
        tableDataArr={tableDataArr}
        title={title}
        scoreStats={scoreStats}
      />
      <GameButton title={title} slug={slug} />
      {gamesForChart && (
        <LineWrapper>
          <Line data={chartData} options={options} datasetIdKey='id' />
        </LineWrapper>
      )}
      <Table tableDataArr={tableDataArr} />
    </PageWrapper>
  )
}
