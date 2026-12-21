import { ChangeEventHandler } from 'react'

import { InputIcon, SearchField, SearchInputWrapper } from './styles'

type SearchInputProps = {
  setInputValue: React.Dispatch<React.SetStateAction<string>>
  inputValue: string
}

export const SearchInput = ({
  setInputValue,
  inputValue,
}: SearchInputProps) => {
  const onChange: ChangeEventHandler<HTMLInputElement> = (e) =>
    setInputValue(e.target.value)

  const onClose = () => setInputValue('')

  return (
    <SearchInputWrapper>
      <InputIcon src='/search-icon.png' alt='' $side='left' />
      <SearchField
        placeholder='Поиск'
        aria-label='Поиск игры'
        value={inputValue}
        onChange={onChange}
      />
      {inputValue && (
        <InputIcon
          src='/close-icon.png'
          alt='Очистить поиск'
          onClick={onClose}
          $side='right'
          style={{ cursor: 'pointer' }}
        />
      )}
    </SearchInputWrapper>
  )
}
