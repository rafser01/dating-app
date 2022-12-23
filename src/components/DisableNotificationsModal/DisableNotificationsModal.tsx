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
import { translate } from '../../i18n'
import { ampli } from '../../ampli'

const DisableNotificationsModal = ({
  visible,
  onClose,
  onOk,
  notNowAction,
}: DisableNotificationsModalProps) => {
  const onNotNowPressHandle = () => {
    notNowAction()
    onClose(true)
    ampli.clickNotNow()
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
        <DisableNotificationsTitle>
          {translate('disableNotificationsModal.areYouSure')}
        </DisableNotificationsTitle>
        <DisableNotificationsParagraph>
          {translate('disableNotificationsModal.description')}
        </DisableNotificationsParagraph>
      </DisableNotificationsModalContentContainer>
      <DisableNotificationsModalButtonContainer>
        <ButtonWrapper
          onPress={() => {
            onOk()
            ampli.clickEnableNotifications()
          }}>
          {translate('disableNotificationsModal.enableNotifications')}
        </ButtonWrapper>
        <ButtonCancelWrapper onPress={onNotNowPressHandle}>
          {translate('disableNotificationsModal.notNow')}
        </ButtonCancelWrapper>
      </DisableNotificationsModalButtonContainer>
    </DisableNotificationsModalContent>
  )
}

export default DisableNotificationsModal
