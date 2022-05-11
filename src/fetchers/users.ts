import { axios, axiosParams } from './axios'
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
} from './users.types'

export const validateUserProfile =
  async (): Promise<TUserProfileCompletedResponse> => {
    const res = await axios.post(
      URL_USERS_VALIDATE_PROFILE.path(),
      {},
      await axiosParams()
    )
    return res?.data?.data
  }

export const updateUserProfile = async (
  body: TUserUpdateRequest
): Promise<TUser> => {
  const res = await axios.put(
    URL_USERS_UPDATE_PROFILE.path(),
    body,
    await axiosParams()
  )
  return res?.data?.data
}

export const getMe = async (): Promise<TUser> => {
  const config = await axiosParams()
  if (Object.keys(config).length > 0) {
    const res = await axios.get(URL_USERS_ME.path(), config)
    return res?.data?.data
  } else {
    return Promise.reject('Token invalid')
  }
}

export const getUserPreference = async (): Promise<TUserPreference> => {
  const res = await axios.get(URL_USERS_PREFERENCES.path(), await axiosParams())
  return res?.data?.data
}

export const updateUserPreference = async (
  body: TUserPreference
): Promise<TUserPreference> => {
  const res = await axios.post(
    URL_USERS_UPDATE_PREFERENCES.path(),
    body,
    await axiosParams()
  )
  return res?.data?.data
}

export const getUserProfile = async (
  userId: string
): Promise<TUserProfileResponse> => {
  const config = await axiosParams()
  if (Object.keys(config).length > 0) {
    const res = await axios.get(
      URL_USERS_PROFILE.path({ id: userId }),
      await axiosParams()
    )
    return res?.data?.data
  } else {
    return Promise.reject('Token invalid')
  }
}

export const deleteUserAccount = async (
  reasons: string[]
): Promise<{ message: string }> => {
  const res = await axios.post(
    URL_USERS_DELETE.path(),
    {
      delete_reasons: reasons,
    },
    await axiosParams()
  )
  return res?.data?.data
}

export const getUserInterested = async (): Promise<TUser[]> => {
  const res = await axios.get(URL_USERS_INTERESTED.path(), await axiosParams())
  return res?.data?.data
}

export const getUserRecommendations = async (): Promise<TUser[]> => {
  const res = await axios.get(
    URL_USERS_RECOMMENDATIONS.path(),
    await axiosParams()
  )
  return res.data.data
}

export const upsertUserPushToken = async (
  body: TUserUpsertPushTokenRequest
): Promise<{ msg: string }> => {
  const res = await axios.post(
    URL_USER_UPDATE_PUSH_TOKEN.path(),
    body,
    await axiosParams()
  )
  return res?.data?.data
}

export const pushNotificationNewMessage = async (
  body: TPushNotificationNewMessageRequest
): Promise<{ msg: string }> => {
  const res = await axios.post(
    URL_USER_PUSH_NOTIFICATION_NEW_MESSAGE.path(),
    body,
    await axiosParams()
  )
  return res?.data?.data
}

export const getCounters = async (): Promise<TCounters> => {
  const res = await axios.get(URL_USERS_COUNTERS.path(), await axiosParams())
  return res?.data?.data
}
