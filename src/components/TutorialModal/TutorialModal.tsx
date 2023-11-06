import React, { useEffect } from 'react'
import { View, Text, TouchableOpacity } from 'react-native'

import { TutorialModalProps } from './TutorialModal.props'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants/layout'
import { styles } from './TutorialModal.styled'
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated'
import Modal from 'react-native-modal'
import { RestyleText } from '../ReStyleText'
import { dynamicCSS } from '../../utils/styleUtils'

const TutorialModal = ({
  visible,
  onClose,
  onOk,
  tutorial,
  islikedPage,
  okText = 'Ok, got it',
}: TutorialModalProps) => {
  const isExpanding = useSharedValue(0)
  const containerStyle = useAnimatedStyle(() => ({
    height: SCREEN_HEIGHT,
    width: SCREEN_WIDTH,
    alignItems: 'center',
    justifyContent: 'center',
  }))

  useEffect(() => {
    if (visible) {
      isExpanding.value = withTiming(1, {
        duration: 300,
      })
    }
  }, [visible])

  return (
    <Modal
      animationIn={'zoomIn'}
      animationOut={'zoomOut'}
      animationInTiming={300}
      animationOutTiming={300}
      backdropOpacity={0.1}
      onBackdropPress={() => onClose()}
      isVisible={visible}
      style={dynamicCSS('marginLeft', 0)}>
      <Animated.View style={containerStyle}>
        <View style={styles.innerContainer} />
        <View
          style={[
            styles.innerMostContainer,
            {
              width: islikedPage ? SCREEN_WIDTH * 0.8 : SCREEN_WIDTH * 0.77,
              top: !islikedPage ? SCREEN_HEIGHT * 0.24 : undefined,
            },
          ]}>
          <RestyleText
            letterSpacing={-0.7}
            lineHeight={38}
            style={styles.tutorialText}>
            {tutorial}
          </RestyleText>
          <View style={styles.selfView}></View>
          <TouchableOpacity onPress={onOk} style={styles.okayContainer}>
            <Text style={styles.okTextStyle}>{okText}</Text>
          </TouchableOpacity>
        </View>
      </Animated.View>
    </Modal>
  )
}

export default TutorialModal
