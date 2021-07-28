import React from 'react'
import { useEffect } from 'react'
import { View } from 'react-native'
import { useUserContext, useUserProfile } from '../../contexts/user'
import PhotoCard from '../PhotoCard'
import ProfileAnswerCard from '../ProfileAnswerCard'
import ProfileDetailsCard from '../ProfileDetailsCard'
import { DiscoverProfileProps } from './DiscoverProfile.props'
import { DiscoverProfileUserName } from './DiscoverProfile.styled'

const DiscoverProfile = ({ userId, hideUserTitle }: DiscoverProfileProps) => {
  const { getUserProfile } = useUserContext()
  const userProfile = useUserProfile(userId)
  useEffect(() => {
    if (!userProfile) {
      (async () => {
        await getUserProfile(userId)
      })()
    }
  }, [userId])

  return (
    <View>
      {!hideUserTitle && userProfile && (
        <DiscoverProfileUserName>
          {userProfile.first_name}
        </DiscoverProfileUserName>
      )}
      {userProfile && userProfile.images && userProfile.images?.length > 0 && (
        <PhotoCard src={userProfile.images[0].url} />
      )}
      {userProfile && userProfile.quotes && userProfile.quotes?.length > 0 ? (
        <ProfileAnswerCard
          question={userProfile.quotes[0].prompt.text}
          answer={userProfile.quotes[0].quote}
        />
      ) : (
        userProfile &&
        (userProfile.age || userProfile.location) && (
          <ProfileDetailsCard
            age={userProfile.age}
            location={userProfile.location}
          />
        )
      )}
    </View>
  )
}

export default DiscoverProfile
