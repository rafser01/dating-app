import React from 'react'
import { ScrollView } from 'react-native-gesture-handler'
import DiscoverProfile from '../../../components/DiscoverProfile'
import { useAuthContext } from '../../../contexts/auth'
import { ProfileContainer } from '../../Profile/Profile.styled'

const SettingsProfile = () => {
  const { user } = useAuthContext()

  return (
    <ProfileContainer>
      <ScrollView>
        {user && <DiscoverProfile userId={user.id} hideUserTitle />}
      </ScrollView>
    </ProfileContainer>
  )
}

export default SettingsProfile
