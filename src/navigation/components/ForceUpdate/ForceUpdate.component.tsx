import React from 'react'
import { Linking, Platform, TouchableOpacity, View } from 'react-native'
import Modal from 'react-native-modal'

import { Text } from '../../../components'
import { PRODUCTION_PACKAGE_OR_BUNDLE_ID } from '../../../constants'
import { captureException } from '../../../utils/sentry'
import { styles } from './ForceUpdate.style'

export interface TForceUpdateProps {
  isVisibale: boolean
}
export const ForceUpdate = ({ isVisibale }: TForceUpdateProps) => {
  const onPress = () => {
    if (Platform.OS == 'android') {
      const link = `market://details?id=${PRODUCTION_PACKAGE_OR_BUNDLE_ID}`
      Linking.canOpenURL(link)
        .then((supported) => {
          supported && Linking.openURL(link)
        })
        .catch((e) => captureException(e as Error, '', ''))
    } else {
      const link =
        'itms-apps://apps.apple.com/id/app/gather-catholic-relationships/id1489387099?l=id'
      Linking.canOpenURL(link)
        .then((supported) => {
          supported && Linking.openURL(link)
        })
        .catch()
    }
  }

  return (
    <Modal style={styles.modal} visible={isVisibale}>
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
