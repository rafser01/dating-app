import React, { useState } from 'react'
import { Image, Share, TouchableOpacity, View } from 'react-native'
import { Text as NativeText } from 'react-native'
import { EvilIcons } from '@expo/vector-icons'
import Clipboard from '@react-native-clipboard/clipboard'

import { styles } from '../Refer.styles'
import { palette } from '../../../theme'
import RewardIcon from '../../../assets/icons/reward.png'
import { Text } from '../../../components'
import { translate } from '../../../i18n'
import Button from '../../../components/Button'
import { useSelector } from 'react-redux'
import { RootState } from '../../../store'
import { commonStyles } from '../../../theme/styles'

import { useNavigation } from '@react-navigation/native'
import { ampli } from '../../../ampli'
import { PRIMARY_NAVIGATOR } from '../../../navigation/constants/navigation.constant'

export const Referrer = () => {
  const navigation = useNavigation()
  const [isCopied, changeCopyStatus] = useState<boolean>()
  const { user } = useSelector((state: RootState) => state?.auth)

  const copyToClipBoard = () => {
    Clipboard.setString(
      `${translate('refer.refer_message')}\n${user?.referral_link}`
    )
    changeCopyStatus(true)
  }
  const navigateToPrimaryNav = () => {
    navigation.navigate(PRIMARY_NAVIGATOR)
  }

  const invite = () => {
    Share.share(
      {
        message: translate('refer.refer_message') + '\n',
        url: user?.referral_link,
        title: 'Gather',
      },
      {
        subject: translate('refer.subject'),
      }
    )
  }

  return (
    <View style={styles.notQualifyContainer}>
      <View>
        {/** header  Banner & explanations */}
        <TouchableOpacity>
          <EvilIcons
            onPress={navigateToPrimaryNav}
            style={styles.closeScreen}
            name="close-o"
            color={palette.grey3}
            size={28}
          />
        </TouchableOpacity>
        <View style={styles.notQualifyHeader}>
          <Image source={RewardIcon} style={styles.rewardIcon} />
          <View>
            <Text>{translate('refer.t_referral_reward')}</Text>
          </View>
        </View>
        <View style={styles.notQualifyGroup}>
          <NativeText style={styles.referrer_banner_text}>
            {translate('refer.t_get_10_free')}
          </NativeText>
        </View>
        <View style={styles.referrer_explanation_group}>
          <Text style={styles.referrer_explanation_text} align="center">
            {translate('refer.t_invite_friends')}
          </Text>
        </View>
        <View style={styles.referrer_link_copied_container}>
          {isCopied && (
            <View style={styles.referrer_link_copied_group}>
              <Text style={styles.t_link_copied}>
                {translate('refer.link_copied')}
              </Text>
            </View>
          )}
        </View>
      </View>
      <View
        style={[
          styles.notQualifyAction,
          commonStyles('space-between').justifyContent,
        ]}>
        {/** actions */}
        <Button
          onPress={() => {
            ampli.clickInviteContacts()
            invite()
          }}
          style={commonStyles('50%').height}
          textProps={{ size: 18 }}
          text={translate('refer.invite_contacts')}
        />
        <View style={styles.copy_group}>
          <Text style={commonStyles(0.8).flex}>
            {user?.referral_link?.substring(0, 30) + '...'}
          </Text>
          <Text onPress={copyToClipBoard} style={commonStyles(0.2).flex}>
            {translate('refer.copy')}
          </Text>
        </View>
      </View>
    </View>
  )
}
