import { configureStore } from '@reduxjs/toolkit'
import { useDispatch } from 'react-redux'

import { authSlice, gamesSlice, playersSlice, searchSlice } from './slices'

export const store = configureStore({
  reducer: {
    auth: authSlice.reducer,
    games: gamesSlice.reducer,
    players: playersSlice.reducer,
    search: searchSlice.reducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

export const useAppDispatch = () => useDispatch<AppDispatch>()

export * from './slices'
