import Link from 'next/link'

import { AuthMode } from '@/types'

import { AuthTab, AuthTabsList } from './styles'

const AUTH_TABS: Array<{ mode: AuthMode; href: string; label: string }> = [
  { mode: 'login', href: '/login', label: 'Вход' },
  { mode: 'registration', href: '/registration', label: 'Регистрация' },
]

type AuthTabsProps = {
  mode: AuthMode
}

/** Переключатель «Вход / Регистрация»: вкладки — ссылки, адреса страниц сохраняются */
export const AuthTabs = ({ mode }: AuthTabsProps) => (
  <AuthTabsList aria-label='Вход или регистрация'>
    {AUTH_TABS.map((tab) => (
      <AuthTab
        key={tab.mode}
        as={Link}
        href={tab.href}
        replace
        $active={tab.mode === mode}
        aria-current={tab.mode === mode ? 'page' : undefined}
      >
        {tab.label}
      </AuthTab>
    ))}
  </AuthTabsList>
)
