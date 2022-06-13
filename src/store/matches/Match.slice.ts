import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'
import { getConversations } from '../../fetchers/conversations'
import { TConversationResponse } from '../../fetchers/conversations.types'

const initialState = {
  conversations: null as TConversationResponse | null,
  channelIds: [] as string[],
  isConversationsLoading: true as boolean,
  loading: false as boolean,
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
    setConversations: (
      state,
      { payload }: PayloadAction<TConversationResponse | null>
    ) => {
      state.conversations = payload
    },
    setChannelIds: (state, { payload }: PayloadAction<string[]>) => {
      state.channelIds = payload
    },
    setLoader: (state, { payload }: PayloadAction<boolean>) => {
      state.loading = payload
    },
  },
  extraReducers: (builder) => {
    builder.addCase(getConversationsThunk.pending, (state) => {
      state.isConversationsLoading = true
    }),
      builder.addCase(
        getConversationsThunk.fulfilled,
        (state, { payload }: PayloadAction<TConversationResponse>) => {
          state.isConversationsLoading = false
          state.conversations = payload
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
export const { setConversations, setChannelIds, setLoader } = MatchSlice.actions
export default MatchSlice.reducer
