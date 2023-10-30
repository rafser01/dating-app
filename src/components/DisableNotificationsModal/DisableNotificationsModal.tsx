import React from 'react'
import { DisableNotificationsModalProps } from './DisableNotificationsModal.props'
import {
  ButtonWrapper,
  DisableNotificationsImage,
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
import { Platform, StyleSheet } from 'react-native'
import { IS_IOS } from '../../constants/breakpoint'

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
      <Box style={dynamicCSS('paddingVertical', 24)}>
        <Box marginTop={'xl'}>
          <DisableNotificationsImage source={DisableNotificationImgSrc} />
        </Box>
        <Box style={dynamicCSS('marginHorizontal', 30)}>
          <RestyleText
            marginTop={'medium'}
            fontSize={40}
            fontWeight={Platform.OS == 'ios' ? '800' : '100'}
            letterSpacing={0.5}
            fontFamily={
              IS_IOS
                ? typography.sourceSerif4
                : typography['SourceSerif4_18pt-Bold']
            }
            color="primary">
            {translate('disableNotificationsModal.areYouSure')}
          </RestyleText>
          <RestyleText
            fontFamily={typography['poppins-medium']}
            marginTop={'medium'}
            fontSize={15}
            fontWeight="400"
            lineHeight={26}
            color="black">
            {translate('disableNotificationsModal.description')}
          </RestyleText>
        </Box>
        <Box
          style={styles.enableButton}
          // marginTop={'fourty'} flexDirection='row' alignItems='center' paddingHorizontal={'twenty'}
        >
          <ButtonWrapper
            onPress={() => {
              onOk()
              ampli.clickEnableNotifications()
            }}>
            <RestyleText
              fontSize={14}
              fontFamily={typography['poppins-medium']}
              color="white">
              {translate('disableNotificationsModal.enableNotifications')}
            </RestyleText>
          </ButtonWrapper>
        </Box>
      </Box>
      <RestyleText
        textAlign="center"
        fontSize={14}
        fontFamily={typography['poppins-medium']}
        style={dynamicCSS('bottom', -40)}
        onPress={onNotNowPressHandle}>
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
  enableButton: { marginHorizontal: 30, flexDirection: 'row', marginTop: 50 },
})
