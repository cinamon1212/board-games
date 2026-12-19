import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  compiler: {
    styledComponents: true,
  },
  // Линтинг делает oxlint (bun run lint) в pre-commit и CI, встроенный ESLint Next не нужен
  eslint: {
    ignoreDuringBuilds: true,
  },
  poweredByHeader: false,
  // Базовая защита: без встраивания во фреймы (clickjacking), без угадывания MIME, короткий referrer
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
        ],
      },
    ]
  },
}

export default nextConfig
