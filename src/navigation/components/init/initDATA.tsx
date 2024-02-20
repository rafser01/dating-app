import React, { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { phone } from 'phone'
import crashlytics from '@react-native-firebase/crashlytics'
import * as Sentry from '@sentry/react-native'
import DeviceInfo, { isEmulator } from 'react-native-device-info'
import {
  AppDispatch,
  RootState,
  getUserPreferenceThunk,
  getUserThunk,
  updateCheckScreens,
  updateReferAward,
  updateUserQuotes,
} from '../../../store'

import { normalizePhone } from '../../../utils/normalize-phone'
import { ampli } from '../../../ampli'
import { captureException } from '../../../utils/sentry'
import { useMutation } from 'react-query'
import {
  TUserHistoryRequest,
  TUserUpdateRequest,
  TUserUpsertPushTokenRequest,
} from '../../../fetchers/users.types'
import {
  checkScreens,
  createUserEvents,
  updateUserProfile,
  upsertUserPushToken,
} from '../../../fetchers/users'
import { Platform, Linking } from 'react-native'
import { handleDeepLinkAction } from '../../../service/DeepLink.service'
import { useDispatch } from 'react-redux'
import { registerForPushNotificationsAsync } from '../../../utils'
import {
  registerFCMToken,
  requestUserPermissionForFCMNotification,
} from '../../../utils/register-fcm-token'
import { getFeatureFlags } from '../../../fetchers/helper-api'
import {
  getSubsCriptionProductThunk,
  updateFeatureFlags,
  updateInitialLoader,
} from '../../../store/common'

import { getUserQuotes } from '../../../fetchers/user_quotes'
import { getConversationsThunk } from '../../../store/matches'
let deeplinkEvent

export const Init_Data = () => {
  const dispatch = useDispatch<AppDispatch>()
  const { user, isAwardFailed } = useSelector((state: RootState) => state.auth)
  const { mutate: mutateUserProfileShown } = useMutation(
    (body: TUserHistoryRequest) => createUserEvents(body),
    {
      onError: (e) => {
        captureException(e as Error, '', '')
      },
    }
  )
  useEffect(() => {
    const controller = new AbortController()
    if (user?.id) {
      getUserQuotes(user?.id, controller.signal).then((response) => {
        dispatch(updateUserQuotes(response))
        dispatch(updateInitialLoader(0))
      })
    }
    return () => {
      controller.abort()
    }
  }, [user?.id])
  const { mutate: mutateUpsertUserPushToken } = useMutation(
    (body: TUserUpsertPushTokenRequest) => upsertUserPushToken(body),
    {
      onError: (error) => {
        captureException(error as Error, '', '')
      },
    }
  )
  const handleDeepLink = ({ url }: { url: string }) => {
    handleDeepLinkAction({ path: url })
  }
  const isRequireToken = () => {
    if (
      user?.push_enabled_likes_refresh ||
      user?.push_enabled_new_likes ||
      user?.push_enabled_new_matches ||
      user?.push_enabled_new_messages
    ) {
      return true
    }
  }
  useEffect(() => {
    if (user) {
      if (
        phone(user?.mobile_number).isValid &&
        phone(user.mobile_number)?.countryCode
      ) {
        try {
          const user_id = normalizePhone(
            user?.mobile_number?.split(
              phone(user?.mobile_number || '')?.countryCode as string
            )[1]
          )
          ampli.identify(user_id)
        } catch (error) {
          captureException(
            error as Error,
            'Amplitude set user in case of existing user',
            ''
          )
        }
      }
      Sentry.setExtra('userMobile', user?.mobile_number)
      Sentry.setExtra('userId', user?.id)
      mutateUserProfileShown({
        event: 'profile_shown',
        platform: Platform.OS as 'ios' | 'android',
      })
    } else {
      dispatch(getUserThunk())
    }
    dispatch(getUserPreferenceThunk())
    DeviceInfo.getUniqueId().then((id) => Sentry.setExtra('deviceId', id))

    if (!deeplinkEvent) {
      deeplinkEvent = Linking.addEventListener('url', handleDeepLink)
    }

    return () => {
      deeplinkEvent?.remove()
    }
  }, [])
  const { mutate: mutateUpdateUserProfile } = useMutation(
    (body: TUserUpdateRequest) => updateUserProfile(body),
    {
      onSuccess: () => {
        dispatch(getUserThunk())
      },
      onError: (e) => captureException(e as Error, '', ''),
    }
  )
  useEffect(() => {
    dispatch(getConversationsThunk())
    dispatch(getSubsCriptionProductThunk())
    if (isRequireToken()) {
      const initializeExpoToken = async () => {
        const token = await registerForPushNotificationsAsync()
        return token
      }
      const initializeFCMToken = async () => {
        const response = await requestUserPermissionForFCMNotification()

        const fcmToken = await registerFCMToken()
        return { permission: response, fcmToken }
      }

      // Note: While we added permission two times from two packages, but permission will be asked one time

      const registerPN = async () => {
        const isVirtualDevice = await isEmulator()
        if (!isVirtualDevice) {
          const expoToken = await initializeExpoToken()
          const { permission, fcmToken } = await initializeFCMToken()
          // Note: We will remove expo push in near future. That's why did not considered expo token here
          if (!permission) {
            mutateUpdateUserProfile({
              push_enabled_likes_refresh: false,
              push_enabled_new_likes: false,
              push_enabled_new_matches: false,
              push_enabled_new_messages: false,
            })
          }
          mutateUpsertUserPushToken({
            expo_push_token: expoToken || '',
            fcm_push_token: fcmToken || '',
          })
        }
      }
      registerPN()
    }

    setUserDataInCrashReport()
  }, [])
  const setUserDataInCrashReport = async () => {
    await crashlytics().setUserId(user?.id || '')
    await crashlytics().setAttribute('mobile', user?.mobile_number || '')
  }

  useEffect(() => {
    checkScreens()
      .then((response) => {
        response?.length && dispatch(updateCheckScreens(response))
      })
      .catch((e) => {
        captureException(e as Error, '', '')
      })
    getFeatureFlags()
      .then((response) => {
        dispatch(
          updateFeatureFlags({
            feature_dc_chicago_campaign:
              response?.feature_dc_chicago_campaign || false,
          })
        )
      })
      .catch((e) => captureException(e as Error, '', ''))
  }, [])
  useEffect(() => {
    if (isAwardFailed) {
      // TODO: commended regular referral award
      // navigation.navigate('REFER', { screen: 'NotQualifyForRefer' })
      dispatch(updateReferAward('reset'))
    }
  }, [isAwardFailed])
  return <></>
}
