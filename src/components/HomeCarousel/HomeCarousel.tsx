import Link from 'next/link'

import { Games } from '@/types'

import { ItemSlider, ItemSliderImg, Slider, SliderWrapper } from './style'

type GamesListProps = {
  games: Games
  /** false — карусель только декор: без наведения и перехода к игре */
  interactive: boolean
}

export const HomeCarousel = ({ games, interactive }: GamesListProps) => {
  return (
    <SliderWrapper>
      <Slider>
        {games.map((game, i) => (
          <ItemSlider
            key={game.slug}
            $position={i + 1}
            $quantity={games.length}
            $interactive={interactive}
          >
            {interactive ? (
              <Link
                href={game.slug}
                aria-label={`Открыть страницу игры ${game.title}`}
              >
                <ItemSliderImg src={game.imgPath} alt={game.title} />
              </Link>
            ) : (
              <ItemSliderImg src={game.imgPath} alt='' />
            )}
          </ItemSlider>
        ))}
      </Slider>
    </SliderWrapper>
  )
}
