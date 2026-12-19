import type { Metadata } from 'next'
import { Open_Sans } from 'next/font/google'

import { Providers } from './providers'
import { StyledComponentsRegistry } from './styled-components-registry'
import './globals.css'

const openSans = Open_Sans({
  variable: '--font-open-sans',
  subsets: ['latin', 'cyrillic'],
  weight: ['300', '400', '500', '600', '700', '800'],
  style: ['normal', 'italic'],
})

export const metadata: Metadata = {
  title: 'Board Games',
  description: 'Board games statistics',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang='ru'>
      <head>
        <link rel='icon' href='/favicon.ico' />
      </head>
      <body className={openSans.variable}>
        <StyledComponentsRegistry>
          <Providers>{children}</Providers>
        </StyledComponentsRegistry>
      </body>
    </html>
  )
}
