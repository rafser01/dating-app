import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'
import { SENTRY_LOG } from '../../constants/sentryLog'
import { getConversations } from '../../fetchers/conversations'
import { TConversationResponse } from '../../fetchers/conversations.types'
import { captureException } from '../../utils/sentry'
import { SendbirdIncomingMessage } from '../../contexts/senbird/sendbird.types'
import { differenceBy } from 'lodash'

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
  async (_, { getState }) => {
    const {
      matches: { conversations: conv },
    } = getState()

    const response: TConversationResponse = await getConversations()
    if (conv?.data?.length > 0) {
      // compare new conversation and old conversation array and
      // remove item from oldconversation that exists in new conversation
      const newConversation = response?.data
      const oldConversation = conv?.data
      const diff = differenceBy(oldConversation, newConversation, 'channel_url')
      const combinedArray = [...response.data, ...diff]
      response.data = combinedArray
      return response
    } else {
      return response
    }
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
    removeConversation: (state, { payload }: PayloadAction<string>) => {
      state.conversations.data = state?.conversations?.data.filter(
        (item) => item.channel_url !== payload
      )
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
  removeConversation,
} = MatchSlice.actions
export default MatchSlice.reducer
