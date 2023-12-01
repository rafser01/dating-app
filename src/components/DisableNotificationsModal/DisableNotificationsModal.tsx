import React from 'react'
import { DisableNotificationsModalProps } from './DisableNotificationsModal.props'
import { palette, typography } from '../../theme'
import { translate } from '../../i18n'
import { ampli } from '../../ampli'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants'
import Modal from 'react-native-modal'
import { Box } from '../Box'
import { RestyleText } from '../ReStyleText'
import { dynamicCSS } from '../../utils/styleUtils'
import { Platform, StyleSheet } from 'react-native'
import { IS_BIG_SCREEN, IS_IOS } from '../../constants/breakpoint'
import DisableNotifImageSrc from '../../assets/images/WelcomeSignUp/DisabledNotifImage.png'
import FastImage from 'react-native-fast-image'
import { ReStyleButtonContainer } from '../ButtonContainer/ButtonContainer'

const MARGIN_Y_MODAL = SCREEN_HEIGHT * (IS_BIG_SCREEN ? 0.175 : 0.15)
const IMAGE_SIZE = SCREEN_WIDTH * 0.55
const FONT_SIZE = SCREEN_WIDTH * 0.0675 * 1.40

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
      backdropOpacity={1}
      coverScreen={true}
      isVisible={visible}
      onBackdropPress={() => onClose(false)}
      style={styles.modal}>
      <Box style={dynamicCSS('paddingVertical', 24)}>
        <Box marginTop={'xl'} style={styles.imgContainer}>
          <FastImage style={styles.imgStyle} source={DisableNotifImageSrc} />
        </Box>
        <Box style={dynamicCSS('marginHorizontal', 30)}>
          <RestyleText
            marginTop={'medium'}
            fontSize={FONT_SIZE}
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
        <Box style={styles.enableButton}>
          <ReStyleButtonContainer
            style={styles.buttonContainer}
            onPress={() => {
              onOk()
              ampli.clickEnableNotifications()
            }}>
            <RestyleText
              fontSize={15}
              fontFamily={typography['poppins-medium']}
              color="white">
              {translate('disableNotificationsModal.enableNotifications')}
            </RestyleText>
          </ReStyleButtonContainer>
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
    marginHorizontal: SCREEN_WIDTH * 0.03,
    marginVertical: MARGIN_Y_MODAL,
    paddingVertical: 20,
    backgroundColor: palette.white,
    borderRadius: 20,
  },
  buttonContainer: {
    paddingHorizontal: 22,
    paddingVertical: 13,
    borderRadius: 35,
    backgroundColor: palette.primary
  },
  imgStyle: {
    width: IMAGE_SIZE + 100,
    height: IMAGE_SIZE,
  },
  imgContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  enableButton: {
    marginHorizontal: 30,
    flexDirection: 'row',
    marginTop: 50,
  },
})
