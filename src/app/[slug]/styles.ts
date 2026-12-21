import { BREAK_POINTS, COLORS } from '@/constants'
import { styled } from 'styled-components'

export const GameTitle = styled.h1`
  font-size: 32px;
  font-weight: 600;
  line-height: 1.2;
  margin: 0;

  @media (max-width: ${BREAK_POINTS.sm}) {
    font-size: 24px;
  }
`

/** Панель действий страницы игры: возврат на главную и добавление результата */
export const PageToolbar = styled.div`
  position: relative;
  z-index: 1;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  width: 100%;
`

export const PageWrapper = styled.div`
  width: 100%;
  min-height: 400px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  min-height: 100%;
  /* Внешние отступы задаёт AuthGuard: свои поверх них удваивали поля */
  gap: 32px;

  @media (min-width: ${BREAK_POINTS.md}) {
    gap: 48px;
  }
`

export const LineWrapper = styled.div`
  width: 100%;
  height: 70vh;

  @media (max-width: ${BREAK_POINTS.sm}) {
    height: 40vh;
  }
`
export const BarWrapper = styled.div`
  min-height: 70vh;
  height: 70vh;
  width: 100%;
`
/** Шапка: название игры и под ним карточки трёх лучших */
export const StatisticWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 100%;
`

export const EmptyResultsCard = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 48px 24px;
  border: 1px dashed ${COLORS.border};
  border-radius: 14px;
  text-align: center;
`

export const EmptyResultsTitle = styled.h2`
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: ${COLORS.text};
`

export const EmptyResultsText = styled.p`
  margin: 0;
  max-width: 360px;
  font-size: 14px;
  color: ${COLORS.muted};
`
