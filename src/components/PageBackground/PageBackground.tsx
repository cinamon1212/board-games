'use client'

import { ReactNode } from 'react'

import { PageBackgroundWrapper, PageContent, RadialSpot } from './styles'

type PageBackgroundProps = {
  children: ReactNode
}

/** Общий фон всех страниц: два размытых тёплых пятна под содержимым */
export const PageBackground = ({ children }: PageBackgroundProps) => (
  <PageBackgroundWrapper>
    <RadialSpot $placement='topLeft' aria-hidden />
    <PageContent>{children}</PageContent>
    <RadialSpot $placement='bottomRight' aria-hidden />
  </PageBackgroundWrapper>
)
