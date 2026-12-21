'use client'

import { useMemo } from 'react'

import { BoolGamePageProps } from './types'

import { BarWrapper, PageWrapper } from './styles'

import { getTransformedDataFromBoolGames } from '@/helpers'

import { Bar } from 'react-chartjs-2'

import { BAR_OPTIONS } from '@/constants'

import { StatisticContainer } from './StatisticContainer'

export const BoolGamePage = ({
  boolGames,
  title,
  playersById,
}: BoolGamePageProps) => {
  const { data, tableDataArr } = useMemo(
    () => getTransformedDataFromBoolGames(boolGames, playersById),
    [boolGames, playersById],
  )

  return (
    <PageWrapper>
      <StatisticContainer tableDataArr={tableDataArr} title={title} />
      <BarWrapper>
        <Bar data={data} options={BAR_OPTIONS} />
      </BarWrapper>
    </PageWrapper>
  )
}
