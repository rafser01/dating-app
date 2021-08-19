import React from 'react'
import { FlatList, ScrollView } from 'react-native-gesture-handler'
import { SafeAreaView } from 'react-native-safe-area-context'
import HeartIcon from '../../assets/icons/heart.png'
import EmptySection from '../../components/EmptySection'
import LikeCard from '../../components/LikeCard'
import { LikesProps } from './Likes.props'

import {
  LikesCardsContainer,
  LikesContainer,
  LikesEmptyContainer,
} from './Likes.styled'

const LIKES_MOCK = [
  {
    id: 1,
    name: 'Link',
    uri: 'https://dummyimage.com/500/ff4546/000000',
  },
  {
    id: 2,
    name: 'Jermaine',
    uri: 'https://dummyimage.com/500/ff4546/000000',
  },
  {
    id: 3,
    name: 'Dal',
    uri: 'https://dummyimage.com/500/ff4546/000000',
  },
  {
    id: 4,
    name: 'Lavinie',
    uri: 'https://dummyimage.com/500/ff4546/000000',
  },
  {
    id: 5,
    name: 'Dal',
    uri: 'https://dummyimage.com/500/ff4546/000000',
  },
  {
    id: 6,
    name: 'Lavinie',
    uri: 'https://dummyimage.com/500/ff4546/000000',
  },
]

const LikesScreen = ({ navigation }: LikesProps) => {
  return (
    <SafeAreaView>
      <LikesContainer>
        {/* <LikesEmptyContainer>
          <EmptySection
            message="You&#x2019;re new here! No likes yet. Keep liking people to increase the odds!"
            image={HeartIcon}
            size={120}
          />
        </LikesEmptyContainer> */}
        <ScrollView>
          <LikesCardsContainer>
            {LIKES_MOCK.map((item, index) => (
              <LikeCard
                name={item.name}
                uri={item.uri}
                key={index}
                onPressed={() => navigation.navigate('LIKES_PROFILE_SCREEN')}
              />
            ))}
          </LikesCardsContainer>
        </ScrollView>
      </LikesContainer>
    </SafeAreaView>
  )
}

export default LikesScreen
