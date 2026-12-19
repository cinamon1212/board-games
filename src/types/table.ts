import { CSSProperties } from 'styled-components'
import { PlayerProfile } from './player'
import { PersonMapItem } from './statistics'

/**
 * Конфигурация колонки таблицы со статистикой
 */
export type TableColumn = {
  /** Заголовок колонки, отображаемый в таблице */
  headerName: string
  /** Поле из PersonMapItem, которое отображается в этой колонке, или 'name' для имени игрока */
  field: keyof PersonMapItem<number> | 'name'
  /** Стили для ячеек колонки (опционально) */
  cellStyle?: CSSProperties
  /** Стили для заголовка колонки (опционально) */
  headerStyle?: CSSProperties
}

/**
 * Массив конфигураций колонок таблицы
 */
export type TableColumns = Array<TableColumn>

/**
 * Состояние сортировки таблицы
 * - 'none' - без сортировки (исходный порядок)
 * - 'asc' - по возрастанию
 * - 'desc' - по убыванию
 */
export type TableSortKey = 'none' | 'asc' | 'desc'

/**
 * Данные одной строки таблицы со статистикой игрока
 * Содержит имя игрока и статистику (среднее, минимум, максимум, количество игр, win rate)
 */
export type TableData = {
  /** Отображаемое имя игрока или команды (не id: id лежит в поле `id`) */
  name: PlayerProfile['name']
} & Partial<PersonMapItem<number | boolean>>

/**
 * Массив данных для таблицы со статистикой
 * Каждый элемент представляет строку с данными одного игрока
 */
export type TableDataArr = Array<TableData>
