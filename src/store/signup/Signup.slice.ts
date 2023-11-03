import { PayloadAction, createSlice } from '@reduxjs/toolkit'

const initialState = {
  selectedCategoryButton: null as string | null,
  promptCategories: [] as string[],
  isViewAllEnabled: false as boolean,
}

const signupSlice = createSlice({
  name: 'signupSlice',
  initialState,
  reducers: {
    updateCategoryButton: (state, { payload }: PayloadAction<string>) => {
      state.selectedCategoryButton = payload
    },
    updatePromptCategories: (state, { payload }: PayloadAction<string[]>) => {
      state.promptCategories = payload
    },
    updateIsViewOrBrowse: (state, { payload }: PayloadAction<boolean>) => {
      state.isViewAllEnabled = payload
    },
  },
})
export const {
  updateCategoryButton,
  updatePromptCategories,
  updateIsViewOrBrowse,
} = signupSlice.actions
export default signupSlice.reducer
