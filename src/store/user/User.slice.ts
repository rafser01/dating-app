import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'
import { RootState } from '../index'
import { getMe, getUserPreference } from '../../fetchers/users'
import { TUser, TUserPreference } from '../../fetchers/users.types'
import { KEY_NUMBER_OF_LIKES } from '../../screens/Discover/components/DiscoverySurveyModal/Survey.constant'
import { storage } from '../../utils/storage'
import { referrer_msg } from '../../fetchers/auth.types'
import { STEPS } from '../../constants/staticValue'
import { getClosest } from '../../utils/distance'
import { isNewWeek } from './authStore.helper'
import { startOfWeek, getWeek } from 'date-fns'
import { ampli } from '../../ampli'
import { TAwards } from './User.type'
import { TUserQuote } from '../../fetchers/user_quotes.types'

const initialState = {
  user: {} as TUser | null,
  isLoggedIn: null as boolean | null,
  token: null as string | null,
  refreshToken: null as string | null,
  isRefreshTokenLoading: false as boolean,
  isUserFetchLoading: false as boolean,
  numberOfLikesSent: 0 as number,
  refreshTokenTry: 0 as number,
  isForceSignIn: false as boolean,
  shouldRefreshLikesPromptShow: false,
  isAwardedAsReferee: false,
  isAwardedAsReferrer: false,
  isAwardFailed: false,
  defaultAgeRange: [24, 28],
  defaultDistancePointer: 0,
  preference: null as TUserPreference | null,
  users: {} as { [key: string]: TUser },
  numberOfSessionsOfTheCurrentWeek: 0 as number,
  weekStartDate: null as Date | null,
  numberOfProfilesExplored: [] as string[],
  seen_REFERRAL_SHARE_TO_FRIENDS_at_explored_profile: 0 as number,
  check_screens: [] as string[],
  awards: null as TAwards,
  isSubscriptionAwarded: true as boolean,
  forUpdateSequences: [] as { time: number }[], // 1. if app version and cloud version is same, reset 2. if app version is lower, save the current time in this array. So next time it will check if two time difference is 96 hours or more
  howToReachSurveySeenSequence: [] as { time: number }[],
  seenEnablePushNotificationPreferences: [] as { time: number }[],
  userQuotes: [] as TUserQuote[],
  matchedUserQuotes: {} as { [key: string]: TUserQuote[] },
  total_number_of_sessions: 0 as number,
  seen_subscription_prompt_at_10th_session: false as boolean,
  seen_subscription_prompt_at_signup: false as boolean,
  yourLikesAtTopPrompt: {
    hasShownAt10thRecommendation: false,
    lastShownAt: [],
  } as { hasShownAt10thRecommendation: boolean; lastShownAt: number[] },
}

export const getUserThunk = createAsyncThunk(
  `user/getMe`,
  async () => await getMe()
)
export const setNumberOfLikesSentIncrementThunk = createAsyncThunk(
  `user/LikesIncrementStore`,
  async (cache: number | null, { getState }) => {
    if (cache) {
      return cache
    }
    const state: RootState = getState() as RootState
    const likes = state.auth.numberOfLikesSent + 1
    await storage.setString(
      KEY_NUMBER_OF_LIKES(state?.auth?.user?.mobile_number as string),
      likes.toString()
    )
    return likes
  }
)
export const getUserPreferenceThunk = createAsyncThunk(
  `user/UserPreference`,
  async () => {
    return await getUserPreference()
  }
)

const UserSlice = createSlice({
  initialState,
  reducers: {
    setLoggedIn(state, { payload }: PayloadAction<boolean | null>) {
      state.isLoggedIn = payload
    },
    setToken(state, { payload }: PayloadAction<string | null>) {
      state.token = payload
    },
    setRefreshToken(state, { payload }: PayloadAction<string | null>) {
      state.refreshToken = payload
    },
    setUser(state, { payload }: PayloadAction<TUser | null>) {
      // TODO: Quick fix of twice discovery screen
      if (
        !payload?.images?.length &&
        state?.user?.images?.length &&
        payload?.id
      ) {
        const images = state?.user?.images
        const images_urls = state?.user?.images_urls || []
        state.user = { ...payload, images: images, images_urls: images_urls }
        return
      }
      state.user = payload
    },
    setRefreshLoading: (state, { payload }: PayloadAction<boolean>) => {
      state.isRefreshTokenLoading = payload
    },
    setReFreshTokenTry: (state) => {
      state.refreshTokenTry = state.refreshTokenTry + 1
    },
    setForceSignin: (state, { payload }) => {
      state.isForceSignIn = payload
    },
    // TODO:ALI-> There is a better way to set the reducer to initialState , but directly returning initialState is not working so i did it manually for all state.
    // Have to come back to it and clean up later
    onLogout: (state) => {
      state.isLoggedIn = false
      state.token = null
      state.refreshToken = null
      state.user = null
      state.isRefreshTokenLoading = false
      state.isUserFetchLoading = false
      state.numberOfLikesSent = 0
      state.refreshTokenTry = 0
      state.isForceSignIn = false
      state.weekStartDate = null
      state.numberOfSessionsOfTheCurrentWeek = 0
      state.numberOfProfilesExplored = []
      state.seen_REFERRAL_SHARE_TO_FRIENDS_at_explored_profile = 0
      state.userQuotes = []
      state.matchedUserQuotes = {}
      state.total_number_of_sessions = 0
      state.seen_subscription_prompt_at_signup = false
      state.seen_subscription_prompt_at_10th_session = false
      state['yourLikesAtTopPrompt'] = {
        hasShownAt10thRecommendation: false,
        lastShownAt: [],
      }
    },
    updateRefreshNotificationVisibility: (
      state,
      { payload }: PayloadAction<boolean>
    ) => {
      state.shouldRefreshLikesPromptShow = payload
    },
    updateReferAward: (
      state,
      {
        payload,
      }: PayloadAction<'referrer' | 'referee' | referrer_msg | 'reset'>
    ) => {
      // TODO: superlike referral disabled now. Once enabled, comment out these code
      switch (payload) {
        // case 'referee':
        //   state.isAwardedAsReferee = true
        //   break
        // case 'referrer':
        //   state.isAwardedAsReferrer = true
        //   break
        // case 'No referrer found':
        //   state.isAwardFailed = true
        //   break
        // case 'Not valid':
        //   state.isAwardFailed = true
        //   break
        default:
          state.isAwardFailed = false
          state.isAwardedAsReferee = false
          state.isAwardedAsReferrer = false
      }
    },
    setUsers: (state, { payload }: PayloadAction<TUser>) => {
      state.users = { ...state.users, [payload.id]: payload }
    },
    updateNumberOfSessionsOnCurrentWeek: (state) => {
      const isNew = isNewWeek(state.weekStartDate)
      if (isNew) {
        ampli.weeklyTotalSessions({
          numberOfSessions: state?.numberOfSessionsOfTheCurrentWeek || 1,
          weeks: getWeek(new Date(), { weekStartsOn: 1 }),
        })
        state.numberOfSessionsOfTheCurrentWeek = 1
        state.weekStartDate = startOfWeek(new Date(), { weekStartsOn: 1 })
      } else {
        if (state.numberOfSessionsOfTheCurrentWeek) {
          const newCount = state.numberOfSessionsOfTheCurrentWeek + 1
          state.numberOfSessionsOfTheCurrentWeek = newCount
        }
      }
      state.total_number_of_sessions = state.total_number_of_sessions + 1
    },
    updateNumberOfProfilesExplored: (
      state,
      { payload }: PayloadAction<{ type: 'increment' | 'reset'; id: string }>
    ) => {
      if (payload.type == 'increment') {
        if (!state?.numberOfProfilesExplored) {
          state.numberOfProfilesExplored = [payload.id]
          return
        }
        if (state?.numberOfProfilesExplored?.indexOf(payload.id) == -1) {
          state.numberOfProfilesExplored = [
            ...state.numberOfProfilesExplored,
            payload.id,
          ]
        }
      } else if (payload.type == 'reset') {
        state.numberOfProfilesExplored = []
      }
    },
    updateReferralShareScreenSeen: (state) => {
      if (state.numberOfProfilesExplored?.length > 0) {
        state.seen_REFERRAL_SHARE_TO_FRIENDS_at_explored_profile =
          state.numberOfProfilesExplored?.length || 0
      } else {
        state.seen_REFERRAL_SHARE_TO_FRIENDS_at_explored_profile = 0
      }
    },
    updateCheckScreens: (state, { payload }: PayloadAction<string[]>) => {
      state.check_screens = payload
    },
    updateAwards: (state, { payload }: PayloadAction<TAwards>) => {
      state.awards = payload
    },
    updateForceUpdateSequences: (
      state,
      { payload }: PayloadAction<boolean>
    ) => {
      if (payload) {
        state.forUpdateSequences = []
      } else {
        const latest = { time: new Date().getTime() }
        const all = [...(state.forUpdateSequences || []), latest]
        state.forUpdateSequences = all
      }
    },
    updateHowToReachSurveySeenSequence: (
      state,
      { payload }: PayloadAction<boolean>
    ) => {
      if (payload) {
        state.howToReachSurveySeenSequence = []
      } else {
        const latest = { time: new Date().getTime() }
        const all = [...(state.howToReachSurveySeenSequence || []), latest]
        state.howToReachSurveySeenSequence = all
      }
    },
    updateSeenEnablePushNotificationPreferences: (
      state,
      { payload }: PayloadAction<boolean>
    ) => {
      if (payload) {
        state.seenEnablePushNotificationPreferences = []
        return
      }
      const latest = { time: new Date().getTime() }
      const all = [
        ...(state.seenEnablePushNotificationPreferences || []),
        latest,
      ]
      state.seenEnablePushNotificationPreferences = all
    },
    updateUserQuotes: (state, { payload }: PayloadAction<TUserQuote[]>) => {
      state.userQuotes = payload
    },
    setMatchedUserQuotes: (
      state,
      { payload }: PayloadAction<{ key: string; value: TUserQuote[] }>
    ) => {
      if (!state.matchedUserQuotes?.[payload.key]) {
        state.matchedUserQuotes = {
          ...state.matchedUserQuotes,
          [payload.key]: payload.value,
        }
      }
    },
    updateSubscriptionPromptSeen: (
      state,
      { payload }: PayloadAction<'signup' | '10th_session'>
    ) => {
      if (payload == 'signup') {
        state.seen_subscription_prompt_at_signup = true
      } else if (payload == '10th_session') {
        state.seen_subscription_prompt_at_10th_session = true
      }
    },
    updateSubscriptionPromptOfYourLikesAtTop: (state) => {
      if (!Object.keys(state).includes('yourLikesAtTopPrompt')) {
        state['yourLikesAtTopPrompt'] = {
          hasShownAt10thRecommendation: true,
          lastShownAt: [new Date().getTime()],
        }
        return
      }
      state.yourLikesAtTopPrompt.hasShownAt10thRecommendation = true
      const seen_at = state.yourLikesAtTopPrompt.lastShownAt || []
      state.yourLikesAtTopPrompt.lastShownAt = [
        ...seen_at,
        new Date().getTime(),
      ]
    },
  },
  name: 'authSlice',
  extraReducers: (builder) => {
    builder.addCase(
      getUserThunk.fulfilled,
      (state, { payload }: PayloadAction<TUser>) => {
        state.user = payload
        state.isUserFetchLoading = false
      }
    ),
      builder.addCase(getUserThunk.pending, (state) => {
        state.isUserFetchLoading = true
      }),
      builder.addCase(getUserThunk.rejected, (state) => {
        state.isUserFetchLoading = false
        state.user = null
        state.refreshToken = null
        state.token = null
        state.isLoggedIn = false
      }),
      builder.addCase(
        setNumberOfLikesSentIncrementThunk.fulfilled,
        (state, { payload }: PayloadAction<number>) => {
          state.numberOfLikesSent = payload
        }
      ),
      builder.addCase(
        getUserPreferenceThunk.fulfilled,
        (state, { payload }: PayloadAction<TUserPreference>) => {
          state.preference = payload
          if (payload && payload.max_distance) {
            state.defaultDistancePointer = STEPS.indexOf(
              getClosest({ max_distance: payload.max_distance })
            )
            state.defaultAgeRange = [payload?.min_age, payload?.max_age]
          }
        }
      )
  },
})
export const {
  setLoggedIn,
  setToken,
  setRefreshToken,
  setUser,
  setRefreshLoading,
  setReFreshTokenTry,
  setForceSignin,
  onLogout,
  updateRefreshNotificationVisibility,
  updateReferAward,
  setUsers,
  updateNumberOfSessionsOnCurrentWeek,
  updateNumberOfProfilesExplored,
  updateReferralShareScreenSeen,
  updateCheckScreens,
  updateAwards,
  updateForceUpdateSequences,
  updateHowToReachSurveySeenSequence,
  updateSeenEnablePushNotificationPreferences,
  updateUserQuotes,
  setMatchedUserQuotes,
  updateSubscriptionPromptSeen,
  updateSubscriptionPromptOfYourLikesAtTop,
} = UserSlice.actions
export default UserSlice.reducer
