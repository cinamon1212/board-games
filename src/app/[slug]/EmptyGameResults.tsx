import {
  EmptyResultsCard,
  EmptyResultsText,
  EmptyResultsTitle,
  GameTitle,
  StatisticWrapper,
} from './styles'

type EmptyGameResultsProps = {
  title: string
}

/** Заглушка игры без партий: вместо призёров, графика и таблицы */
export const EmptyGameResults = ({ title }: EmptyGameResultsProps) => (
  <StatisticWrapper>
    <GameTitle>{title}</GameTitle>
    <EmptyResultsCard>
      <EmptyResultsTitle>Партий пока нет</EmptyResultsTitle>
      <EmptyResultsText>
        Призёры, график и таблица появятся после первого добавленного
        результата.
      </EmptyResultsText>
    </EmptyResultsCard>
  </StatisticWrapper>
)
