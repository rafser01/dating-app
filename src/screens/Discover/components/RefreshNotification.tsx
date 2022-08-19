import React from 'react'
import { View } from 'react-native'
import FastImage from 'react-native-fast-image'
import { Text } from '../../../components'
import { translate } from '../../../i18n'
import BellIcon from '.././../../assets/icons/bell.png'
import { styles } from './RefreshNotification.style'
export const RefreshNotification: React.FC = () => {
  return (
    <View style={styles.container}>
      <View>
        <FastImage source={BellIcon} style={styles.image} />
      </View>
      <View>
        <Text align="center" style={styles.text}>
          {translate('discover.willNotifWhenLikeRefresh')}
        </Text>
      </View>
    </View>
  )
}
