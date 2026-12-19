import { getFirebaseAuth } from '../auth'

/**
 * Ждёт, пока Firebase Auth восстановит currentUser.
 * Redux может уже знать JWT из localStorage, а без currentUser Realtime Database отвечает Permission denied.
 */
export const ensureFirebaseAuthReady = async () => {
  const firebaseAuth = getFirebaseAuth() as ReturnType<
    typeof getFirebaseAuth
  > & {
    authStateReady?: () => Promise<void>
  }

  if (typeof firebaseAuth.authStateReady === 'function') {
    await firebaseAuth.authStateReady()
  }
}
