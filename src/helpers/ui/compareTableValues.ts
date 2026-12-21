/** Проценты вида "50%" сравниваются как числа, иначе "8%" окажется больше "50%" */
const toComparable = (value: unknown): number | string | null => {
  if (typeof value === 'number') return Number.isFinite(value) ? value : null
  if (typeof value !== 'string' || !value.trim()) return null

  const percent = Number.parseFloat(value)

  return value.trim().endsWith('%') && Number.isFinite(percent)
    ? percent
    : value
}

/**
 * Компаратор значений таблицы: числа и проценты — численно, строки — по алфавиту.
 * Пустые значения всегда в конце при любом направлении; 0 пустым не считается.
 */
export const compareTableValues = (
  first: unknown,
  second: unknown,
  direction: 'asc' | 'desc' = 'asc',
) => {
  const a = toComparable(first)
  const b = toComparable(second)

  if (a === null || b === null) {
    if (a === b) return 0
    return a === null ? 1 : -1
  }

  const order =
    typeof a === 'number' && typeof b === 'number'
      ? a - b
      : String(a).localeCompare(String(b), 'ru')

  return direction === 'asc' ? order : -order
}
