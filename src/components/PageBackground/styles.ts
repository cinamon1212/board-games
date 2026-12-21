import { styled } from 'styled-components'

/** Обёртка всех страниц: пятна фона позиционируются от неё и обрезаются по краям */
export const PageBackgroundWrapper = styled.div`
  position: relative;
  min-height: 100dvh;
  overflow: clip;
`

type RadialSpotProps = {
  $placement: 'topLeft' | 'bottomRight'
}

/** Размытое тёплое пятно: левое верхнее и правое нижнее */
export const RadialSpot = styled.div<RadialSpotProps>`
  position: absolute;
  z-index: 0;
  width: 90%;
  height: 200px;
  background: radial-gradient(circle at center, #302101 0%, #1a1511 80%);
  filter: blur(100px);
  pointer-events: none;

  ${({ $placement }) =>
    $placement === 'topLeft'
      ? 'top: -50px; left: -30%;'
      : 'bottom: -50px; right: -30%;'}
`

/** Содержимое страницы поверх пятен */
export const PageContent = styled.div`
  position: relative;
  z-index: 1;
`
