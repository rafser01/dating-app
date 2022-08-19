import React from 'react'
import { View, Text, TouchableOpacity, Modal, StyleSheet } from 'react-native'

import { ErrorModalProps } from './ErrorModal.props'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants/layout'
import { theme, typography } from '../../theme'
import { Color } from '../../theme/color'
import { translate } from '../../i18n'

const ErrorModal = ({
  visible,
  onClose,
  onOk,
  tutorial,
  islikedPage,
}: ErrorModalProps) => {
  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={visible}
      onRequestClose={() => {
        onClose()
      }}>
      <View>
        <View style={styles.center}>
          <View style={styles.innerContainer} />
          <View
            style={[
              styles.tutorialContainer,
              {
                width: islikedPage ? SCREEN_WIDTH * 0.8 : SCREEN_WIDTH * 0.77,
                top: !islikedPage ? SCREEN_HEIGHT * 0.24 : undefined,
              },
            ]}>
            <Text style={styles.tutorialText}>{tutorial}</Text>
            <Text style={styles.numberTextStyle}>
              {translate('errorModal.numberDidntWork')}
            </Text>
            <View style={styles.closeContainer}>
              <View style={styles.row}>
                <TouchableOpacity
                  onPress={onClose}
                  style={styles.editNumberContainer}>
                  <Text style={styles.editNumberText}>
                    {translate('errorModal.editNumber')}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={onOk} style={styles.errorContainer}>
                  <Text style={styles.reportErrorText}>
                    {translate('errorModal.reportError')}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </View>
    </Modal>
  )
}

export default ErrorModal

const styles = StyleSheet.create({
  center: {
    alignItems: 'center',
    justifyContent: 'center',
    height: SCREEN_HEIGHT,
    width: SCREEN_WIDTH,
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
  tutorialContainer: {
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: theme.colors.white,
    height: SCREEN_HEIGHT / 3,
    paddingTop: 35,
    borderTopRightRadius: 15,
    borderTopLeftRadius: 15,
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 15,
    zIndex: 50,
    position: 'absolute',
  },
  tutorialText: {
    fontSize: 30,
    fontWeight: '600',
    textAlign: 'left',
    lineHeight: 50,
  },
  numberTextStyle: {
    fontSize: 21,
    fontWeight: 'normal',
    textAlign: 'center',
    color: theme.colors.grey,
    lineHeight: 30,
    fontFamily: typography.nats,
    paddingHorizontal: 20,
  },
  closeContainer: {
    width: '100%',
    marginTop: 10,
    justifyContent: 'center',
    alignContent: 'center',
  },
  row: { flexDirection: 'row' },
  editNumberContainer: {
    width: '50%',
    height: 60,
    borderRightWidth: 1,
    borderTopWidth: 1,
    borderColor: theme.colors.grey2,
    justifyContent: 'center',
    alignContent: 'center',
  },
  editNumberText: {
    color: Color.PURPLE,
    fontSize: 22,
    textAlign: 'center',
    fontFamily: typography.nats,
  },
  errorContainer: {
    width: '50%',
    height: 60,
    borderTopWidth: 1,
    borderColor: theme.colors.grey2,
    justifyContent: 'center',
    alignContent: 'center',
  },
  reportErrorText: {
    color: theme.colors.bold,
    fontSize: 22,
    textAlign: 'center',
    fontFamily: typography.nats,
  },
})
