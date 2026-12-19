import Link from 'next/link'
import { styled } from 'styled-components'

import { secondaryButtonStyles } from '@/app/styles'

export const HomeLinkStyled = styled(Link)`
  ${secondaryButtonStyles}
  align-self: flex-start;
`
