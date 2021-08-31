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
import { SafeAreaView } from 'react-native-safe-area-context'

const DiscoverProfile = ({
  userId,
  onPressLike,
  hideUserTitle,
}: DiscoverProfileProps) => {
  const user = useUserProfile(userId)
  const { getUserProfile } = useUserContext()
  useEffect(() => {
    if (userId !== '' && !user) {
      getUserProfile(userId)
    }
  }, [userId])

  return (
    <SafeAreaView>
      {!hideUserTitle && user && (
        <DiscoverProfileUserName>{user.first_name}</DiscoverProfileUserName>
      )}
      {user && user.images && user.images.length > 0 && (
        <View>
          <PhotoCard src={user.images[0].url} />
          {!hideUserTitle && (
            <DiscoverProfileLikeContainer>
              <RoundButton
                image={HeartIcon}
                size={20}
                imageSize={20}
                onPress={onPressLike}
              />
            </DiscoverProfileLikeContainer>
          )}
        </View>
      )}
      {user && user.quotes && user.quotes?.length > 0 ? (
        <View>
          <ProfileAnswerCard
            question={user.quotes[0].prompt.text}
            answer={user.quotes[0].quote}
          />
          {!hideUserTitle && (
            <DiscoverProfileLikeCard>
              <RoundButton
                image={HeartIcon}
                size={20}
                imageSize={20}
                onPress={onPressLike}
                shadowBackground
              />
            </DiscoverProfileLikeCard>
          )}
        </View>
      ) : (
        user &&
        (user.age || user.location) && (
          <View>
            <ProfileDetailsCard age={user.age} location={user.location} />
            {!hideUserTitle && (
              <DiscoverProfileLikeCard>
                <RoundButton
                  image={HeartIcon}
                  size={20}
                  imageSize={20}
                  onPress={onPressLike}
                  shadowBackground
                />
              </DiscoverProfileLikeCard>
            )}
          </View>
        )
      )}
    </SafeAreaView>
  )
}

export default DiscoverProfile
