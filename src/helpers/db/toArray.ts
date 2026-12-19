/**
 * Realtime Database отдаёт массив с пропусками индексов как объект {"0": …, "2": …}.
 * Приводим к массиву, чтобы не потерять такие записи.
 */
export const toArray = (value: unknown): Array<unknown> => {
  if (Array.isArray(value))
    return value.filter((item) => item !== null && item !== undefined)
  if (value !== null && typeof value === 'object') return Object.values(value)

  return []
}
