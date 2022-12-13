import React from 'react'
import * as Amplitude from 'expo-analytics-amplitude'

import { useMutation } from 'react-query'
import { TouchableOpacity, View, StyleSheet } from 'react-native'
import FastImage from 'react-native-fast-image'

import { updateUserProfile } from '../../../fetchers/users'
import { TUser, TUserUpdateRequest } from '../../../fetchers/users.types'
import { AMPLITUDE_PICK_NOTIFICATION_PREFERENCE } from '../../../constants/amplitude'
import Text from '../../Text'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../../constants/layout'
import XIcon from '../../../assets/icons/x-icon.png'
import { Color } from '../../../theme/color'
import { theme } from '../../../theme'
import { translate } from '../../../i18n'
import { useDispatch } from 'react-redux'
import { AppDispatch, getUserThunk } from '../../../store'

type Props = {
  onClose: () => void
  conversationUser: TUser
}

const NotificationAlert = ({ onClose, conversationUser }: Props) => {
  const dispatch = useDispatch<AppDispatch>()
  const { mutate: mutateUpdateUserProfile } = useMutation(
    (body: TUserUpdateRequest) => updateUserProfile(body),
    {
      onSuccess: (response: TUser) => {
        if (response) {
          dispatch(getUserThunk())
          Amplitude.setUserPropertiesAsync({
            notifications: response.push_enabled_new_messages,
          })
          Amplitude.logEventWithPropertiesAsync(
            AMPLITUDE_PICK_NOTIFICATION_PREFERENCE,
            {
              notifications: response.push_enabled_new_messages,
            }
          )
        }
      },
    }
  )

  const onActivateNotifications = async () => {
    await mutateUpdateUserProfile({
      push_enabled_new_messages: true,
    })
    onClose()
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={onClose} style={styles.onCloseContainer}>
        <FastImage source={XIcon} style={styles.imageStyle} />
      </TouchableOpacity>
      <Text weight="bold" size={16}>
        {translate('notificationAlert.seeWhenReplies', {
          firstName: conversationUser?.first_name,
        })}
      </Text>
      <Text
        weight="bold"
        color="gray"
        align="center"
        style={styles.notificationText}>
        {translate('notificationAlert.turnOnNotifications', {
          gender: conversationUser?.gender === 'FEMALE' ? 'she' : 'he',
        })}
      </Text>
      <TouchableOpacity
        onPress={onActivateNotifications}
        style={styles.enableContainer}>
        <Text size={16} color="white" font="nats">
          {translate('notificationAlert.enable')}
        </Text>
      </TouchableOpacity>
    </View>
  )
}

export default NotificationAlert

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.snuffWhite,
    height: SCREEN_HEIGHT * 0.2,
    minHeight: 200,
    flexDirection: 'column',
    alignItems: 'center',
    padding: 10,
  },
  onCloseContainer: { alignSelf: 'flex-end', right: 10, top: 10 },
  imageStyle: { width: 18, height: 18 },
  notificationText: {
    marginHorizontal: SCREEN_WIDTH * 0.1,
    marginVertical: 15,
  },
  enableContainer: {
    backgroundColor: Color.PURPLE,
    borderRadius: 25,
    height: 40,
    width: SCREEN_WIDTH * 0.6,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginVertical: 10,
    paddingHorizontal: 20,
  },
})
