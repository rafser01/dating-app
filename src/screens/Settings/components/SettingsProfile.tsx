import React from 'react'
import { ScrollView, StyleSheet } from 'react-native'
import DiscoverProfile from '../../../components/DiscoverProfile'

import { ProfileContainer } from '../../Profile/Profile.styled'
import { useSelector } from 'react-redux'
import { RootState } from '../../../store'
import { palette } from '../../../theme'

const SettingsProfile = () => {
  const { user } = useSelector((state: RootState) => state.auth)
  return (
    <ProfileContainer style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {user && <DiscoverProfile hideHeartIcon user={user} hideUserTitle />}
      </ScrollView>
    </ProfileContainer>
  )
}

export default SettingsProfile

const styles = StyleSheet.create({
  container: {
    backgroundColor: palette.white,
    marginTop: -60,
  },
})
