import { createSlice } from '@reduxjs/toolkit';

const keyboardSlice = createSlice({
 name: 'keyboard',
 initialState: {
   bottomMargin: 0,
 },
 reducers: {
   setBottomMargin: (state, action) => {
     state.bottomMargin = action.payload;
   },
 },
});

export const { setBottomMargin } = keyboardSlice.actions;
export default keyboardSlice.reducer;
