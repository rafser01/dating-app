import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'
import { RootState } from '../index'
import { getMe } from '../../fetchers/users'
import { TUser } from '../../fetchers/users.types'
import { KEY_NUMBER_OF_LIKES } from '../../screens/Discover/components/DiscoverySurveyModal/Survey.constant'
import { storage } from '../../utils/storage'

const initialState = {
  user: {} as TUser | null,
  isLoggedIn: null as boolean | null,
  token: null as string | null,
  refreshToken: null as string | null,
  isRefreshTokenLoading: false as boolean,
  isUserFetchLoading: false as boolean,
  numberOfLikesSent: 0 as number,
  refreshTokenTry: 0 as number,
  isForceSignIn: false as boolean,
  shouldRefreshLikesPromptShow: false,
}

export const getUserThunk = createAsyncThunk(
  `user/getMe`,
  async () => await getMe()
)
export const setNumberOfLikesSentIncrementThunk = createAsyncThunk(
  `user/LikesIncrementStore`,
  async (cache: number, { getState }) => {
    if (cache) {
      return cache
    }
    const state: RootState = getState()
    const likes = state.auth.numberOfLikesSent + 1
    await storage.setString(
      KEY_NUMBER_OF_LIKES(state?.auth?.user?.mobile_number),
      likes.toString()
    )
    return likes
  }
)

const UserSlice = createSlice({
  initialState,
  reducers: {
    setLoggedIn(state, { payload }: PayloadAction<boolean | null>) {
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
    setReFreshTokenTry: (state) => {
      state.refreshTokenTry = state.refreshTokenTry + 1
    },
    setForceSignin: (state, { payload }) => {
      state.isForceSignIn = payload
    },
    // TODO:ALI-> There is a better way to set the reducer to initialState , but directly returning initialState is not working so i did it manually for all state.
    // Have to come back to it and clean up later
    onLogout: (state) => {
      state.isLoggedIn = false
      state.token = null
      state.refreshToken = null
      state.user = null
      state.isRefreshTokenLoading = false
      state.isUserFetchLoading = false
      state.numberOfLikesSent = 0
      state.refreshTokenTry = 0
      state.isForceSignIn = false
    },
    updateRefreshNotificationVisibility: (
      state,
      { payload }: PayloadAction<boolean>
    ) => {
      state.shouldRefreshLikesPromptShow = payload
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
      }),
      builder.addCase(
        setNumberOfLikesSentIncrementThunk.fulfilled,
        (state, { payload }: PayloadAction<number>) => {
          state.numberOfLikesSent = payload
        }
      )
  },
})
export const {
  setLoggedIn,
  setToken,
  setRefreshToken,
  setUser,
  setRefreshLoading,
  setReFreshTokenTry,
  setForceSignin,
  onLogout,
  updateRefreshNotificationVisibility,
} = UserSlice.actions
export default UserSlice.reducer
