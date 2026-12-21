type IconProps = {
  size?: number
}

/** Контурная корона в цвет текста: для кнопок, в отличие от градиентной CrownIcon призёров */
export const CrownOutlineIcon = ({ size = 18 }: IconProps) => (
  <svg width={size} height={size} viewBox='0 0 24 24' aria-hidden>
    <path
      d='M3.5 8 7.5 12 12 5l4.5 7 4-4-1.8 10.5H5.3L3.5 8Z'
      fill='none'
      stroke='currentColor'
      strokeWidth='1.8'
      strokeLinejoin='round'
    />
  </svg>
)

export const CloseIcon = ({ size = 16 }: IconProps) => (
  <svg width={size} height={size} viewBox='0 0 24 24' aria-hidden>
    <path
      d='M6 6l12 12M18 6 6 18'
      fill='none'
      stroke='currentColor'
      strokeWidth='2'
      strokeLinecap='round'
    />
  </svg>
)

export const TrashIcon = ({ size = 18 }: IconProps) => (
  <svg width={size} height={size} viewBox='0 0 24 24' aria-hidden>
    <path
      d='M4 7h16M9.5 7V4.5h5V7M6 7l1 12.5h10L18 7M10 11v5M14 11v5'
      fill='none'
      stroke='currentColor'
      strokeWidth='1.8'
      strokeLinecap='round'
      strokeLinejoin='round'
    />
  </svg>
)
