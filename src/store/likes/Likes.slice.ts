import { PayloadAction, createAsyncThunk, createSlice } from '@reduxjs/toolkit'

import { RecommendedUser, TUser } from '../../fetchers/users.types'
import { getUserInterested } from '../../fetchers/users'
import { captureException } from '../../utils/sentry'
import { RootState } from '..'
import {
  KeyType,
  TProfileMeasurement,
  TSelectedElement,
  TUpdateMeasurementPayload,
} from './Likes.type'
import { TUserQuote } from '../../fetchers/user_quotes.types'

const initialState = {
  interestedUsersData: [] as TUser[],
  isLoadingUserInterested: false,
  profileMeasurement: {} as { [key: KeyType]; [value: TProfileMeasurement] },
  selectedElement: { id: null, elementType: null } as null | TSelectedElement,
  friendQuotes: [] as TUserQuote[],
  recommendedUsers: [] as RecommendedUser[],
  recommendedUserOnScreen: null as RecommendedUser | null,
  temp_recommendations: [] as RecommendedUser[],
  temp_currentRecommendationIndex: null as number | null,
  profile_viewed: [] as string[],
}

export const getUserInterestedThunk = createAsyncThunk(
  'user/getUserInterested',
  async (_, { getState }) => {
    const response: TUser[] = await getUserInterested()
    const {
      likes: { interestedUsersData = [] },
    } = getState() as RootState
    let updatedData = [...interestedUsersData]

    // add new item
    response?.forEach((item) => {
      if (!interestedUsersData?.map((item) => item.id).includes(item.id)) {
        updatedData.push(item)
      }
    })
    // remove old item which is not in latest response
    interestedUsersData.forEach((oldItem) => {
      if (!response.map((item) => item.id).includes(oldItem.id)) {
        updatedData = updatedData.filter((item) => item.id != oldItem.id)
      }
    })
    return updatedData
  }
)
const LikesSlice = createSlice({
  initialState,
  reducers: {
    updateLikes: (state, { payload }) => {
      state.interestedUsersData = payload
    },
    updateMeasurement: (
      state,
      { payload }: { payload: TUpdateMeasurementPayload }
    ) => {
      state.profileMeasurement = {
        ...state.profileMeasurement,
        [payload?.key]: payload?.value,
      }
    },
    updateSelectedElement: (
      state,
      { payload }: { payload: TSelectedElement }
    ) => {
      state.selectedElement = {
        elementType: payload.elementType,
        index: payload.index,
        id: payload.id,
      }
    },
    updateFriendQuotes: (state, { payload }) => {
      state.friendQuotes = payload
    },
    updateRecommendedUsers: (
      state,
      { payload }: { payload: RecommendedUser[] }
    ) => {
      // check recommendedUserOnScreen
      // keep the user first and update others
      if (state.recommendedUserOnScreen) {
        state.recommendedUsers = [
          state.recommendedUserOnScreen,
          ...payload.filter(
            (item) => item.id != state.recommendedUserOnScreen?.id
          ),
        ]
      } else {
        state.recommendedUsers = payload
      }
    },
    updateRecommendations: (
      state,
      {
        payload,
      }: { payload: { recommendations: RecommendedUser[]; index: number } }
    ) => {
      state.temp_recommendations = payload.recommendations
      if (!payload.recommendations?.length) {
        state.temp_currentRecommendationIndex = null
      } else {
        state.temp_currentRecommendationIndex = payload.index
      }
    },
    updateProfileViewed: (state, { payload }: PayloadAction<string>) => {
      if (state?.profile_viewed) {
        state.profile_viewed.push(payload)
      } else {
        state['profile_viewed'] = [payload]
      }
    },
  },
  extraReducers: (builder) => {
    builder.addCase(getUserInterestedThunk.pending, (state) => {
      if (!state.interestedUsersData.length) {
        state.isLoadingUserInterested = true
      }
    }),
      builder.addCase(
        getUserInterestedThunk.fulfilled,
        (state, { payload }) => {
          state.interestedUsersData = payload || []
          if (state.isLoadingUserInterested) {
            state.isLoadingUserInterested = false
          }
        }
      ),
      builder.addCase(getUserInterestedThunk.rejected, (_, { error }) => {
        captureException(error as Error, '', '')
      })
  },
  name: 'likesSlice',
})
export const {
  updateLikes,
  updateMeasurement,
  updateSelectedElement,
  updateFriendQuotes,
  updateRecommendations,
  updateProfileViewed,
} = LikesSlice.actions
export default LikesSlice.reducer
