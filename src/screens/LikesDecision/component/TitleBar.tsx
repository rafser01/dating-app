import React from 'react'
import { StyleSheet, View } from 'react-native'
import { TUser } from '../../../fetchers/users.types'
import { DiscoverPreference, ReportIcon } from '../../Discover/Discover.styled'
import { Title } from './Title'
import DotIcon from '../../../assets/icons/elipses.png'

type Props = {
  friend: TUser
  openActionSheet: () => void
  hasStar: boolean
}

export const TitleBar: React.FC<Props> = ({
  friend,
  openActionSheet,
  hasStar,
}) => {
  return (
    <View style={styles.container}>
      <Title friend={friend} hasStar={hasStar} />
      {openActionSheet && (
        <DiscoverPreference onPress={openActionSheet}>
          <ReportIcon style={styles.icon} source={DotIcon} />
        </DiscoverPreference>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', flex: 1, justifyContent: 'space-between' },
  icon: { width: 18 },
})
