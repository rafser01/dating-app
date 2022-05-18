import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import {
  OutOfLikesContainer,
  OutOfLikesDescriptionContainer,
  OutOfLikesText,
  OutOfLikesTitle,
} from './OutOfLikes.styled'

const OutOfLikesScreen = () => {
  return (
    <SafeAreaView>
      <OutOfLikesContainer>
        <OutOfLikesTitle>You’re out of</OutOfLikesTitle>
        <OutOfLikesTitle>likes - for today!</OutOfLikesTitle>
        <OutOfLikesDescriptionContainer>
          <OutOfLikesText align="center">
            We’re all about intentional connection, so we limit likes. Come back
            tomorrow to send more
          </OutOfLikesText>
        </OutOfLikesDescriptionContainer>
      </OutOfLikesContainer>
    </SafeAreaView>
  )
}

export default OutOfLikesScreen
