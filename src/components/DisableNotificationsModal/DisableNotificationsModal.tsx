import React from 'react'
import { DisableNotificationsModalProps } from './DisableNotificationsModal.props'
import {
  ButtonCancelWrapper,
  ButtonWrapper,
  DisableNotificationsImage,
  DisableNotificationsImageContainer,
  DisableNotificationsModalButtonContainer,
  DisableNotificationsModalContentContainer,
  DisableNotificationsParagraph,
  DisableNotificationsTitle,
} from './DisableNotificationsModal.styled'
import DisableNotifications from '../../assets/images/disable-notifications-image.png'
import { palette, typography } from '../../theme'
import { translate } from '../../i18n'
import { ampli } from '../../ampli'
import { SCREEN_WIDTH } from '../../constants'
import Modal from 'react-native-modal'
import { Box } from '../Box'
import { RestyleText } from '../ReStyleText'
import { dynamicCSS } from '../../utils/styleUtils'
import { StyleSheet } from 'react-native'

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
    <Modal
      backdropColor={palette.grey8}
      isVisible={visible}
      onBackdropPress={() => onClose(false)}
      style={styles.modal}>
      <Box style={dynamicCSS('paddingVertical', 50)}>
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
            <RestyleText
              fontSize={14}
              fontFamily={typography['poppins-medium']}>
              {translate('disableNotificationsModal.enableNotifications')}
            </RestyleText>
          </ButtonWrapper>
          <ButtonCancelWrapper onPress={onNotNowPressHandle}>
            <RestyleText
              fontSize={14}
              fontFamily={typography['poppins-medium']}>
              {translate('disableNotificationsModal.notNow')}
            </RestyleText>
          </ButtonCancelWrapper>
        </DisableNotificationsModalButtonContainer>
      </Box>
    </Modal>
  )
}

export default DisableNotificationsModal
const styles = StyleSheet.create({
  modal: {
    position: 'absolute',
    bottom: -20,
    left: -20,
    right: 0,
    backgroundColor: palette.white,
    width: SCREEN_WIDTH,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
})
