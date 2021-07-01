import React from 'react'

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
    <ProfileAnswerCardContainer>
      <ProfileAnswerCardQuestion>{question}</ProfileAnswerCardQuestion>
      <ProfileAnswerCardAnswer>{answer}</ProfileAnswerCardAnswer>
    </ProfileAnswerCardContainer>
  )
}

export default ProfileAnswerCard
