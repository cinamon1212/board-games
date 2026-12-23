import { createSlice, PayloadAction } from '@reduxjs/toolkit'

import type { RootState } from '@/store'

import { logout } from './authSlice'

/**
 * Поиск игр на главной: живёт в сторе, чтобы пережить переход на страницу игры и обратно
 */
export type SearchState = {
  query: string
}

const initialState: SearchState = {
  query: '',
}

export const searchSlice = createSlice({
  name: 'search',
  initialState,
  reducers: {
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.query = action.payload
    },
  },
  extraReducers: (builder) => {
    builder.addCase(logout.fulfilled, () => initialState)
  },
})

export const { setSearchQuery } = searchSlice.actions

export const selectSearchQuery = (state: RootState) => state.search.query
