import React from 'react'
import { ScrollView, StyleSheet } from 'react-native'
import DiscoverProfile from '../../../components/DiscoverProfile'

import { useSelector } from 'react-redux'
import { RootState } from '../../../store'

import { DynamicView } from '../../Discover/components/DynamicView'

const SettingsProfile = () => {
  const { user } = useSelector((state: RootState) => state.auth)
  return (
    <DynamicView>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        style={styles.container}
        showsVerticalScrollIndicator={false}>
        {user && <DiscoverProfile hideHeartIcon user={user} hideUserTitle />}
      </ScrollView>
    </DynamicView>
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
