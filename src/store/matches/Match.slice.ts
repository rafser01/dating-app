import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'
import { getConversations } from '../../fetchers/conversations'
import {
  TConversation,
  TConversationResponse,
} from '../../fetchers/conversations.types'

const initialState = {
  conversations: [] as TConversation[],
}
export const getConversationsThunk = createAsyncThunk(
  'matches/getConversations',
  async () => {
    return await getConversations()
  }
)
const MatchSlice = createSlice({
  initialState,
  reducers: {
    setConversations: (state, { payload }: PayloadAction<TConversation[]>) => {
      state.conversations = payload
    },
  },
  extraReducers: (builder) => {
    builder.addCase(
      getConversationsThunk.fulfilled,
      (state, { payload }: PayloadAction<TConversationResponse>) => {
        state.conversations = payload.data
      }
    ),
      builder.addCase(getConversationsThunk.rejected, (_state, { error }) => {
        // TODO: send log into sentry for the error tracking
        console.log('Get conversations error -> ', error)
      })
  },
  name: 'matchSlice',
})
export const { setConversations } = MatchSlice.actions
export default MatchSlice.reducer
