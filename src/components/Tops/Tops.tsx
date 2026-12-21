import { getColorOrGradient } from '@/helpers'
import { TableProps } from '../Table/types'
import { CrownIcon } from './CrownIcon'

import {
  Avatar,
  AvatarRing,
  CaptionPart,
  PlaceCard,
  PlaceCaption,
  PlaceInfo,
  PlayerName,
  TopThreeContainer,
} from './styles'

export const Tops = ({ tableDataArr }: TableProps) => {
  const topThree = tableDataArr.slice(0, 3)

  return (
    <TopThreeContainer>
      {topThree.map(({ id, color, name, avg, winRate }, index) => {
        const position = index + 1
        const { color: colorOrGradient } = getColorOrGradient(color)

        return (
          <PlaceCard key={id ?? name} $position={position}>
            <AvatarRing $position={position}>
              <Avatar $background={colorOrGradient} />
            </AvatarRing>
            <PlaceInfo>
              <PlayerName title={name}>{name}</PlayerName>
              <PlaceCaption>
                <CaptionPart>
                  <CrownIcon position={position} />
                  {position} место
                </CaptionPart>
                <CaptionPart>
                  · {avg === undefined ? `${winRate} побед` : `среднее ${avg}`}
                </CaptionPart>
              </PlaceCaption>
            </PlaceInfo>
          </PlaceCard>
        )
      })}
    </TopThreeContainer>
  )
}
