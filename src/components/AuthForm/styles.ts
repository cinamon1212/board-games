import { styled } from 'styled-components'

import { COLORS } from '@/constants'

/** Страница входа: центрирует карточку на экране */
export const AuthPage = styled.main`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100dvh;
  /* Нижний отступ больше верхнего: форма чуть выше середины, так она выглядит центрированной */
  padding: 16px 16px 10vh;
`

export const FormCard = styled.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
  max-width: 400px;
  padding: 24px;
  border-radius: 16px;
  border: 1px solid ${COLORS.border};
  background: ${COLORS.card};
`

/** Заголовок нужен для чтения с экрана: визуально его заменяют вкладки */
export const FormTitle = styled.h1`
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
`

export const AuthTabsList = styled.nav`
  display: flex;
  padding: 3px;
  border-radius: 14px;
  background: ${COLORS.surface};
  margin-bottom: 8px;
`

export const AuthTab = styled.a<{ $active: boolean }>`
  flex: 1;
  padding: 8px 12px;
  border-radius: 11px;
  text-align: center;
  font-size: 14px;
  font-weight: 600;
  color: ${({ $active }) => ($active ? COLORS.text : COLORS.muted)};
  background: ${({ $active }) =>
    $active ? COLORS.surfaceHover : 'transparent'};
  transition:
    background 200ms ease,
    color 200ms ease;

  &:hover {
    color: ${COLORS.text};
  }
`

export const FormControl = styled.div<{ $invalid?: boolean }>`
  display: flex;
  flex-direction: column;
  gap: 6px;

  label {
    font-size: 13px;
    color: ${COLORS.label};
  }

  input {
    border-color: ${({ $invalid }) => ($invalid ? '#f87171' : COLORS.border)};
  }

  small {
    font-size: 13px;
    color: #f87171;
  }
`

export const LimitText = styled.div`
  color: #f87171;
  font-size: 13px;
  text-align: center;
`
