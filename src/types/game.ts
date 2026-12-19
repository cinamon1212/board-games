import { PlayerScores } from './statistics'

/**
 * Параметры игры для фильтрации партий
 * Используется для игр с расширениями, разными режимами и т.д.
 * Пример: [{ key: 'Расширение', values: ['Базовое', 'Расширение 1'] }]
 */
export type GameParams = Array<{ key: string; values: Array<string> }>

/**
 * Полная информация об игре
 * Содержит все данные, необходимые для отображения статистики игры
 */
export type GameInfo = {
  /** Уникальный slug игры (используется в URL) */
  slug: string
  /** Название игры (приходит из базы, список не фиксирован) */
  title: string
  /** Путь к изображению игры в папке public (например, 'game-name.jpg') */
  imgPath: string
  /** Массив результатов всех сыгранных партий */
  games: PlayerScores<number | boolean>
  /**
   * Тип игры: true для булевых игр (победа/поражение),
   * false или undefined для числовых игр (очки)
   */
  isBoolean?: boolean
  /**
   * Параметры игры для фильтрации партий (опционально)
   * Например, расширения, режимы игры и т.д.
   */
  params?: GameParams
}

/**
 * Список всех игр в системе
 */
export type Games = Array<GameInfo>

/**
 * Сырая игра из Firebase (results/boolean и results/numeric)
 * Ключ узла — slug, значение — объект игры
 */
export type FirebaseGame = {
  title?: string
  imgPath?: string
  /** Сырые партии: массив или объект с числовыми ключами, если в массиве есть пропуски */
  games?: unknown
  isBoolean?: boolean
  params?: GameParams
}
