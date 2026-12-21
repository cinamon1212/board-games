import { styled } from 'styled-components'

import { BREAK_POINTS, COLORS } from '@/constants'

export const SliderWrapper = styled.div`
  width: 100%;
  height: 100%;
  text-align: center;
  position: relative;
`

export const Slider = styled.div`
  position: absolute;
  width: 200px;
  height: 250px;
  /* Из-за наклона rotateX кольцо видно от −185px до +685px от центра: поднимаем, чтобы оно было по центру */
  top: calc(50% - 125px - 250px);
  left: calc(50% - 100px);
  transform-style: preserve-3d;
  transform: perspective(1000px);
  /* Сама рамка кольца стоит в его центре и закрывала бы задние карточки: курсор ловят только карточки */
  pointer-events: none;
  animation: homeAnimation 20s linear infinite;

  &:hover {
    animation-play-state: paused;
  }

  @media (prefers-reduced-motion: reduce) {
    animation-play-state: paused;
  }
`
type ItemSliderProps = {
  $position: number
  $quantity: number
  $interactive: boolean
}

export const ItemSlider = styled.div<ItemSliderProps>`
  position: absolute;
  inset: 0 0 0 0;
  transform: ${({ $position, $quantity }) =>
      `rotateY(calc((${$position} - 1) * (360 / ${$quantity}) * 1deg))`}
    translateZ(600px);
  overflow: hidden;
  border-radius: 12px;
  /* Карусель — фон обложки: карточки приглушены, под курсором — яркая, остальные темнеют сильнее */
  pointer-events: ${({ $interactive }) => ($interactive ? 'auto' : 'none')};
  filter: brightness(0.5);
  transition:
    filter 300ms ease,
    box-shadow 300ms ease;

  ${Slider}:hover &:not(:hover) {
    filter: brightness(0.3);
  }

  &:hover {
    filter: brightness(1.05);
    box-shadow: 0 0 0 3px ${COLORS.accent};
  }

  /* На телефоне карусель — только декор: тапы по ней не открывают игру */
  @media (max-width: ${BREAK_POINTS.md}) {
    pointer-events: none;
  }

  a {
    display: block;
    width: 100%;
    height: 100%;
  }
`

export const ItemSliderImg = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;
  cursor: pointer;

  &:hover {
    transform: scale(1.15);
  }
`
