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
import DisableNotificationImgSrc from '../../assets/images/disableNotificationImage.png'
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
          <DisableNotificationsImage source={DisableNotificationImgSrc} />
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
        </DisableNotificationsModalButtonContainer>
      </Box>
      <RestyleText
        textAlign="center"
        fontSize={13}
        fontFamily={typography['poppins-medium']}
        style={dynamicCSS('bottom', -40)}
        onPress={onNotNowPressHandle}
        >
        {translate('disableNotificationsModal.notNow')}
      </RestyleText>
    </Modal>
  )
}

export default DisableNotificationsModal
const styles = StyleSheet.create({
  modal: {
    position: 'absolute',
    left: -10,
    top: '15%',
    backgroundColor: palette.white,
    width: SCREEN_WIDTH - 20,
    borderRadius: 20,
  },
})
