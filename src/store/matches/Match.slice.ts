import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'
import { getConversations } from '../../fetchers/conversations'
import {
  TConversation,
  TConversationResponse,
} from '../../fetchers/conversations.types'

const initialState = {
  conversations: [] as TConversation[],
  channelIds: [] as string[],
  isConversationsLoading: true as boolean,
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
    setChannelIds: (state, { payload }: PayloadAction<string[]>) => {
      state.channelIds = payload
    },
  },
  extraReducers: (builder) => {
    builder.addCase(getConversationsThunk.pending, (state) => {
      state.isConversationsLoading = true
    }),
      builder.addCase(
        getConversationsThunk.fulfilled,
        (state, { payload }: PayloadAction<TConversationResponse>) => {
          // const channelIds = state.channelIds
          state.isConversationsLoading = false
          state.conversations = payload.data
          // TODO: validate the logic
          // .filter((channel: TConversation) =>
          //     channelIds.includes(channel.channel_url)
          //   ) || []
        }
      ),
      builder.addCase(getConversationsThunk.rejected, (_state, { error }) => {
        // TODO: send log into sentry for the error tracking
        console.log('Get conversations error -> ', error)
        _state.isConversationsLoading = false
      })
  },
  name: 'matchSlice',
})
export const { setConversations, setChannelIds } = MatchSlice.actions
export default MatchSlice.reducer
