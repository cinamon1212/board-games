import { LoaderWrapper, Spinner, VisuallyHidden } from './styles'

type LoaderProps = {
  /** Текст для скринридеров: визуально показывается только спиннер */
  label?: string
}

export const Loader = ({ label = 'Загрузка' }: LoaderProps) => (
  <LoaderWrapper aria-live='polite'>
    <Spinner aria-hidden />
    <VisuallyHidden>{label}</VisuallyHidden>
  </LoaderWrapper>
)
