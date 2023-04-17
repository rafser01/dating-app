import React from 'react'
import { ScrollView } from 'react-native-gesture-handler'
import DiscoverProfile from '../../../components/DiscoverProfile'

import { ProfileContainer } from '../../Profile/Profile.styled'
import { useSelector } from 'react-redux'
import { RootState } from '../../../store'

const SettingsProfile = () => {
  const { user } = useSelector((state: RootState) => state.auth)
  return (
    <ProfileContainer>
      <ScrollView>
        {user && <DiscoverProfile hideHeartIcon user={user} hideUserTitle />}
      </ScrollView>
    </ProfileContainer>
  )
}

export default SettingsProfile
