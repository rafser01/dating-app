import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'
import { SENTRY_LOG } from '../../constants/sentryLog'
import { getConversations } from '../../fetchers/conversations'
import {
  TConversation,
  TConversationResponse,
} from '../../fetchers/conversations.types'
import { captureException } from '../../utils/sentry'
import { SendbirdIncomingMessage } from '../../contexts/senbird/sendbird.types'
import { differenceBy } from 'lodash'
import { GroupChannel } from 'sendbird'

import { TUpsertGradeResponse } from '../../fetchers/grades.types'
import { TUser } from '../../fetchers/users.types'

const initialState = {
  conversations: null as TConversationResponse | null,
  channelIds: [] as string[],
  isConversationsLoading: true as boolean,
  loading: false as boolean,
  messages: {} as { [key: string]; [value: SendbirdIncomingMessage[]] },
  isSendBirdConnected: false as boolean,
  conversation: null as TConversation | null,
  matchedApiResponse: null as TUpsertGradeResponse | null,
  yourTernConversations: [] as TConversation[],
  theirTernConversation: [] as TConversation[],
}
export const getConversationsThunk = createAsyncThunk(
  'matches/getConversations',
  async (_, { getState }) => {
    const {
      matches: { conversations: conv },
    } = getState()
    const {
      auth: { user },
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
      return { response, user }
    } else {
      return { response, user }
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
      if (payload == null) {
        state.yourTernConversations = []
        state.theirTernConversation = []
      }
    },
    removeConversation: (state, { payload }: PayloadAction<string>) => {
      state.conversations.data = state?.conversations?.data.filter(
        (item) => item?.channel_url !== payload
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
    updateConversations: (
      state,
      { payload }: PayloadAction<GroupChannel & { user: TUser; sort: true }>
    ) => {
      if (state?.conversations) {
        const messages = [...(state?.conversations?.data || [])]
        let data = [
          ...(messages?.map((conversation: TConversation) => {
            if (conversation?.channel_url == payload.url) {
              const updatedConversation = {
                ...conversation,
                last_message: payload.lastMessage,
                unread_message_count: payload.unreadMessageCount,
              }
              return updatedConversation
            } else {
              return conversation
            }
          }) || []),
        ]
        if (payload?.sort) {
          const updatedConversation = data.filter(
            (item) =>
              item &&
              typeof item == 'object' &&
              item['channel_url'] &&
              item['channel_url'] == payload?.url
          )[0]
          data = [
            updatedConversation,
            ...data.filter((item) => item?.channel_url != payload.url),
          ]
        }
        const user = payload.user
        const allotment_of_data = data?.filter(
          (item) => item?.members?.length > 1
        )

        const theirTernMessages = allotment_of_data?.filter(
          (item) =>
            (item.last_message?.user?.user_id == user?.id ||
              item.last_message?.user?.id == user?.id) &&
            !item?.last_message?.message
              ?.toLowerCase()
              .includes('start the chat')
        )
        const yourTernMessages = allotment_of_data?.filter((item) => {
          if (item.last_message?.user?.id) {
            return (
              item.last_message?.user?.id != user?.id ||
              item?.last_message?.message
                ?.toLowerCase()
                .includes('start the chat')
            )
          } else if (item.last_message?.user?.user_id) {
            return (
              item.last_message?.user?.user_id != user?.id ||
              item?.last_message?.message
                ?.toLowerCase()
                .includes('start the chat')
            )
          } else {
            return false
          }
        })
        state.yourTernConversations = yourTernMessages
        state.theirTernConversation = theirTernMessages
        state.conversations = {
          ...state.conversations,
          data: data,
        }
      }
    },
    updateConversation: (state, { payload }: PayloadAction<TConversation>) => {
      const user = payload?.sourceUser
      const data = state.conversations?.data?.map((item) => {
        if (item.channel_url == payload?.channel_url) {
          return payload
        }
        return item
      })
      state.conversations = {
        ...state.conversations,
        data: data,
      }
      const allotment_of_data = data?.filter(
        (item) => item?.members?.length > 1
      )

      const theirTernMessages = allotment_of_data?.filter(
        (item) =>
          (item.last_message?.user?.user_id == user?.id ||
            item.last_message?.user?.id == user?.id) &&
          !item?.last_message?.message?.toLowerCase().includes('start the chat')
      )
      const yourTernMessages = allotment_of_data?.filter((item) => {
        if (item.last_message?.user?.id) {
          return (
            item.last_message?.user?.id != user?.id ||
            item?.last_message?.message
              ?.toLowerCase()
              .includes('start the chat')
          )
        } else if (item.last_message?.user?.user_id) {
          return (
            item.last_message?.user?.user_id != user?.id ||
            item?.last_message?.message
              ?.toLowerCase()
              .includes('start the chat')
          )
        } else {
          return false
        }
      })
      state.yourTernConversations = yourTernMessages
      state.theirTernConversation = theirTernMessages
    },
    setConversation: (state, { payload }: PayloadAction<TConversation>) => {
      state.conversation = payload
    },
    updateMatchedApiResponse: (
      state,
      { payload }: PayloadAction<TUpsertGradeResponse | null>
    ) => {
      state.matchedApiResponse = payload
    },
  },
  extraReducers: (builder) => {
    builder.addCase(
      getConversationsThunk.fulfilled,
      (
        state,
        {
          payload,
        }: PayloadAction<{ response: TConversationResponse; user: TUser }>
      ) => {
        state.isConversationsLoading = false
        state.conversations = payload.response
        const user = payload.user
        const data = payload.response?.data?.filter(
          (item) => item?.members?.length > 1
        )
        const theirTernMessages = data?.filter(
          (item) =>
            item.last_message?.user?.user_id == user?.id &&
            !item?.last_message?.message
              ?.toLowerCase()
              .includes('start the chat')
        )
        const yourTernMessages = data?.filter(
          (item) =>
            item.last_message?.user?.user_id != user?.id ||
            item?.last_message?.message
              ?.toLowerCase()
              .includes('start the chat')
        )
        state.yourTernConversations = yourTernMessages
        state.theirTernConversation = theirTernMessages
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
  updateConversations,
  updateConversation,
  setConversation,
  updateMatchedApiResponse,
} = MatchSlice.actions
export default MatchSlice.reducer
