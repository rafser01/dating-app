import React from 'react'
import { ScrollView, StyleSheet } from 'react-native'
import DiscoverProfile from '../../../components/DiscoverProfile'

import { useSelector } from 'react-redux'
import { RootState } from '../../../store'

const SettingsProfile = () => {
  const { user } = useSelector((state: RootState) => state.auth)
  return (
    <ScrollView
      contentContainerStyle={styles.scrollContent}
      style={styles.container}
      showsVerticalScrollIndicator={false}>
      {user && (
        <DiscoverProfile
          hideHeartIcon={true}
          hideLikeButton={true}
          user={user}
          hideUserTitle
        />
      )}
    </ScrollView>
  )
}

export default SettingsProfile

const styles = StyleSheet.create({
  container: {
    marginTop: -60,
    flex: 1,
  },
  scrollContent: { justifyContent: 'center', alignItems: 'center' },
})
