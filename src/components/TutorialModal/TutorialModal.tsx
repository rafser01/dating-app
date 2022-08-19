import React from 'react'
import { View, Text, TouchableOpacity, Modal } from 'react-native'

import { TutorialModalProps } from './TutorialModal.props'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants/layout'
import { styles } from './TutorialModal.styled'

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
              style={
                islikedPage
                  ? { ...styles.tutorialTextStyle, ...styles.sizesLikes }
                  : { ...styles.tutorialTextStyle, ...styles.sizesOther }
              }>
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
