import React from 'react'
import { View, Text, TouchableOpacity, Modal, StyleSheet } from 'react-native'

import { TutorialModalProps } from './TutorialModal.props'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants/layout'
import { Color } from '../../theme/color'
import { theme } from '../../theme'

const TutorialModal = ({
  visible,
  onClose,
  onOk,
  tutorial,
  islikedPage,
  okText = 'Ok, got it',
}: TutorialModalProps) => {
  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={visible}
      onRequestClose={() => {
        onClose()
      }}>
      <View>
        <View style={styles.container}>
          <View style={styles.innerContainer} />
          <View
            style={[
              styles.innerMostContainer,
              {
                width: islikedPage ? SCREEN_WIDTH * 0.8 : SCREEN_WIDTH * 0.77,
                top: !islikedPage ? SCREEN_HEIGHT * 0.24 : undefined,
              },
            ]}>
            <Text
              style={[
                styles.tutorialTextStyle,
                // eslint-disable-next-line react-native/no-inline-styles
                {
                  fontSize: islikedPage ? 29 : 35,
                  lineHeight: islikedPage ? 42 : 50,
                },
              ]}>
              {tutorial}
            </Text>
            <View style={styles.selfView}></View>
            <TouchableOpacity onPress={onOk} style={styles.okayContainer}>
              <Text style={styles.okTextStyle}>{okText}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  )
}

export default TutorialModal

const styles = StyleSheet.create({
  container: {
    height: SCREEN_HEIGHT,
    width: SCREEN_WIDTH,
    alignItems: 'center',
    justifyContent: 'center',
  },
  innerContainer: {
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.black,
    height: SCREEN_HEIGHT,
    width: SCREEN_WIDTH,
    paddingLeft: 10,
    paddingRight: 10,
    opacity: 0.4,
  },
  innerMostContainer: {
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'space-around',
    backgroundColor: theme.colors.white,
    height: SCREEN_HEIGHT / 3,
    paddingHorizontal: 20,
    paddingTop: 25,
    borderTopRightRadius: 15,
    borderTopLeftRadius: 15,
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 15,
    zIndex: 50,
    position: 'absolute',
  },
  tutorialTextStyle: {
    fontWeight: '600',
    textAlign: 'left',
  },
  selfView: {
    width: '100%',
    height: SCREEN_HEIGHT * 0.001,
    backgroundColor: theme.colors.white3,
  },
  okayContainer: {
    height: '30%',
    width: '100%',
    paddingTop: 20,
    paddingHorizontal: 10,
  },
  okTextStyle: {
    color: Color.PURPLE,
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'left',
  },
})
