import { css, styled, CSSProperties } from 'styled-components'

import { COLORS } from '@/constants'

export type RadialBackgroundProps = {
  $top?: CSSProperties['top']
  $left?: CSSProperties['left']
  $bottom?: CSSProperties['bottom']
  $right?: CSSProperties['right']
}

export const RadialBackground = styled.div<RadialBackgroundProps>`
  position: absolute;
  width: 90%;
  height: 200px;
  background: radial-gradient(circle at center, #302101 0%, #1a1511 80%);
  z-index: 0;
  filter: blur(100px);

  top: ${(props) => props?.$top};
  bottom: ${(props) => props?.$bottom};
  left: ${(props) => props?.$left};
  right: ${(props) => props?.$right};
`

export const Input = styled.input`
  font-family: var(--font-open-sans), sans-serif;
  width: 100%;
  border-radius: 16px;
  background: radial-gradient(circle, #42372e, #2b241e);
  padding: 12px 42px;
  box-shadow: -4px -4px 5px -4px #4f4237 inset;
  border: none;
  transition: box-shadow 300ms ease;
  color: whitesmoke;
  font-size: 16px;

  &::placeholder {
    color: #696969;
  }

  &:hover,
  &:focus {
    box-shadow: -6px -6px 5px -4px #4f4237 inset;
    outline: none;
  }
`

export const ButtonPrimary = styled.button`
  font-family: var(--font-open-sans), sans-serif;
  min-width: 220px;
  border: none;
  border-radius: 18px;
  padding: 16px 20px;
  background: linear-gradient(
    135deg,
    rgba(242, 153, 74, 0.78),
    rgba(242, 153, 74, 0.14)
  );
  color: #fff8ef;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  transition:
    transform 200ms ease,
    box-shadow 200ms ease,
    opacity 200ms ease;
  box-shadow: 0 22px 44px rgba(242, 153, 74, 0.14);

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 28px 50px rgba(242, 153, 74, 0.28);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
  }
`

/** Второстепенная кнопка: общий вид для <button> и ссылки */
export const secondaryButtonStyles = css`
  position: relative;
  z-index: 1;
  font-family: var(--font-open-sans), sans-serif;
  border: 1px solid ${COLORS.border};
  border-radius: 14px;
  padding: 10px 18px;
  background: ${COLORS.surface};
  color: ${COLORS.text};
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition:
    background 200ms ease,
    border-color 200ms ease;

  &:hover,
  &:focus-visible {
    background: ${COLORS.surfaceHover};
    border-color: ${COLORS.accent};
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`

export const LinkWrapper = styled.div`
  margin-top: 0.5rem;
  text-align: center;

  a {
    color: #d2691e;

    &:hover {
      text-decoration: underline;
    }
  }
`
