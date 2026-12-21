'use client'

import { useMemo } from 'react'
import { LineWrapper, PageWrapper } from './styles'

import { Line } from 'react-chartjs-2'

import { Table } from '@/components'
import {
  createReferenceLinesPlugin,
  getReferenceLines,
  getTransformedDataFromNumGames,
} from '@/helpers'

import { NumGamePageProps } from './types'

import { useChartData, useChartHighlight } from '@/hooks'

import { StatisticContainer } from './StatisticContainer'

export const NumGamePage = ({
  numGames,
  title,
  playersById,
}: NumGamePageProps) => {
  // Мемоизация обязательна: новый gamesForChart на каждый рендер перерисовывал бы график по кругу
  const { gamesForChart, scoreStats, tableDataArr } = useMemo(
    () => getTransformedDataFromNumGames(numGames, playersById),
    [numGames, playersById],
  )

  const { highlightedId, options } = useChartHighlight()
  const chartData = useChartData(gamesForChart, highlightedId)
  const referenceLinesPlugins = useMemo(
    () => [createReferenceLinesPlugin(getReferenceLines(scoreStats))],
    [scoreStats],
  )

  return (
    <PageWrapper>
      <StatisticContainer tableDataArr={tableDataArr} title={title} />
      {gamesForChart && (
        <LineWrapper>
          <Line
            data={chartData}
            options={options}
            plugins={referenceLinesPlugins}
            datasetIdKey='id'
          />
        </LineWrapper>
      )}
      <Table tableDataArr={tableDataArr} />
    </PageWrapper>
  )
}
