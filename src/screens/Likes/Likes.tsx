import React from 'react'
import { useEffect } from 'react'
import { ScrollView } from 'react-native-gesture-handler'
import { SafeAreaView } from 'react-native-safe-area-context'
import HeartIcon from '../../assets/icons/heart.png'
import EmptySection from '../../components/EmptySection'
import LikeCard from '../../components/LikeCard'
import { useUserContext } from '../../contexts/user'
import { LikesProps } from './Likes.props'

import {
  LikesCardsContainer,
  LikesContainer,
  LikesEmptyContainer,
} from './Likes.styled'

const LikesScreen = ({ navigation }: LikesProps) => {
  const { interestedUsers, getInterestedUsers } = useUserContext()

  useEffect(() => {
    const refetchData = navigation.addListener('focus', () =>
      getInterestedUsers()
    )
    return refetchData
  }, [navigation])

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
          </ScrollView>
        )}
      </LikesContainer>
    </SafeAreaView>
  )
}

export default LikesScreen
