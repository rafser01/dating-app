import React from 'react'
import { Image, Linking, Platform } from 'react-native'
import Modal from 'react-native-modal'
import {
  APP_STORE_LINK,
  PLAY_STORE_LINK,
  SCREEN_HEIGHT,
} from '../../../constants'
import { captureException } from '../../../utils/sentry'
import { Box } from '../../../components/Box'
import { StyleSheet } from 'react-native'
import { palette, typography } from '../../../theme'
import { RestyleText } from '../../../components/ReStyleText'
import { ReStyleButtonContainer } from '../../../components/ButtonContainer/ButtonContainer'
import { translate } from '../../../i18n'
export interface TForceUpdateProps {
  isVisible: boolean
}
export const ForceUpdate = ({ isVisible }: TForceUpdateProps) => {
  const onPress = () => {
    if (Platform.OS == 'android') {
      const link = PLAY_STORE_LINK
      Linking.canOpenURL(link)
        .then((supported) => {
          supported && Linking.openURL(link)
        })
        .catch((e) => captureException(e as Error, '', ''))
    } else {
      const link = APP_STORE_LINK
      Linking.canOpenURL(link)
        .then((supported) => {
          supported && Linking.openURL(link)
        })
        .catch()
    }
  }

  return (
    <Modal isVisible={isVisible} style={styles.modalStyle}>
      <Box bg="white" style={styles.container}>
        {/* =-=-= logo wrapper =-=- */}
        <Box bg="primary" style={styles.imgContainer}>
          <Image
            style={styles.imgStyle}
            source={require('../../../assets/icons/BottomTab/gather.png')}
          />
        </Box>
        {/*  =-=-= close button =-=-= */}
        <ReStyleButtonContainer style={styles.closeContainer}>
          <Image
            style={styles.closeButtonStyle}
            source={require('../../../assets/icons/x-icon.png')}
          />
        </ReStyleButtonContainer>
        {/* =-=-= title container */}
        <Box alignItems="center">
          <RestyleText
            fontFamily={typography['TiemposHeadline-Semibold']}
            style={styles.titleStyle}>
            {translate('forceUpdateModal.updateGather')}
          </RestyleText>
          <RestyleText
            fontFamily={typography.poppins}
            textAlign="center"
            paddingHorizontal={'ten'}
            style={styles.descStyle}>
            {translate('forceUpdateModal.youAreUsingAnOld')}
          </RestyleText>
          <ReStyleButtonContainer
            onPress={onPress}
            style={styles.buttonContainer}>
            <RestyleText
              fontFamily={typography['poppins-semibold']}
              style={styles.buttonText}>
              {translate('forceUpdateModal.updateNow')}
            </RestyleText>
          </ReStyleButtonContainer>
        </Box>
      </Box>
    </Modal>
  )
}

export const styles = StyleSheet.create({
  modalStyle: {
    justifyContent: 'flex-end',
    margin: 0,
  },
  container: {
    borderRadius: 15,
    height: SCREEN_HEIGHT * 0.38,
    alignItems: 'center',
  },
  imgContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 40,
    borderColor: palette.white,
    borderWidth: 4,
    top: -30,
  },
  closeContainer: {
    right: 20,
    top: 20,
    position: 'absolute',
  },
  closeButtonStyle: {
    height: 10,
    width: 10,
    tintColor: palette.black,
  },
  imgStyle: {
    height: 40,
    width: 40,
    tintColor: palette.white,
  },
  titleStyle: {
    fontSize: 28,
  },
  descStyle: {
    fontSize: 15,
    paddingVertical: SCREEN_HEIGHT * 0.033,
    paddingHorizontal: 30,
  },
  buttonText: {
    fontSize: 16,
    color: palette.white,
  },
  buttonContainer: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: palette.primary,
    borderRadius: 40,
  },
})
