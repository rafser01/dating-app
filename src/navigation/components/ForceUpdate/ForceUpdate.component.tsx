import React from 'react'
import { Linking, Platform, TouchableOpacity, View } from 'react-native'
import Modal from 'react-native-modal'

import { Text } from '../../../components'
import { APP_STORE_LINK, PLAY_STORE_LINK } from '../../../constants'
import { captureException } from '../../../utils/sentry'
import { styles } from './ForceUpdate.style'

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
    <Modal style={styles.modal} visible={isVisible}>
      <View style={styles.container}>
        <View style={styles.innerContainer}>
          <View style={styles.textContainer}>
            <Text>
              You&apos;re on an out-dated version of Gather. Please go to the
              app store and upgrade!
            </Text>
          </View>
          <TouchableOpacity onPress={onPress} style={styles.pressable}>
            <Text style={styles.buttonText}>Update</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  )
}
