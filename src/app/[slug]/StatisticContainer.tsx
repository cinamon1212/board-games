import { GameTitle, StatisticWrapper } from './styles'

import { Tops } from '@/components'
import { StatisticContainerProps } from './types'

export const StatisticContainer = ({
  title,
  tableDataArr,
}: StatisticContainerProps) => (
  <StatisticWrapper>
    <GameTitle>{title}</GameTitle>
    <Tops tableDataArr={tableDataArr} />
  </StatisticWrapper>
)
