const CACHE_PREFIX = 'board-games:node-cache:v1:'

const getCacheKey = (uid: string, path: string) =>
  `${CACHE_PREFIX}${uid}:${path}`

/** Последнее сохранённое значение узла для пользователя; null, если кэша нет или он повреждён */
export const readCachedNode = (uid: string, path: string): unknown => {
  try {
    const raw = localStorage.getItem(getCacheKey(uid, path))
    return raw === null ? null : JSON.parse(raw)
  } catch {
    return null
  }
}

/** Кэш только ускоряет показ: если хранилище недоступно или переполнено, работаем без него */
export const writeCachedNode = (uid: string, path: string, value: unknown) => {
  try {
    localStorage.setItem(getCacheKey(uid, path), JSON.stringify(value ?? null))
  } catch (error) {
    console.warn('[nodeCache] Не удалось сохранить кэш:', path, error)
  }
}

/** Удаляет кэш всех пользователей — вызывается при выходе */
export const clearNodeCache = () => {
  try {
    Object.keys(localStorage)
      .filter((key) => key.startsWith(CACHE_PREFIX))
      .forEach((key) => localStorage.removeItem(key))
  } catch (error) {
    console.warn('[nodeCache] Не удалось очистить кэш:', error)
  }
}
