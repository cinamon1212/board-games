/** Ошибки загрузки и сохранения игр */
export const GAMES_ERRORS = {
  loadFailed: 'Не удалось загрузить игры из Firebase.',
  authRequired: 'Необходимо авторизоваться.',
  slugMissing: 'Ошибка: идентификатор игры не определен.',
  gameNotFound: 'Игра не найдена в базе, результат не сохранён.',
  saveFailed: 'Не удалось сохранить результат игры.',
} as const

/** Сообщения формы добавления результата */
export const GAME_RESULT_MESSAGES = {
  saved: 'Результат игры успешно отправлен.',
  sendFailed: 'Не удалось отправить результат.',
} as const
