import React from 'react'
import { useState } from 'react'
import { useMutation, useQuery } from 'react-query'

import { getMe, updateUserProfile } from '../../fetchers/users'
import { TUserUpdateRequest, TUser } from '../../fetchers/users.types'
import SignUpTemplate from '../../templates/SignUpTemplate'
import { SignUpNotificationProps } from './SignUpNotification.props'
import { SignUpNotificationButton } from './SignUpNotification.styled'
import DisableNotificationsModal from '../../components/DisableNotificationsModal'
import { testAutomationIds } from '../../constants/testConfig'
import { Color } from '../../theme/color'
import { palette, theme, typography } from '../../theme'
import { translate } from '../../i18n'
import { registerForPushNotificationsAsync } from '../../utils'
import { requestUserPermissionForFCMNotification } from '../../utils/register-fcm-token'
import { ampli } from '../../ampli'
import { useDispatch } from 'react-redux'
import { AppDispatch, setUser } from '../../store'
import { SignUpWelcomeVersion } from '../SignUpWelcomeScreen'
import ProgressBar from '../../components/ProgressBar'
// import { onboardingProgress } from '../../service/helper'
import { addAuthBreadCrumbs } from '../../utils/sentry'
import { Box } from '../../components/Box'
import { RestyleText } from '../../components/ReStyleText'
import { StyleSheet } from 'react-native'
import { BASIC_INFO_STEPS } from '../../components/ProgressBar/ProgressBar.type'

const SignUpNotificationScreen = ({ navigation }: SignUpNotificationProps) => {
  const [isEnabled, setIsEnabled] = useState<boolean | null>(null)
  const [showConfirmModal, setShowConfirmModal] = useState<boolean>(false)
  // const [progress] = useState(
  //   onboardingProgress('SIGN_UP_NOTIFICATION_SCREEN', false)
  // )
  const dispatch = useDispatch<AppDispatch>()
  const { data: user, isLoading: loadingUser } = useQuery<TUser, Error>({
    queryKey: ['Me'],
    queryFn: () => getMe(),
  })

  const {
    mutate: mutateUpdateUserProfile,
    isLoading: loadingUpdateUserProfile,
  } = useMutation((body: TUserUpdateRequest) => updateUserProfile(body), {
    onSuccess: (response: TUser) => {
      dispatch(setUser(response))

      ampli.pickNotificationPreference({ notifications: isEnabled })
      addAuthBreadCrumbs(
        'SIGN_UP_NOTIFICATION_SCREEN',
        'click',
        'Pick Notification Preference'
      )
      navigation.navigate('SIGN_UP_ADDING_BASIC_INFO_SCREEN', {
        version: SignUpWelcomeVersion.ADDING_BASIC_INFO,
      })
    },
  })

  const handleNextPress = async (isEnabledValue?: boolean) => {
    const enabled = isEnabledValue !== undefined ? isEnabledValue : isEnabled
    if (enabled === null || !user) {
      return
    }

    await mutateUpdateUserProfile({
      push_enabled_new_likes: enabled,
      push_enabled_new_matches: enabled,
      push_enabled_new_messages: enabled,
      email_enabled_new_likes: enabled,
      email_enabled_new_matches: enabled,
      email_enabled_new_messages: enabled,
      pending_signup_step: 'SIGN_UP_ADDING_BASIC_INFO_SCREEN',
    })
  }

  return (
    <>
      <SignUpTemplate
        title={translate('signupNotfications.neverMissAMesasge')}
        disabled={isEnabled === null}
        loading={loadingUser || loadingUpdateUserProfile}
        onNextPress={handleNextPress}
        closeIcon={false}>
        {!showConfirmModal && (
          <Box marginTop={'xxl'}>
            <SignUpNotificationButton
              testID={testAutomationIds.testEnableNotification}
              style={
                isEnabled === null
                  ? styles.defaultButtonStyle
                  : isEnabled
                  ? styles.selectedButton
                  : styles.unSelectedButton
              }
              onPress={async () => {
                setIsEnabled(true)
                await registerForPushNotificationsAsync()
                await requestUserPermissionForFCMNotification()
              }}>
              <RestyleText
                fontFamily={typography['poppins']}
                style={styles.enableTextStyle(isEnabled)}>
                {translate('signupNotfications.enableNotifications')}
              </RestyleText>
            </SignUpNotificationButton>
            <SignUpNotificationButton
              testID={testAutomationIds.testDisableNotification}
              style={
                isEnabled === null
                  ? styles.defaultButtonStyle
                  : isEnabled === false
                  ? styles.selectedButton
                  : styles.unSelectedButton
              }
              onPress={() => {
                setShowConfirmModal(true)
              }}>
              <RestyleText
                fontFamily={typography['poppins']}
                style={styles.disableTextColor(isEnabled)}>
                {translate('signupNotfications.disableNotifications')}
              </RestyleText>
            </SignUpNotificationButton>
          </Box>
        )}
      </SignUpTemplate>
      <ProgressBar step={BASIC_INFO_STEPS.NOTIFICATION} type="BASIC_INFO" />
      <DisableNotificationsModal
        visible={showConfirmModal}
        onOk={async () => {
          setIsEnabled(true)
          setShowConfirmModal(false)
          await registerForPushNotificationsAsync()
        }}
        onClose={() => {
          setShowConfirmModal(false)
        }}
        notNowAction={() => {
          setIsEnabled(false)
        }}
      />
    </>
  )
}

export default SignUpNotificationScreen

const styles = StyleSheet.create({
  enableTextStyle: (isEnabled: boolean | null) => ({
    color:
      isEnabled === null || !isEnabled
        ? theme.colors.black
        : theme.colors.white,
    fontSize: 14,
    fontFamily: typography['poppins-medium'],
  }),
  disableTextColor: (isEnabled: boolean | null) => ({
    color:
      isEnabled === null || isEnabled ? theme.colors.black : theme.colors.white,
    fontSize: 14,
    fontFamily: typography['poppins-medium'],
  }),
  selectedButton: {
    backgroundColor: Color.PURPLE,
    alignSelf: 'flex-start',
    paddingHorizontal: 25,
    paddingVertical: 10,
  },
  unSelectedButton: {
    backgroundColor: palette.grey6,

    alignSelf: 'flex-start',
    paddingHorizontal: 25,
    paddingVertical: 10,
  },
  defaultButtonStyle: {
    backgroundColor: palette.grey6,

    alignSelf: 'flex-start',
    paddingHorizontal: 25,
    paddingVertical: 10,
  },
})
