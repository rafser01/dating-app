import { createSlice, PayloadAction } from '@reduxjs/toolkit'

const initialState = {
  primaryNavigationDefaultRootName: null as string | null,
  openEmailSettings: false as boolean,
  matchesNavigationDefaultRootName: null as string | null,
}

const NavigationSlice = createSlice({
  initialState,
  reducers: {
    updatePrimaryNavigationDefaultRoot: (
      state,
      { payload }: PayloadAction<string>
    ) => {
      state.primaryNavigationDefaultRootName = payload
    },
    setOpenEmailSettings: (state, { payload }: PayloadAction<boolean>) => {
      state.openEmailSettings = payload
    },
    updateMatchesNavigationDefaultRoot: (
      state,
      { payload }: PayloadAction<string>
    ) => {
      state.matchesNavigationDefaultRootName = payload
    },
  },

  name: 'navigationSlice',
})
export const {
  updatePrimaryNavigationDefaultRoot,
  setOpenEmailSettings,
  updateMatchesNavigationDefaultRoot,
} = NavigationSlice.actions
export default NavigationSlice.reducer
