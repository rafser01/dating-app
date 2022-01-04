import React, { useState } from 'react'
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
import ClapIcon from '../../assets/icons/clap-symbol.png'
import RoundButton from '../RoundButton'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useAuthContext } from '../../contexts/auth'
import HeartButton from '../HeartButton'

const DiscoverProfile = ({
  userId,
  onPressLike,
  hideUserTitle,
}: DiscoverProfileProps) => {
  const myUser = useAuthContext()
  const user = useUserProfile(userId)
  const { getUserProfile } = useUserContext()
  const [icon, setIcon] = useState<'clap' | 'heart'>()
  const { getUserLocation, updateUserProfile, userLocation } = useUserContext()

  useEffect(() => {
    if (userId !== '' && !user) {
      getUserProfile(userId)
    }
  }, [userId])

  useEffect(() => {
    if (user?.longitude && user.latitude) {
      getUserLocation({
        lat: user.latitude.toString(),
        lng: user.longitude.toString(),
      })
    }
    if (userLocation && user && !user?.location) {
      updateUserProfile({ location: userLocation })
    }
  }, [user, userLocation])

  useEffect(() => {
    if (!icon && user && myUser.user) {
      const myUserMatchMode = myUser.user.match_mode
      if (myUserMatchMode) {
        if (myUserMatchMode === 'FRIENDS') {
          setIcon('clap')
        } else {
          setIcon('heart')
        }
      }
    }
  }, [icon])

  const matchButton = () => {
    const myUserMatchMode = myUser && myUser.user && myUser.user.match_mode
    if (myUserMatchMode) {
      if (myUserMatchMode === 'FRIENDS') {
        return (
          <RoundButton
            image={ClapIcon}
            size={25}
            imageSize={25}
            onPress={onPressLike}
          />
        )
      } else {
        return <HeartButton onPressed={onPressLike} />
      }
    }
    return null
  }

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
              {matchButton()}
            </DiscoverProfileLikeContainer>
          )}
        </View>
      )}
      {user && user.quotes && user.quotes.length > 0 && (
        <View>
          <ProfileAnswerCard
            question={user.quotes[0].prompt.text}
            answer={user.quotes[0].quote}
          />
          {!hideUserTitle && (
            <DiscoverProfileLikeCard>{matchButton()}</DiscoverProfileLikeCard>
          )}
        </View>
      )}
      {user && user.images && user.images.length > 1 && (
        <View style={{ marginTop: 15 }}>
          <PhotoCard src={user.images[1].url} />
          {!hideUserTitle && (
            <DiscoverProfileLikeContainer>
              {matchButton()}
            </DiscoverProfileLikeContainer>
          )}
        </View>
      )}

      {user &&
        (user.age ||
          user.location ||
          user.company ||
          user.occupation ||
          user.education) && (
          <View>
            <ProfileDetailsCard
              age={user.age}
              location={user.location}
              company={user.company}
              occupation={user.occupation}
              education={user.education}
            />
            {/* {!hideUserTitle && (
              <DiscoverProfileLikeCard>
                <RoundButton
                  image={HeartIcon}
                  size={20}
                  imageSize={20}
                  onPress={onPressLike}
                  shadowBackground
                />
              </DiscoverProfileLikeCard>
            )} */}
          </View>
        )}
      {user &&
        user.quotes &&
        user.images.length > 1 &&
        user.quotes.length > 1 &&
        user.quotes.map((quote, index) => {
          if (index + 1 - user.quotes.length) {
            return (
              <View key={quote.id}>
                {user.images[index + 2] && (
                  <View style={{ marginTop: 15 }}>
                    <PhotoCard src={user.images[index + 2].url} />
                    {!hideUserTitle && (
                      <DiscoverProfileLikeContainer>
                        {matchButton()}
                      </DiscoverProfileLikeContainer>
                    )}
                  </View>
                )}
                <ProfileAnswerCard
                  question={user.quotes[index + 1].prompt.text}
                  answer={user.quotes[index + 1].quote}
                />
                {!hideUserTitle && (
                  <DiscoverProfileLikeCard>
                    {matchButton()}
                  </DiscoverProfileLikeCard>
                )}
              </View>
            )
          }
        })}

      {user && user.images[4] && <PhotoCard src={user.images[4].url} />}
      {user && user.images[5] && <PhotoCard src={user.images[5].url} />}
    </SafeAreaView>
  )
}

export default DiscoverProfile
