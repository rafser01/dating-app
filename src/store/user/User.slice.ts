import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { TUser } from '../../fetchers/users.types'

const initialState = {
  user: {} as TUser | null,
  isLoggedIn: false as boolean,
  token: null as string | null,
  refreshToken: null as string | null,
}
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
  },
  name: 'authSlice',
})
export const { setLoggedIn, setToken, setRefreshToken, setUser } =
  UserSlice.actions
export default UserSlice.reducer
