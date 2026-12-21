import { Games } from '@/types'

const normalize = (value: string) =>
  value.trim().toLocaleLowerCase('ru').replaceAll('ё', 'е')

/**
 * Поиск игр по подстроке в названии, без учёта регистра и разницы «е/ё».
 * Ввод не превращается в RegExp: иначе `(a+)+$` подвешивал бы вкладку, а `c++` ломал поиск.
 */
export const filterGamesByTitle = (games: Games, query: string): Games => {
  const normalizedQuery = normalize(query)

  if (!normalizedQuery) return games

  return games.filter(({ title }) => normalize(title).includes(normalizedQuery))
}
