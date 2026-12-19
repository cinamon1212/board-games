import {
  createAsyncThunk,
  createSelector,
  createSlice,
  PayloadAction,
} from '@reduxjs/toolkit'
import { ref, runTransaction } from 'firebase/database'

import { DB_PATHS, FIREBASE_ERRORS, GAMES_ERRORS } from '@/constants'
import {
  ensureFirebaseAuthReady,
  getFirebaseAuth,
  getFirebaseDatabase,
  isFirebaseGame,
  normalizeGames,
  readNode,
  toArray,
  writeCachedNode,
} from '@/helpers'
import { Games, GameInfo } from '@/types'
import type { RootState } from '@/store'

import { logout } from './authSlice'

/**
 * Тип состояния игр
 */
export type GamesState = {
  loading: boolean
  error: string | null
  games: Games
}

/**
 * Тип для сохранения результата игры
 */
export type SaveGameResultPayload = {
  slug: string
  isBoolean: boolean
  results: Record<string, number | boolean>
}

const initialState: GamesState = {
  loading: false,
  error: null,
  games: [],
}

/**
 * Thunk для загрузки игр из Firebase.
 *
 * Структура данных:
 *   results/boolean/{slug}/{title, games, isBoolean, imgPath, params}
 *   results/numeric/{slug}/{title, games, isBoolean, imgPath, params}
 *
 * games — массив объектов формата Record<playerId, number|boolean>
 * (или { teams: [{ players: [...ids], score }] } для командных игр).
 */
export const fetchGames = createAsyncThunk<
  Games,
  void,
  { rejectValue: string }
>('games/fetchGames', async (_, { rejectWithValue }) => {
  try {
    await ensureFirebaseAuthReady()

    const { currentUser } = getFirebaseAuth()

    if (!currentUser) {
      return rejectWithValue(FIREBASE_ERRORS.sessionNotRestored)
    }

    const [booleanData, numericData] = await Promise.all([
      readNode(DB_PATHS.booleanResults),
      readNode(DB_PATHS.numericResults),
    ])

    writeCachedNode(currentUser.uid, DB_PATHS.booleanResults, booleanData)
    writeCachedNode(currentUser.uid, DB_PATHS.numericResults, numericData)

    return normalizeGames(booleanData, numericData)
  } catch (error) {
    console.error('[fetchGames] Error:', error)
    return rejectWithValue(GAMES_ERRORS.loadFailed)
  }
})

/**
 * Thunk для сохранения результата игры
 * Добавляет результат в массив games по пути results/{type}/{slug}/games
 */
export const saveGameResult = createAsyncThunk<
  void,
  SaveGameResultPayload,
  { rejectValue: string }
>('games/saveGameResult', async (payload, { rejectWithValue, dispatch }) => {
  try {
    await ensureFirebaseAuthReady()

    const firebaseAuth = getFirebaseAuth()
    if (!firebaseAuth.currentUser) {
      return rejectWithValue(GAMES_ERRORS.authRequired)
    }

    const type = payload.isBoolean ? 'boolean' : 'numeric'
    const { slug, results } = payload

    // Защита от undefined slug - не писать в "undefined" ветку
    if (!slug) {
      console.error('[saveGameResult] slug is undefined or empty')
      return rejectWithValue(GAMES_ERRORS.slugMissing)
    }

    const gamePath = `results/${type}/${slug}`

    // Партию добавляем только в существующую игру, иначе создали бы узел без title
    if (!isFirebaseGame(await readNode(gamePath))) {
      return rejectWithValue(GAMES_ERRORS.gameNotFound)
    }

    // Транзакция: параллельное сохранение двух партий не затрёт одну из них
    await runTransaction(
      ref(getFirebaseDatabase(), `${gamePath}/games`),
      (current: unknown) => [...toArray(current), results],
    )

    await dispatch(fetchGames())
    return undefined
  } catch (error) {
    console.error('[saveGameResult] Error:', error)
    return rejectWithValue(GAMES_ERRORS.saveFailed)
  }
})

/**
 * Games slice
 */
export const gamesSlice = createSlice({
  name: 'games',
  initialState,
  reducers: {
    clearGamesError: (state) => {
      state.error = null
    },
    setGames: (state, action: PayloadAction<Games>) => {
      state.games = action.payload
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchGames.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchGames.fulfilled, (state, action) => {
        state.loading = false
        state.games = action.payload
        state.error = null
      })
      .addCase(fetchGames.rejected, (state, action) => {
        console.error('[gamesSlice] fetchGames.rejected:', action.payload)
        state.loading = false
        state.error = action.payload ?? GAMES_ERRORS.loadFailed
      })
      .addCase(saveGameResult.rejected, (state, action) => {
        console.error('[gamesSlice] saveGameResult.rejected:', action.payload)
        state.error = action.payload ?? GAMES_ERRORS.saveFailed
      })
      .addCase(logout.fulfilled, (state) => {
        // После выхода сбрасываем кэш, чтобы при следующем входе снова загрузить актуальные данные
        state.games = []
        state.error = null
        state.loading = false
      })
  },
})

// Actions
export const { clearGamesError, setGames } = gamesSlice.actions

// Простой селектор для получения всех игр
export const selectGames = (state: RootState) => state.games.games

// Лоадер нужен, только пока показать нечего: фоновое обновление список не скрывает
export const selectGamesLoading = (state: RootState) =>
  state.games.loading && state.games.games.length === 0

// Селектор для получения ошибки
export const selectGamesError = (state: RootState) => state.games.error

/**
 * Селектор для получения игры по пути (slug)
 */
export const selectGameByPath = createSelector(
  [selectGames, (_state: RootState, path: string) => path],
  (games, path): GameInfo | undefined => {
    if (!Array.isArray(games) || !path) {
      return undefined
    }

    // Извлекаем slug из пути и декодируем URL
    const rawSlug = path.split('/').pop()
    const slug = rawSlug ? decodeURIComponent(rawSlug) : undefined

    if (!slug) {
      return undefined
    }

    return games.find((g: GameInfo) => g?.slug === slug)
  },
)
