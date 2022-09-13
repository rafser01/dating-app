import React from 'react'
import { View } from 'react-native'
import branch from 'react-native-branch'
import { TouchableOpacity } from 'react-native-gesture-handler'
import { useSelector } from 'react-redux'
import { Text } from '../../../components'
import { translate } from '../../../i18n'
import { RootState } from '../../../store'
import { styles } from './RefreshNotification.style'

export const NotifyMe: React.FC = () => {
  const { user } = useSelector((state: RootState) => state.auth)
  const onPress = async () => {
    const shareWithBranch = await branch.createBranchUniversalObject(
      'content/invite',
      {
        contentMetadata: {
          customMetadata: {
            fromUser: user?.id || '',
          },
        },
      }
    )
    shareWithBranch.showShareSheet({
      messageBody: translate('common.inviteMessage'),
    })
  }
  return (
    <View style={styles.notifyGroup}>
      <TouchableOpacity onPress={onPress} style={styles.inviteMeButton}>
        <Text style={styles.inviteMeButtonText}>
          {translate('common.invite')}
        </Text>
      </TouchableOpacity>
      <View style={styles.otherTextGroup}>
        <Text style={styles.inviteMeOtherText}>{`${translate(
          'common.inviteMeText'
        )}`}</Text>
      </View>
    </View>
  )
}
