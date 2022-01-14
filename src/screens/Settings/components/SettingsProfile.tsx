import React from 'react'
import { ScrollView } from 'react-native-gesture-handler'
import DiscoverProfile from '../../../components/DiscoverProfile'
import { useQuery } from 'react-query'

import { getMe } from '../../../fetchers/users'
import { TUser } from '../../../fetchers/users.types'

import { ProfileContainer } from '../../Profile/Profile.styled'

const SettingsProfile = () => {
  const { data: user } = useQuery<TUser, Error>(['Me'], () => getMe())
  return (
    <ProfileContainer>
      <ScrollView>
        {user && <DiscoverProfile userId={user.id} hideUserTitle />}
      </ScrollView>
    </ProfileContainer>
  )
}

export default SettingsProfile
