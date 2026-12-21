import { DataSets, PersonsMap } from '@/types'

/**
 * Создает наборы данных для линейного графика Chart.js.
 * Преобразует карту игроков в формат datasets для Chart.js.
 *
 * @param map - Карта игроков с их результатами и цветами
 * @returns Массив datasets для Chart.js
 */
export const createDatasets = (map: PersonsMap<number>): DataSets =>
  Object.entries(map).flatMap(([id, item]) =>
    item
      ? [{ id, label: item.name, data: item.scores, color: item.color }]
      : [],
  )
