import type { User as FirebaseUser } from 'firebase/auth'

import { TOKEN_KEY, AUTH_SESSION_KEY } from '@/constants'
import type { AuthSession } from '@/types'

/**
 * Удаляет сессию старого формата из localStorage.
 * Источник правды теперь Firebase Auth: флагу isAdmin из storage доверять нельзя.
 */
export const clearStoredAuthSession = () => {
  localStorage.removeItem(TOKEN_KEY)
  localStorage.removeItem(AUTH_SESSION_KEY)
}

/**
 * Строит сессию из Firebase User: токен и claim admin берутся из токена, подписанного Firebase.
 * forceRefresh нужен после входа, чтобы подтянуть claim admin, выданный скриптом set-admin.
 */
export const createAuthSessionFromFirebaseUser = async (
  firebaseUser: FirebaseUser,
  forceRefresh = false,
): Promise<AuthSession> => {
  const { token, claims } = await firebaseUser.getIdTokenResult(forceRefresh)

  return {
    token,
    user: {
      uid: firebaseUser.uid,
      email: firebaseUser.email,
    },
    isAdmin: claims.admin === true,
  }
}
