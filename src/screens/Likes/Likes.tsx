import React, { useEffect, useState } from 'react'
import { ScrollView } from 'react-native-gesture-handler'
import { SafeAreaView } from 'react-native-safe-area-context'
import HeartIcon from '../../assets/icons/heart.png'
import EmptySection from '../../components/EmptySection'
import LikeCard from '../../components/LikeCard'
import { useAuthContext } from '../../contexts/auth'
import { useUserContext } from '../../contexts/user'
import { LikesProps } from './Likes.props'
import { BlurView } from 'expo-blur'
import {
  LikesCardsContainer,
  LikesContainer,
  LikesEmptyContainer,
} from './Likes.styled'
import { Pressable, Text, View } from 'react-native'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants/layout'
import messageHandler from '../../utils/message-handler'

const LikesScreen = ({ navigation }: LikesProps) => {
  const { user } = useAuthContext()
  const { interestedUsers, getInterestedUsers, updateUserProfile } =
    useUserContext()
  const [isPremium, setIsPremium] = useState<boolean>(false)
  const [showTutorial, setShowTutorial] = useState<boolean>(false)

  useEffect(() => {
    if (interestedUsers.length === 0) {
      getInterestedUsers()
    }
    if (interestedUsers.length > 0 && user && user.premium) {
      setIsPremium(true)
    }
  }, [])

  const handleNewUserTutorial = () => {
    const checkNewUser = async () => {
      if (user?.tutorial_watched) {
        setShowTutorial(false)
      } else {
        setShowTutorial(true)
      }
    }
    checkNewUser()
  }

  useEffect(() => {
    handleNewUserTutorial()
  }, [user])

  const handleTutorialClicked = async () => {
    await updateUserProfile({
      tutorial_watched: true,
    })
      .then(() => {
        if (user?.tutorial_watched) {
          setShowTutorial(false)
        }
      })
      .catch(err => {
        messageHandler.danger(err.message)
      })
  }

  return (
    <SafeAreaView>
      <LikesContainer>
        {interestedUsers.length === 0 ? (
          <LikesEmptyContainer>
            <EmptySection
              message="You&#x2019;re new here! No likes yet. Keep liking people to increase the odds!"
              image={HeartIcon}
              size={120}
            />
            {user && !user?.tutorial_watched && (
              <View
                style={{
                  height: SCREEN_HEIGHT,
                  width: SCREEN_WIDTH,
                  backgroundColor: 'black',
                  opacity: 20,
                  position: 'absolute',
                  // zIndex: 50
                }}>
                <View
                  style={{
                    height: SCREEN_WIDTH * 0.5,
                    width: SCREEN_WIDTH * 0.5,
                    backgroundColor: 'white',
                    opacity: 20,
                    position: 'absolute',
                    zIndex: 50,
                    flexDirection: 'column',
                    borderRadius: 10,
                  }}>
                  <Text>If you like someone, pick one thing to like</Text>
                  <Pressable onPress={handleTutorialClicked}>
                    <Text>Ok got it</Text>
                  </Pressable>
                </View>
              </View>
            )}
          </LikesEmptyContainer>
        ) : (
          <ScrollView>
            <BlurView intensity={isPremium ? 0 : 80}>
              <LikesCardsContainer>
                {interestedUsers.map((user, index) => (
                  <LikeCard
                    user={user}
                    key={index}
                    onPressed={() =>
                      navigation.navigate('LIKES_PROFILE_SCREEN', {
                        user,
                      })
                    }
                  />
                ))}
              </LikesCardsContainer>
            </BlurView>
          </ScrollView>
        )}
      </LikesContainer>
    </SafeAreaView>
  )
}

export default LikesScreen
