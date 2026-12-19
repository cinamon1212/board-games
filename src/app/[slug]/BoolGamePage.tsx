'use client'

import { useMemo } from 'react'

import { BoolGamePageProps } from './types'

import { BarWrapper, PageWrapper } from './styles'

import { getTransformedDataFromBoolGames } from '@/helpers'

import { Bar } from 'react-chartjs-2'

import { BAR_OPTIONS } from '@/constants'
import { GameButton } from '@/components'

import { StatisticContainer } from './StatisticContainer'

export const BoolGamePage = ({
  boolGames,
  title,
  slug,
  playersById,
}: BoolGamePageProps) => {
  const { data, tableDataArr } = useMemo(
    () => getTransformedDataFromBoolGames(boolGames, playersById),
    [boolGames, playersById],
  )

  return (
    <PageWrapper>
      <StatisticContainer tableDataArr={tableDataArr} title={title} />
      <GameButton title={title} slug={slug} isBoolean />
      <BarWrapper>
        <Bar data={data} options={BAR_OPTIONS} />
      </BarWrapper>
    </PageWrapper>
  )
}
