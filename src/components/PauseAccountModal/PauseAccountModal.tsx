import React from 'react'
import { PauseAccountModalProps } from './PauseAccountModal.props'
import PauseModalImage from '../../assets/images/Settings/pauseImage.png'
import { translate } from '../../i18n'
import { Box } from '../Box'
import FastImage from 'react-native-fast-image'
import { RestyleText } from '../ReStyleText'
import { ReStyleButtonContainer } from '../ButtonContainer/ButtonContainer'
import { Modal } from 'react-native-paper'
import { TouchableOpacity } from 'react-native'
import { StyleSheet } from 'react-native'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants'
import { palette, typography } from '../../theme'
import { IS_BIG_SCREEN, IS_IOS } from '../../constants/breakpoint'


// import { ampli } from '../../ampli'
const MARGIN_X_MODAL = SCREEN_WIDTH * 0.07
const IMAGE_SIZE = SCREEN_WIDTH * 0.6
/* Font Size - iPhone 11
* Title: 27
* Description: 14
* Button: 16
* Cancel: 14
*/
const TITLE_FONT_SIZE = SCREEN_WIDTH * 0.0675 * (IS_BIG_SCREEN ? 0.815 : 1.068)
const DESC_FONT_SIZE = SCREEN_WIDTH * 0.0675 * (IS_BIG_SCREEN ? 0.425 : 0.555)
const BUTTON_FONT_SIZE = SCREEN_WIDTH * 0.0675 * (IS_BIG_SCREEN ? 0.485 : 0.635)
const CANCEL_FONT_SIZE = SCREEN_WIDTH * 0.0675 * (IS_BIG_SCREEN ? 0.425 : 0.555)

const PauseAccountModal = ({
  visible,
  onCloseModal,
  onCancelPress,
}: PauseAccountModalProps) => {
  return (
    <Modal
      visible={visible}
      theme={{
        colors: {
          backdrop: 'grey',
        },
      }}
      onDismiss={() => onCloseModal()}
      contentContainerStyle={styles.modalContainer}>
      {/* =-=-= Image Container =-=-= */}
      <Box marginTop={'large'} alignItems="center">
        <FastImage source={PauseModalImage} style={styles.imgStyle} />
      </Box>
      {/* =-=-= Content Container =-=-= */}
      <Box marginHorizontal={'thirty'}>
        <RestyleText
          fontFamily={typography['TiemposHeadline-Semibold']}
          style={styles.titleStyle}>
          {translate('pauseAccountModal.title')}
        </RestyleText>
        <RestyleText
          fontFamily={typography['poppins-medium']}
          style={styles.descStyle}>
          {translate('pauseAccountModal.description')}
        </RestyleText>
        <ReStyleButtonContainer style={styles.buttonContainer}>
          {/* =-=-= Ok Button =-=-= */}
          <TouchableOpacity onPress={onCloseModal} style={styles.button}>
            <RestyleText style={styles.buttonLabel}>
              {translate('pauseAccountModal.okGotIt')}
            </RestyleText>
          </TouchableOpacity>
        </ReStyleButtonContainer>
      </Box>
      {onCancelPress && (
        <ReStyleButtonContainer
          style={styles.cancel}
          onPress={() => onCancelPress()}>
          <RestyleText fontFamily={typography.poppins} style={styles.cancelTextStyle}>
            {translate('common.cancel')}
          </RestyleText>
        </ReStyleButtonContainer>
      )}
    </Modal>
  )
}

export default PauseAccountModal

export const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-start',
    alignContent: 'center',
    alignSelf: 'center',
    borderRadius: 10,
    maxHeight: SCREEN_HEIGHT * (IS_IOS ? 0.62 : 0.58),
    marginHorizontal: MARGIN_X_MODAL,
    backgroundColor: palette.white,
  },
  imgStyle: {
    width: IMAGE_SIZE,
    height: IMAGE_SIZE,
  },
  titleStyle: {
    fontSize: TITLE_FONT_SIZE,
  },

  descStyle: {
    marginTop: 15,
    fontSize: DESC_FONT_SIZE,
    color: palette.bold,
    paddingRight: 20,
  },
  buttonContainer: {
    marginTop: 35,
    alignItems: 'flex-start',
  },
  button: {
    backgroundColor: palette.primary,
    borderRadius: 30,
    paddingVertical: 16,
    paddingHorizontal: 32,
  },
  buttonLabel: {
    fontFamily: typography['poppins-medium'],
    fontSize: BUTTON_FONT_SIZE,
    color: palette.white,
  },
  cancel: { 
    alignItems: 'center', 
    marginTop: 60 
  },
  cancelTextStyle: {
    fontSize: CANCEL_FONT_SIZE
  }
})
