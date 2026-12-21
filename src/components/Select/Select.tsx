'use client'

import ReactSelect, { StylesConfig, SingleValue } from 'react-select'

import { COLORS } from '@/constants'

export type Option = {
  value: string
  label: string
}

type AppSelectProps = {
  /** id поля ввода, чтобы <label htmlFor> был связан с селектом */
  inputId?: string
  value: string
  onChange: (value: string) => void
  options: Option[]
  placeholder?: string
  isDisabled?: boolean
}

const customStyles: StylesConfig<Option, false> = {
  // Вид как у Input из app/styles: высота, рамка и фон совпадают с полями формы входа
  control: (base, state) => ({
    ...base,
    minHeight: '41px',
    backgroundColor: COLORS.surface,
    borderColor: state.isFocused ? COLORS.accent : COLORS.border,
    borderRadius: '14px',
    boxShadow: 'none',
    fontSize: '14px',
    cursor: state.isDisabled ? 'not-allowed' : 'pointer',
    opacity: state.isDisabled ? 0.6 : 1,

    '&:hover': {
      borderColor: state.isFocused ? COLORS.accent : COLORS.borderHover,
    },
  }),

  valueContainer: (base) => ({
    ...base,
    padding: '0 14px',
  }),

  menu: (base) => ({
    ...base,
    marginTop: '6px',
    backgroundColor: COLORS.card,
    border: `1px solid ${COLORS.border}`,
    borderRadius: '14px',
    overflow: 'hidden',
    boxShadow: '0 16px 40px rgba(0, 0, 0, 0.45)',
  }),

  option: (base, state) => ({
    ...base,
    backgroundColor: state.isFocused ? COLORS.surfaceHover : 'transparent',
    borderRadius: '10px',
    color: state.isSelected ? COLORS.accentText : COLORS.text,
    fontWeight: state.isSelected ? 600 : 400,

    // По умолчанию react-select красит нажатый пункт голубым из своей темы
    ':active': {
      backgroundColor: 'rgba(242, 153, 74, 0.16)',
    },
    fontSize: '14px',
    cursor: 'pointer',
  }),

  singleValue: (base) => ({
    ...base,
    color: COLORS.text,
  }),

  input: (base) => ({
    ...base,
    color: COLORS.text,
  }),

  noOptionsMessage: (base) => ({
    ...base,
    color: COLORS.muted,
    fontSize: '14px',
  }),

  placeholder: (base) => ({
    ...base,
    color: COLORS.muted,
  }),

  dropdownIndicator: (base, state) => ({
    ...base,
    padding: '0 12px',
    color: state.isFocused ? COLORS.accent : COLORS.muted,

    '&:hover': {
      color: COLORS.accent,
    },
  }),

  indicatorSeparator: () => ({
    display: 'none',
  }),

  menuPortal: (base) => ({
    ...base,
    zIndex: 9999,
  }),
  // Отступ со всех сторон одинаковый: подсветка пункта не прилипает к краям и не оставляет полос
  menuList: (base) => ({
    ...base,
    padding: '4px',
    maxHeight: '200px',
    overflowY: 'auto',

    scrollbarWidth: 'none', // Firefox
    msOverflowStyle: 'none', // IE

    '::-webkit-scrollbar': {
      display: 'none', // Chrome/Safari
    },
  }),
}

export const Select = ({
  inputId,
  value,
  onChange,
  options,
  placeholder = 'Выберите...',
  isDisabled,
}: AppSelectProps) => {
  const selected = options.find((o) => o.value === value) || null

  const handleChange = (option: SingleValue<Option>) => {
    onChange(option?.value ?? '')
  }

  return (
    <ReactSelect<Option>
      inputId={inputId}
      value={selected}
      onChange={handleChange}
      options={options}
      placeholder={placeholder}
      isDisabled={isDisabled}
      styles={customStyles}
      menuPortalTarget={document.body}
      isSearchable
      noOptionsMessage={() => 'Никого не нашли'}
    />
  )
}
