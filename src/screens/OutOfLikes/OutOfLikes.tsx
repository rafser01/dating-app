import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import {
  OutOfLikesContainer,
  OutOfLikesDescription,
  OutOfLikesDescriptionContainer,
  OutOfLikesTitle,
} from './OutOfLikes.styled'

const OutOfLikesScreen = () => {
  return (
    <SafeAreaView>
      <OutOfLikesContainer>
        <OutOfLikesTitle>You’re out of</OutOfLikesTitle>
        <OutOfLikesTitle>likes - for today!</OutOfLikesTitle>
        <OutOfLikesDescriptionContainer>
          <OutOfLikesDescription>
            We’re all about intentional connection,
          </OutOfLikesDescription>
          <OutOfLikesDescription>so we limit likes</OutOfLikesDescription>
          <OutOfLikesDescription>
            Come back tomorrow to send more
          </OutOfLikesDescription>
        </OutOfLikesDescriptionContainer>
      </OutOfLikesContainer>
    </SafeAreaView>
  )
}

export default OutOfLikesScreen
