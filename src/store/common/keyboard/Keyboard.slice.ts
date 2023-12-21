import { createSlice } from '@reduxjs/toolkit'

const keyboardSlice = createSlice({
  name: 'keyboard',
  initialState: {
    bottomMargin: 0,
    numberOfLine: 0,
  },
  reducers: {
    setBottomMargin: (state, action) => {
      state.bottomMargin = action.payload
    },
    setNumberOfInputLine: (state, action) => {
      state.numberOfLine = action.payload
    },
  },
})

export const { setBottomMargin, setNumberOfInputLine } = keyboardSlice.actions
export default keyboardSlice.reducer
