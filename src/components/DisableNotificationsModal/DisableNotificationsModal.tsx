import React from 'react'
import { DisableNotificationsModalProps } from './DisableNotificationsModal.props'
import {
  ButtonCancelWrapper,
  ButtonWrapper,
  DisableNotificationsImage,
  DisableNotificationsImageContainer,
  DisableNotificationsModalButtonContainer,
  DisableNotificationsModalContent,
  DisableNotificationsModalContentContainer,
  DisableNotificationsParagraph,
  DisableNotificationsTitle,
} from './DisableNotificationsModal.styled'
import DisableNotifications from '../../assets/images/disable-notifications-image.png'
import { theme } from '../../theme'

const DisableNotificationsModal = ({
  visible,
  onClose,
  onOk,
  notNowAction,
}: DisableNotificationsModalProps) => {
  const onNotNowPressHandle = () => {
    notNowAction()
    onClose(true)
  }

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
      </DisableNotificationsModalContentContainer>
      <DisableNotificationsModalButtonContainer>
        <ButtonWrapper onPress={() => onOk()}>
          Enable notifications
        </ButtonWrapper>
        <ButtonCancelWrapper onPress={onNotNowPressHandle}>
          Not Now
        </ButtonCancelWrapper>
      </DisableNotificationsModalButtonContainer>
    </DisableNotificationsModalContent>
  )
}

export default DisableNotificationsModal
