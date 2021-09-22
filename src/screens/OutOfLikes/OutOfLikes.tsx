import React from 'react'
import { Text } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import {
  OutOfLikesButton,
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
            Want to see more great people?
          </OutOfLikesDescription>
          <OutOfLikesDescription>
            Upgrade to Premium, or wait
          </OutOfLikesDescription>
          <OutOfLikesDescription>
            tomorrow for more potential
          </OutOfLikesDescription>
          <OutOfLikesDescription>connections</OutOfLikesDescription>
        </OutOfLikesDescriptionContainer>
        <OutOfLikesButton textProps={{ size: 25 }}>
          See more today
        </OutOfLikesButton>
      </OutOfLikesContainer>
    </SafeAreaView>
  )
}

export default OutOfLikesScreen
