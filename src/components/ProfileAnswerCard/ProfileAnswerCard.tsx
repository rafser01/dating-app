import React from 'react'
import { Platform } from 'react-native'

//PROPS TYPES
import { ProfileAnswerCardProps } from './ProfileAnswerCard.props'

//STYLES
import {
  ProfileAnswerCardContainer,
  ProfileAnswerCardQuestion,
  ProfileAnswerCardAnswer,
} from './ProfileAnswerCard.styles'

function ProfileAnswerCard({ question, answer }: ProfileAnswerCardProps) {
  return (
    <ProfileAnswerCardContainer
      style={
        Platform.OS === 'ios'
          ? {
              shadowColor: '#000',
              shadowRadius: 2,
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.16,
            }
          : { elevation: 8 }
      }>
      <ProfileAnswerCardQuestion weight={answer ? 'bold' : 'normal'}>
        {question}
      </ProfileAnswerCardQuestion>
      <ProfileAnswerCardAnswer>{answer}</ProfileAnswerCardAnswer>
    </ProfileAnswerCardContainer>
  )
}

export default ProfileAnswerCard
