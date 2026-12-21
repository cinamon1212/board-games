import { BREAK_POINTS, COLORS, CROWN_ICON_COLORS } from '@/constants'
import { styled } from 'styled-components'

export const TopThreeContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  width: 100%;

  /* На планшете и телефоне три колонки слишком узкие: карточки встают списком */
  @media (max-width: ${BREAK_POINTS.md}) {
    grid-template-columns: minmax(0, 1fr);
    gap: 8px;
  }
`

export const PlaceCard = styled.div<{ $position: number }>`
  display: flex;
  align-items: center;
  gap: 14px;
  min-width: 0;
  padding: 14px 16px;
  border-radius: 14px;
  background: ${COLORS.surface};
  border: 1px solid
    ${({ $position }) =>
      $position === 1 ? 'rgba(242, 153, 74, 0.55)' : COLORS.border};

  @media (max-width: ${BREAK_POINTS.md}) {
    gap: 12px;
    padding: 10px 14px;
  }
`

/** Кольцо цвета места вокруг цвета игрока */
export const AvatarRing = styled.div<{ $position: number }>`
  flex: 0 0 auto;
  width: 52px;
  height: 52px;
  padding: 4px;

  @media (max-width: ${BREAK_POINTS.md}) {
    width: 44px;
    height: 44px;
    padding: 3px;
  }
  border-radius: 50%;
  background: ${({ $position }) =>
    `linear-gradient(135deg, ${CROWN_ICON_COLORS[$position].startColor}, ${CROWN_ICON_COLORS[$position].stopColor})`};
`

export const Avatar = styled.div<{ $background: string }>`
  width: 100%;
  height: 100%;
  border-radius: 50%;
  border: 2px solid ${COLORS.surface};
  background: ${({ $background }) => $background};
`

export const PlaceInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`

/** Длинное парное имя переносится внутри карточки, не больше двух строк */
export const PlayerName = styled.span`
  color: ${COLORS.text};
  font-size: 16px;
  font-weight: 600;
  line-height: 1.3;
  overflow-wrap: break-word;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
`

/** Подпись переносится целыми частями: «1 место» и «· среднее 56» */
export const PlaceCaption = styled.span`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  column-gap: 4px;
  color: ${COLORS.muted};
  font-size: 13px;
`

export const CaptionPart = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  white-space: nowrap;
`

/** Корона места рядом с подписью «N место» */
export const CrownContainer = styled.span`
  display: inline-flex;
  flex: 0 0 auto;
`
