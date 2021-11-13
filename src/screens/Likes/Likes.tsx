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
import { Text, View } from 'react-native'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants/layout'

const LikesScreen = ({ navigation }: LikesProps) => {
  const { user } = useAuthContext()
  const { interestedUsers, getInterestedUsers } = useUserContext()
  const [isPremium, setIsPremium] = useState<boolean>(false)

  useEffect(() => {
    if (interestedUsers.length === 0) {
      getInterestedUsers()
    }
    if (interestedUsers.length > 0 && user && user.premium) {
      setIsPremium(true)
    }
  }, [])

  // useEffect(() => {
  // }, [])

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
          </LikesEmptyContainer>
        ) : (
          <ScrollView>
            {!isPremium && (
              <View
                style={{
                  position: 'absolute',
                  width: SCREEN_WIDTH,
                  height: SCREEN_HEIGHT * 0.33,
                  backgroundColor: '#842BD7',
                }}>
                <Text>Premium prompts</Text>
              </View>
            )}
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
