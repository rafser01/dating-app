import React from 'react'
import { DisableNotificationsModalProps } from './DisableNotificationsModal.props'
import {
  DisableNotificationsImage,
  DisableNotificationsImageContainer,
  DisableNotificationsModalButtonContainer,
  DisableNotificationsModalContent,
  DisableNotificationsModalContentContainer,
  DisableNotificationsParagraph,
  DisableNotificationsTitle,
} from './DisableNotificationsModal.styled'
import DisableNotifications from '../../assets/images/disable-notifications-image.png'
import Button from '../Button'
import { TouchableOpacity, Text } from 'react-native'
import { theme } from '../../theme'

const DisableNotificationsModal = ({
  visible,
  onClose,
  onOk,
  notNowAction,
}: DisableNotificationsModalProps) => {
  return (
    <DisableNotificationsModalContent
      visible={visible}
      onDismiss={() => onClose(false)}
      contentContainerStyle={{
        shadowColor: theme.colors.transparent,
      }}>
      <DisableNotificationsImageContainer>
        <DisableNotificationsImage source={DisableNotifications} />
      </DisableNotificationsImageContainer>
      <DisableNotificationsModalContentContainer>
        <DisableNotificationsTitle>Are you sure?</DisableNotificationsTitle>
        <DisableNotificationsParagraph>
          By disabling notifications, you{"'"}ll miss new likes, matches and
          messages from other members.
        </DisableNotificationsParagraph>
        <DisableNotificationsModalButtonContainer>
          <Button onPress={() => onOk()}>Enable notifications</Button>
        </DisableNotificationsModalButtonContainer>
      </DisableNotificationsModalContentContainer>
      <TouchableOpacity
        onPress={() => {
          notNowAction()
          onClose(true)
        }}
        style={{ alignSelf: 'center', marginTop: 70 }}>
        <Text style={{ fontWeight: 'bold', marginTop: 10 }}>Not Now</Text>
      </TouchableOpacity>
    </DisableNotificationsModalContent>
  )
}

export default DisableNotificationsModal
