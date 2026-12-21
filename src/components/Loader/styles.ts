import { keyframes, styled } from 'styled-components'

import { COLORS } from '@/constants'

const spin = keyframes`
  to {
    transform: rotate(360deg);
  }
`

export const LoaderWrapper = styled.output`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: 40vh;
`

export const Spinner = styled.span`
  width: 48px;
  height: 48px;
  border: 4px solid ${COLORS.border};
  border-top-color: ${COLORS.accent};
  border-radius: 50%;
  animation: ${spin} 0.8s linear infinite;

  @media (prefers-reduced-motion: reduce) {
    animation-duration: 2s;
  }
`

export const VisuallyHidden = styled.span`
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
`
