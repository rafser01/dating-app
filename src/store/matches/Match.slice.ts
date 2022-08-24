import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'
import { SENTRY_LOG } from '../../constants/sentryLog'
import { getConversations } from '../../fetchers/conversations'
import { TConversationResponse } from '../../fetchers/conversations.types'
import { captureException } from '../../utils/sentry'
import { SendbirdIncomingMessage } from '../../contexts/senbird/sendbird.types'

const initialState = {
  conversations: null as TConversationResponse | null,
  channelIds: [] as string[],
  isConversationsLoading: true as boolean,
  loading: false as boolean,
  messages: {} as { [key: string]; [value: SendbirdIncomingMessage[]] },
  isSendBirdConnected: false as boolean,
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
    setMessages: (state, { payload }) => {
      state.messages = payload
    },
    setSendBirdConnection: (state, { payload }: PayloadAction<boolean>) => {
      state.isSendBirdConnected = payload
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
        _state.isConversationsLoading = false
        captureException(
          error as Error,
          SENTRY_LOG.CONVERSATION_FETCH_ERROR,
          ''
        )
      })
  },
  name: 'matchSlice',
})
export const {
  setConversations,
  setChannelIds,
  setLoader,
  setMessages,
  setSendBirdConnection,
} = MatchSlice.actions
export default MatchSlice.reducer
