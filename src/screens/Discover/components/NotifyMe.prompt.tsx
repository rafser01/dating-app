import React from 'react'
import { View, Platform } from 'react-native'
import Share from 'react-native-share'
import { TouchableOpacity } from 'react-native-gesture-handler'

import { useSelector } from 'react-redux'
import { Text } from '../../../components'
import { translate } from '../../../i18n'
import { RootState } from '../../../store'
import { styles } from './RefreshNotification.style'
import { captureException } from '../../../utils/sentry'

export const NotifyMe: React.FC = () => {
  const { user } = useSelector((state: RootState) => state.auth)
  const onPress = async () => {
    const message = translate('common.inviteMessage')
    const url = user?.referral_link
    const content = `${message}\n${url}`
    const options = Platform.select({
      ios: {
        activityItemSources: [
          {
            placeholderItem: {
              type: 'text',
              content: content,
            },
            item: {
              default: {
                type: 'text',
                content: content,
              },
            },
            linkMetadata: {
              title: message,
            },
          },
        ],
      },
      default: {
        message: content,
      },
    })
    Share.open(options).catch((e) => captureException(e as Error, '', ''))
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
