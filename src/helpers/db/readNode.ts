import { get, ref } from 'firebase/database'

import { getFirebaseDatabase } from '../auth'

/**
 * Читает узел Realtime Database и возвращает его значение (null, если узла нет).
 * Ошибки чтения (в т.ч. Permission denied) не глотает — их обрабатывает вызывающий thunk.
 */
export const readNode = async (path: string): Promise<unknown> => {
  const snapshot = await get(ref(getFirebaseDatabase(), path))
  return snapshot.val()
}
