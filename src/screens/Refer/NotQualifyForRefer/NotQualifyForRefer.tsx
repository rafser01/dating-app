import React from 'react'
import { Image, TouchableOpacity, View } from 'react-native'
import { EvilIcons } from '@expo/vector-icons'
import { palette } from '../../../theme'
import RewardIcon from '../../../assets/icons/reward.png'
import { Text } from '../../../components'
import { translate } from '../../../i18n'
import Button from '../../../components/Button'
import { styles } from '../Refer.styles'
import { useNavigation } from '@react-navigation/native'
import { ampli } from '../../../ampli'
import { PRIMARY_NAVIGATOR } from '../../../navigation/constants/navigation.constant'

export const NotQualifyForRefer = () => {
  const navigation = useNavigation()
  const navigateToPrimaryNav = () => {
    navigation.navigate(PRIMARY_NAVIGATOR)
  }
  return (
    <View style={styles.notQualifyContainer}>
      <View>
        {/** header  Banner & explanations */}
        <TouchableOpacity>
          <EvilIcons
            style={styles.closeScreen}
            name="close-o"
            color={palette.grey3}
            size={28}
            onPress={navigateToPrimaryNav}
          />
        </TouchableOpacity>
        <View style={styles.notQualifyHeader}>
          <Image source={RewardIcon} style={styles.rewardIcon} />
          <View>
            <Text>{translate('refer.t_referral_reward')}</Text>
          </View>
        </View>
        <View style={styles.notQualifyGroup}>
          <Text style={styles.notQualifyText}>
            {translate('refer.do_not_qualify')}
          </Text>
        </View>
        <View style={styles.notQualifyExplanationGroup}>
          <Text style={styles.notQualifyExplanationText} align="center">
            {translate('refer.you_are_not_eligible')}
          </Text>
        </View>
      </View>
      <View style={styles.notQualifyAction}>
        {/** actions */}
        <Button
          onPress={() => {
            ampli.clickCloseSendLikes()
            navigateToPrimaryNav()
          }}
          text={translate('refer.close_send_likes')}
        />
        {/* <Button color="#55ADFF" text={translate('refer.get_super_likes')} /> */}
      </View>
    </View>
  )
}
