import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'
import { getMe } from '../../fetchers/users'
import { TUser } from '../../fetchers/users.types'

const initialState = {
  user: {} as TUser | null,
  isLoggedIn: false as boolean,
  token: null as string | null,
  refreshToken: null as string | null,
  isRefreshTokenLoading: false as boolean,
  isUserFetchLoading: false as boolean,
}

export const getUserThunk = createAsyncThunk(
  `user/getMe`,
  async () => await getMe()
)

const UserSlice = createSlice({
  initialState,
  reducers: {
    setLoggedIn(state, { payload }: PayloadAction<boolean>) {
      state.isLoggedIn = payload
    },
    setToken(state, { payload }: PayloadAction<string | null>) {
      state.token = payload
    },
    setRefreshToken(state, { payload }: PayloadAction<string | null>) {
      state.refreshToken = payload
    },
    setUser(state, { payload }: PayloadAction<TUser | null>) {
      state.user = payload
    },
    setRefreshLoading: (state, { payload }: PayloadAction<boolean>) => {
      state.isRefreshTokenLoading = payload
    },
  },
  name: 'authSlice',
  extraReducers: (builder) => {
    builder.addCase(
      getUserThunk.fulfilled,
      (state, { payload }: PayloadAction<TUser>) => {
        state.user = payload
        state.isUserFetchLoading = false
      }
    ),
      builder.addCase(getUserThunk.pending, (state) => {
        state.isUserFetchLoading = true
      }),
      builder.addCase(getUserThunk.rejected, (state) => {
        state.isUserFetchLoading = false
        state.user = null
        state.refreshToken = null
        state.token = null
        state.isLoggedIn = false
      })
  },
})
export const {
  setLoggedIn,
  setToken,
  setRefreshToken,
  setUser,
  setRefreshLoading,
} = UserSlice.actions
export default UserSlice.reducer
