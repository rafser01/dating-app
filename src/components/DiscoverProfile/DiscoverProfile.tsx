import React from 'react'
import { useEffect } from 'react'
import { View } from 'react-native'
import { useUserContext, useUserProfile } from '../../contexts/user'
import PhotoCard from '../PhotoCard'
import ProfileAnswerCard from '../ProfileAnswerCard'
import ProfileDetailsCard from '../ProfileDetailsCard'
import { DiscoverProfileProps } from './DiscoverProfile.props'
import {
  DiscoverProfileLikeCard,
  DiscoverProfileLikeContainer,
  DiscoverProfileUserName,
} from './DiscoverProfile.styled'
import HeartIcon from '../../assets/icons/heartXs.png'
import RoundButton from '../RoundButton'

const DiscoverProfile = ({
  userId,
  onPressLike,
  hideUserTitle,
}: DiscoverProfileProps) => {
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
        <View>
          <PhotoCard src={userProfile.images[0].url} />
          {!hideUserTitle && (
            <DiscoverProfileLikeContainer>
              <RoundButton image={HeartIcon} size={20} onPress={onPressLike} />
            </DiscoverProfileLikeContainer>
          )}
        </View>
      )}
      {userProfile && userProfile.quotes && userProfile.quotes?.length > 0 ? (
        <View>
          <ProfileAnswerCard
            question={userProfile.quotes[0].prompt.text}
            answer={userProfile.quotes[0].quote}
          />
          {!hideUserTitle && (
            <DiscoverProfileLikeCard>
              <RoundButton
                image={HeartIcon}
                size={20}
                onPress={onPressLike}
                shadowBackground
              />
            </DiscoverProfileLikeCard>
          )}
        </View>
      ) : (
        userProfile &&
        (userProfile.age || userProfile.location) && (
          <View>
            <ProfileDetailsCard
              age={userProfile.age}
              location={userProfile.location}
            />
            {!hideUserTitle && (
              <DiscoverProfileLikeCard>
                <RoundButton
                  image={HeartIcon}
                  size={20}
                  onPress={onPressLike}
                  shadowBackground
                />
              </DiscoverProfileLikeCard>
            )}
          </View>
        )
      )}
    </View>
  )
}

export default DiscoverProfile
