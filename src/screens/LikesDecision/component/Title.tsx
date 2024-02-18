import React from 'react'
import { Image, View } from 'react-native'
import { Text } from '../../../components'
import { TUser } from '../../../fetchers/users.types'
import { styles } from '../LikesDecision.styles'
import StarIcon from '../../../assets/icons/star.png'
type Props = {
  friend: TUser
  hasStar?: boolean
}
export const Title: React.FC<Props> = ({ friend, hasStar }) => {
  return (
    <View style={styles.titleGroup}>
      {hasStar && <Image style={styles.titleWithIcon} source={StarIcon} />}
      <Text style={styles.name}>{friend?.first_name || ''}</Text>
    </View>
  )
}
