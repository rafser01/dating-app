import React from 'react'
import { View, Image } from 'react-native'
import { Text } from '../../../components'
import BellIcon from '.././../../assets/icons/bell.png'
import { styles } from './RefreshNotification.style'
export const RefreshNotification: React.FC = () => {
  return (
    <View style={styles.container}>
      <View>
        <Image source={BellIcon} style={styles.image} />
      </View>
      <View>
        <Text align="center" style={styles.text}>
          We’ll notify you when your likes refresh
        </Text>
      </View>
    </View>
  )
}
