import { styled } from 'styled-components'

import { BREAK_POINTS } from '@/constants'

export const HeroWrapper = styled.section`
  position: relative;
  overflow: hidden;
  width: 100%;
  height: 440px;

  @media (min-width: ${BREAK_POINTS.md}) {
    height: 500px;
  }
`

export const HeroCarouselLayer = styled.div`
  position: absolute;
  inset: 0;
  /* Кольцо в перспективе высотой около 870px: масштаб подобран, чтобы оно целиком влезло в обложку */
  transform: scale(0.48);

  @media (min-width: ${BREAK_POINTS.md}) {
    transform: scale(0.55);
  }
`

/** Слой с заголовком и поиском: курсор ловят только поле и иконки, остальное пропускает к карусели */
export const HeroContent = styled.div`
  position: absolute;
  inset: 0;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: -1;
    background: radial-gradient(
      ellipse 60% 50% at center,
      rgba(14, 13, 12, 0.95) 0%,
      rgba(14, 13, 12, 0.85) 45%,
      transparent 100%
    );
    transition: opacity 300ms ease;
  }

  /* Карточку под курсором за текстом не прячем: затемнение ослабевает */
  ${HeroWrapper}:has(a:hover) &::before {
    opacity: 0.4;
  }

  input,
  img {
    pointer-events: auto;
  }
`
