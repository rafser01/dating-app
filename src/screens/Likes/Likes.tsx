import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import HeartIcon from '../../assets/icons/heart.png'
import EmptySection from '../../components/EmptySection'

import { LikesContainer } from './Likes.styled'

const LikesScreen = () => {
  return (
    <SafeAreaView>
      <LikesContainer>
        <EmptySection
          message="You’re new here! No likes yet. Keep liking people to increase the odds!"
          image={HeartIcon}
          size={120}
        />
      </LikesContainer>
    </SafeAreaView>
  )
}

export default LikesScreen
