import store from '../store'
import { axios } from './axios'
import {
  URL_USERS_VALIDATE_PROFILE,
  URL_USERS_UPDATE_PROFILE,
  URL_USERS_ME,
  URL_USERS_PREFERENCES,
  URL_USERS_UPDATE_PREFERENCES,
  URL_USERS_PROFILE,
  URL_USERS_DELETE,
  URL_USERS_INTERESTED,
  URL_USERS_RECOMMENDATIONS,
  URL_USER_UPDATE_PUSH_TOKEN,
  URL_USER_PUSH_NOTIFICATION_NEW_MESSAGE,
  URL_USERS_COUNTERS,
  URL_USER_HISTORY,
} from './urls'
import {
  TUserProfileCompletedResponse,
  TUser,
  TUserUpdateRequest,
  TUserPreference,
  TUserProfileResponse,
  TUserUpsertPushTokenRequest,
  TPushNotificationNewMessageRequest,
  TCounters,
  TUserHistoryResponse,
  TUserHistoryRequest,
  RecommendedUser,
} from './users.types'
import { AMPLITUDE_DELETE_USER } from '../constants/amplitude'
import * as Amplitude from 'expo-analytics-amplitude'

export const validateUserProfile =
  async (): Promise<TUserProfileCompletedResponse> => {
    const res = await axios.post(URL_USERS_VALIDATE_PROFILE.path(), {})
    return res?.data?.data
  }

export const updateUserProfile = async (
  body: TUserUpdateRequest
): Promise<TUser> => {
  const res = await axios.put(URL_USERS_UPDATE_PROFILE.path(), body)
  return res?.data?.data
}

export const getMe = async (): Promise<TUser> => {
  const config = store?.getState()?.auth?.token
  if (config) {
    const res = await axios.get(URL_USERS_ME.path())
    return res?.data?.data
  } else {
    return Promise.reject('Token invalid')
  }
}

export const getUserPreference = async (): Promise<TUserPreference> => {
  const res = await axios.get(URL_USERS_PREFERENCES.path())
  return res?.data?.data
}

export const updateUserPreference = async (
  body: TUserPreference
): Promise<TUserPreference> => {
  const res = await axios.post(URL_USERS_UPDATE_PREFERENCES.path(), body)
  return res?.data?.data
}

export const getUserProfile = async (
  userId: string
): Promise<TUserProfileResponse> => {
  const config = store?.getState().auth?.token
  if (config) {
    const res = await axios.get(URL_USERS_PROFILE.path({ id: userId }))
    return res?.data?.data
  } else {
    return Promise.reject('Token invalid')
  }
}

export const deleteUserAccount = async (
  reasons: string[]
): Promise<{ message: string }> => {
  const res = await axios.post(URL_USERS_DELETE.path(), {
    delete_reasons: reasons,
  })
  Amplitude.setUserPropertiesAsync({
    num_matches: res.data.num_matches,
    delete_reasons: reasons,
  })
  Amplitude.logEventWithPropertiesAsync(AMPLITUDE_DELETE_USER, {
    num_matches: res.data.num_matches,
    delete_reasons: reasons,
  })
  return res?.data?.data
}

export const getUserInterested = async (): Promise<TUser[]> => {
  const res = await axios.get(URL_USERS_INTERESTED.path())
  return res?.data?.data
}

export const getUserRecommendations = async (): Promise<RecommendedUser[]> => {
  const res = await axios.get(URL_USERS_RECOMMENDATIONS.path())
  return res.data.data
}

export const upsertUserPushToken = async (
  body: TUserUpsertPushTokenRequest
): Promise<{ msg: string }> => {
  const res = await axios.post(URL_USER_UPDATE_PUSH_TOKEN.path(), body)
  return res?.data?.data
}

export const pushNotificationNewMessage = async (
  body: TPushNotificationNewMessageRequest
): Promise<{ msg: string }> => {
  const res = await axios.post(
    URL_USER_PUSH_NOTIFICATION_NEW_MESSAGE.path(),
    body
  )
  return res?.data?.data
}

export const getCounters = async (): Promise<TCounters> => {
  const res = await axios.get(URL_USERS_COUNTERS.path())
  return res?.data?.data
}

export const createUserHistory = async (
  body: TUserHistoryRequest
): Promise<TUserHistoryResponse> => {
  const response = await axios.post(URL_USER_HISTORY.path(), body)
  return response?.data?.data
}
