import {
  createAsyncThunk,
  createSelector,
  createSlice,
  PayloadAction,
} from '@reduxjs/toolkit'

import { DB_PATHS, FIREBASE_ERRORS, PLAYERS_ERRORS } from '@/constants'
import {
  ensureFirebaseAuthReady,
  getFirebaseAuth,
  normalizePlayers,
  readNode,
  writeCachedNode,
} from '@/helpers'
import { PlayerList, PlayersById } from '@/types'
import type { RootState } from '@/store'

import { logout } from './authSlice'

export type PlayersState = {
  loading: boolean
  error: string | null
  playersById: PlayersById
}

const initialState: PlayersState = {
  loading: false,
  error: null,
  playersById: {},
}

/**
 * Загружает игроков из узла players/{playerId}/{name, color, avatar, userUid, createdAt}
 */
export const fetchPlayers = createAsyncThunk<
  PlayersById,
  void,
  { rejectValue: string }
>('players/fetchPlayers', async (_, { rejectWithValue }) => {
  try {
    await ensureFirebaseAuthReady()

    const { currentUser } = getFirebaseAuth()

    if (!currentUser) {
      return rejectWithValue(FIREBASE_ERRORS.sessionNotRestored)
    }

    const playersData = await readNode(DB_PATHS.players)
    writeCachedNode(currentUser.uid, DB_PATHS.players, playersData)

    return normalizePlayers(playersData)
  } catch (error) {
    console.error('[fetchPlayers] Error:', error)
    return rejectWithValue(PLAYERS_ERRORS.loadFailed)
  }
})

export const playersSlice = createSlice({
  name: 'players',
  initialState,
  reducers: {
    setPlayers: (state, action: PayloadAction<PlayersById>) => {
      state.playersById = action.payload
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPlayers.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchPlayers.fulfilled, (state, action) => {
        state.loading = false
        state.playersById = action.payload
      })
      .addCase(fetchPlayers.rejected, (state, action) => {
        console.error('[playersSlice] fetchPlayers.rejected:', action.payload)
        state.loading = false
        state.error = action.payload ?? PLAYERS_ERRORS.loadFailed
      })
      .addCase(logout.fulfilled, () => initialState)
  },
})

export const { setPlayers } = playersSlice.actions

export const selectPlayersById = (state: RootState) => state.players.playersById

// Как и у игр: при фоновом обновлении уже показанные игроки лоадером не закрываются
export const selectPlayersLoading = (state: RootState) =>
  state.players.loading && Object.keys(state.players.playersById).length === 0

export const selectPlayersList = createSelector(
  [selectPlayersById],
  (playersById): PlayerList => Object.values(playersById),
)
