import { HOME_CAROUSEL_INTERACTIVE } from '@/constants'
import { Games } from '@/types'

import { Header } from '../Header'
import { HomeCarousel } from '../HomeCarousel'

import { HeroCarouselLayer, HeroContent, HeroWrapper } from './styles'

type HomeHeroProps = {
  games: Games
  inputValue: string
  setInputValue: React.Dispatch<React.SetStateAction<string>>
}

/** Первый экран главной: приглушённая карусель, поверх неё заголовок и поиск */
export const HomeHero = ({
  games,
  inputValue,
  setInputValue,
}: HomeHeroProps) => (
  <HeroWrapper>
    <HeroCarouselLayer>
      <HomeCarousel games={games} interactive={HOME_CAROUSEL_INTERACTIVE} />
    </HeroCarouselLayer>
    <HeroContent>
      <Header inputValue={inputValue} setInputValue={setInputValue} />
    </HeroContent>
  </HeroWrapper>
)
