import { BREAK_POINTS } from '@/constants'
import { styled } from 'styled-components'

import { Input } from '@/app/styles'

export const SearchInputWrapper = styled.section`
  width: 300px;
  height: 42px;
  display: flex;
  align-items: center;
  position: relative;
  z-index: 1;

  @media (max-width: ${BREAK_POINTS.md}) {
    width: 100%;
  }
`

/** Поле поиска: по бокам место под иконки лупы и очистки */
export const SearchField = styled(Input)`
  padding-left: 42px;
  padding-right: 42px;
`

export const InputIcon = styled.img<{ $side: 'left' | 'right' }>`
  position: absolute;
  z-index: 1;
  width: 21px;
  height: 21px;
  ${({ $side }) => ($side === 'left' ? 'left: 12px;' : 'right: 12px;')}
`
