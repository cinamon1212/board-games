import { PersonsMap, SingleGameResult, TableDataArr } from '@/types'
import { compareTableValues } from '../ui/compareTableValues'

/**
 * Преобразует карту игроков в массив данных для таблицы.
 * Сортирует данные по указанному полю (avg или winRate) в порядке убывания.
 *
 * @param personsMap - Карта игроков со статистикой
 * @param flag - Поле для сортировки: 'avg' (среднее) или 'winRate' (процент побед)
 * @returns Отсортированный массив данных для таблицы
 */
export const transformDataForTable = (
  personsMap: PersonsMap<SingleGameResult>,
  flag: 'avg' | 'winRate',
) => {
  const tableDataArr: TableDataArr = []

  for (const person in personsMap) {
    const current = personsMap[person]

    if (current) tableDataArr.push({ ...current, name: current.name })
  }

  return tableDataArr.toSorted((firstItem, secondItem) =>
    compareTableValues(firstItem[flag], secondItem[flag], 'desc'),
  )
}
