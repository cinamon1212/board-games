import { css, styled } from 'styled-components'

import { COLORS } from '@/constants'

export const Input = styled.input`
  font-family: var(--font-open-sans), sans-serif;
  width: 100%;
  border: 1px solid ${COLORS.border};
  border-radius: 14px;
  padding: 10px 14px;
  background: ${COLORS.surface};
  color: ${COLORS.text};
  font-size: 14px;
  transition: border-color 200ms ease;

  &::placeholder {
    color: ${COLORS.muted};
  }

  &:hover {
    border-color: #5a4d40;
  }

  &:focus {
    border-color: ${COLORS.accent};
    outline: none;
  }

  /* Автозаполнение Chrome красит поле в голубой: перекрываем фоном темы через тень */
  &:-webkit-autofill {
    -webkit-text-fill-color: ${COLORS.text};
    box-shadow: 0 0 0 1000px ${COLORS.surface} inset;
    caret-color: ${COLORS.text};
  }
`

/** Единый размер всех кнопок: высота, скругление и шрифт совпадают на любой странице */
export const buttonSizeStyles = css`
  min-width: 0;
  border: 1px solid transparent;
  border-radius: 14px;
  padding: 10px 18px;
  font-size: 14px;
  font-weight: 600;
`

export const ButtonPrimary = styled.button`
  font-family: var(--font-open-sans), sans-serif;
  ${buttonSizeStyles}
  background: linear-gradient(
    135deg,
    rgba(242, 153, 74, 0.78),
    rgba(242, 153, 74, 0.14)
  );
  /* Градиент под всей кнопкой: иначе под прозрачной рамкой он повторяется и даёт полосу по краю */
  background-origin: border-box;
  color: #fff8ef;
  cursor: pointer;
  transition:
    box-shadow 200ms ease,
    opacity 200ms ease;
  box-shadow: 0 10px 24px rgba(242, 153, 74, 0.14);

  &:hover {
    box-shadow: 0 14px 28px rgba(242, 153, 74, 0.24);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`

/** Тонированная кнопка действия: полупрозрачный оранжевый фон, без свечения и сдвига */
export const ButtonTinted = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-family: var(--font-open-sans), sans-serif;
  ${buttonSizeStyles}
  border-color: rgba(242, 153, 74, 0.35);
  background: rgba(242, 153, 74, 0.16);
  color: ${COLORS.accentText};
  cursor: pointer;
  transition:
    background 200ms ease,
    border-color 200ms ease;

  &:hover,
  &:focus-visible {
    background: rgba(242, 153, 74, 0.26);
    border-color: ${COLORS.accent};
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`

/** Второстепенная кнопка: общий вид для <button> и ссылки */
export const secondaryButtonStyles = css`
  position: relative;
  z-index: 1;
  font-family: var(--font-open-sans), sans-serif;
  ${buttonSizeStyles}
  border-color: ${COLORS.border};
  background: ${COLORS.surface};
  color: ${COLORS.text};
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
