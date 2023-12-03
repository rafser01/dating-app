import React, { useEffect } from 'react'
import { Image, Linking, Platform } from 'react-native'
import Modal from 'react-native-modal'
import {
  APP_STORE_LINK,
  PLAY_STORE_LINK,
  SCREEN_HEIGHT,
  SCREEN_WIDTH,
} from '../../../constants'
import { captureException } from '../../../utils/sentry'
import { Box } from '../../../components/Box'
import { StyleSheet } from 'react-native'
import { palette, typography } from '../../../theme'
import { RestyleText } from '../../../components/ReStyleText'
import { ReStyleButtonContainer } from '../../../components/ButtonContainer/ButtonContainer'
import { translate } from '../../../i18n'
import GatherLogo from '../../../assets/icons/BottomTab/gather.png'
import CloseIcon from '../../../assets/icons/x-icon.png'
import { useDispatch } from 'react-redux'
import { AppDispatch, updateForceUpdateSequences } from '../../../store'
export interface TForceUpdateProps {
  isVisible: boolean
  setIsLowerThanMinimumVersion: (value: boolean) => void
}
export const ForceUpdate = ({
  isVisible,
  setIsLowerThanMinimumVersion,
}: TForceUpdateProps) => {
  const dispatch = useDispatch<AppDispatch>()

  useEffect(() => {
    dispatch(updateForceUpdateSequences(false))
  }, [])
  const onPress = () => {
    if (Platform.OS == 'android') {
      const link = PLAY_STORE_LINK
      Linking.canOpenURL(link)
        .then((supported) => {
          if (supported) {
            Linking.openURL(link)
            setIsLowerThanMinimumVersion(false)
          }
        })
        .catch((e) => captureException(e as Error, '', ''))
    } else {
      const link = APP_STORE_LINK
      Linking.canOpenURL(link)
        .then((supported) => {
          if (supported) {
            Linking.openURL(link)
            setIsLowerThanMinimumVersion(false)
          }
        })
        .catch()
    }
  }

  return (
    <Modal
      isVisible={isVisible}
      style={styles.modalStyle}
      animationIn="slideInUp"
      animationInTiming={400}
      animationOut="slideOutDown"
      animationOutTiming={400}
      backdropOpacity={0.25}
      backdropTransitionInTiming={400}
      backdropTransitionOutTiming={400}
      onBackdropPress={() => setIsLowerThanMinimumVersion(false)}>
      <Box bg="white" style={styles.container}>
        {/* =-=-= logo wrapper =-=- */}
        <Box bg="primary" style={styles.imgContainer}>
          <Image style={styles.imgStyle} source={GatherLogo} />
        </Box>
        {/*  =-=-= close button =-=-= */}
        <Box style={styles.closeContainer}>
          <ReStyleButtonContainer
            hitSlop={{ top: 20, left: 20, right: 20, bottom: 20 }}
            onPress={() => setIsLowerThanMinimumVersion(false)}>
            <Image style={styles.closeButtonStyle} source={CloseIcon} />
          </ReStyleButtonContainer>
        </Box>
        {/* =-=-= title container */}
        <Box alignItems="center">
          <RestyleText style={styles.titleStyle}>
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
            onPress={() => onPress()}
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
    // this is for modal bottom issue. check real device not work undo this.
    borderTopLeftRadius: SCREEN_WIDTH * 0.03,
    borderTopRightRadius: SCREEN_WIDTH * 0.03,
    height: SCREEN_HEIGHT * 0.4,
    alignItems: 'center',
  },
  imgContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    
    borderRadius: 40,
    borderColor: palette.white,
    borderWidth: 4,
    top: -(SCREEN_HEIGHT * 0.043),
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
    height: 42,
    width: 42,
    tintColor: palette.white,
  },
  titleStyle: {
    fontSize: SCREEN_WIDTH * 0.0675 * 1.11,
    fontFamily: typography['TiemposHeadline-Bold'],
  },
  descStyle: {
    fontSize: SCREEN_WIDTH * 0.0675 * 0.515,
    paddingVertical: SCREEN_HEIGHT * 0.033,
    paddingHorizontal: 20,
  },
  buttonText: {
    fontSize: SCREEN_WIDTH * 0.0675 * .635,
    color: palette.white,
  },
  buttonContainer: {
    paddingHorizontal: 22,
    paddingVertical: 16,
    backgroundColor: palette.primary,
    borderRadius: 40,
  },
})