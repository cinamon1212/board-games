import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth'

import { AUTH_REQUEST_ERRORS } from '../../constants'
import type { AuthSession, AuthState, AuthUser, Message } from '../../types'

import {
  clearNodeCache,
  clearStoredAuthSession,
  createAuthSessionFromFirebaseUser,
  ensureFirebaseAuthReady,
  getAuthError,
  getFirebaseAuth,
} from '../../helpers'

const initialState: AuthState = {
  token: null,
  isAuth: false,
  user: null,
  isAdmin: false,
  loading: false,
  initialized: false,
  message: null,
}

/** Восстанавливает сессию из Firebase Auth (SDK сам хранит и обновляет токен) */
export const initAuth = createAsyncThunk('auth/init', async () => {
  if (typeof window === 'undefined') return null

  clearStoredAuthSession()
  await ensureFirebaseAuthReady()

  const firebaseUser = getFirebaseAuth().currentUser

  return firebaseUser ? createAuthSessionFromFirebaseUser(firebaseUser) : null
})

export const registration = createAsyncThunk<
  AuthSession,
  AuthUser,
  { rejectValue: string }
>('auth/registration', async (user, { dispatch, rejectWithValue }) => {
  try {
    const firebaseAuth = getFirebaseAuth()
    const credentials = await createUserWithEmailAndPassword(
      firebaseAuth,
      user.email,
      user.password,
    )

    const firebaseUser = firebaseAuth.currentUser ?? credentials.user

    if (!firebaseUser) {
      return rejectWithValue(AUTH_REQUEST_ERRORS.registrationFailed)
    }

    const session = await createAuthSessionFromFirebaseUser(firebaseUser, true)

    dispatch(clearMessage())

    return session
  } catch (err) {
    const message = getAuthError(err)

    dispatch(
      setMessage({
        value: message,
        type: 'danger',
      }),
    )

    return rejectWithValue(message)
  }
})

export const login = createAsyncThunk<
  AuthSession,
  AuthUser,
  { rejectValue: string }
>('auth/login', async (user, { dispatch, rejectWithValue }) => {
  try {
    const firebaseAuth = getFirebaseAuth()
    const credentials = await signInWithEmailAndPassword(
      firebaseAuth,
      user.email,
      user.password,
    )

    const firebaseUser = firebaseAuth.currentUser ?? credentials.user

    if (!firebaseUser) {
      return rejectWithValue(AUTH_REQUEST_ERRORS.loginFailed)
    }

    const session = await createAuthSessionFromFirebaseUser(firebaseUser, true)

    dispatch(clearMessage())

    return session
  } catch (err) {
    const message = getAuthError(err)

    dispatch(
      setMessage({
        value: message,
        type: 'danger',
      }),
    )

    return rejectWithValue(message)
  }
})

export const logout = createAsyncThunk('auth/logout', async () => {
  if (typeof window !== 'undefined') {
    clearStoredAuthSession()
    clearNodeCache()
  }

  await signOut(getFirebaseAuth())
})

export const selectToken = (state: { auth: AuthState }) => state.auth.token
export const selectIsAuthenticated = (state: { auth: AuthState }) =>
  Boolean(state.auth.token)
export const selectAuthLoading = (state: { auth: AuthState }) =>
  state.auth.loading
export const selectAuthInitialized = (state: { auth: AuthState }) =>
  state.auth.initialized

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setMessage(state, action: PayloadAction<NonNullable<Message>>) {
      state.message = action.payload
    },
    clearMessage(state) {
      state.message = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(initAuth.fulfilled, (state, action) => {
        state.initialized = true

        if (action.payload) {
          state.token = action.payload.token
          state.user = action.payload.user
          state.isAdmin = action.payload.isAdmin
          state.isAuth = true
        }
      })
      .addCase(initAuth.rejected, (state, action) => {
        // Без этого AuthGuard навсегда остался бы на лоадере
        console.error('[authSlice] initAuth.rejected:', action.error)
        state.initialized = true
      })
      .addCase(registration.pending, (state) => {
        state.loading = true
      })
      .addCase(registration.fulfilled, (state, action) => {
        state.loading = false
        state.token = action.payload.token
        state.user = action.payload.user
        state.isAdmin = action.payload.isAdmin
        state.isAuth = true
      })
      .addCase(registration.rejected, (state) => {
        state.loading = false
      })
      .addCase(login.pending, (state) => {
        state.loading = true
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false
        state.token = action.payload.token
        state.user = action.payload.user
        state.isAdmin = action.payload.isAdmin
        state.isAuth = true
      })
      .addCase(login.rejected, (state) => {
        state.loading = false
      })
      // Даже если signOut упал, локальная сессия уже стёрта — не держим пользователя «вошедшим»
      .addMatcher(
        (action) =>
          logout.fulfilled.match(action) || logout.rejected.match(action),
        (state) => {
          state.token = null
          state.isAuth = false
          state.user = null
          state.isAdmin = false
        },
      )
  },
})

export const { setMessage, clearMessage } = authSlice.actions
