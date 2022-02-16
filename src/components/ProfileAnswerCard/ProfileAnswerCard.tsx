import React from 'react'
import { Platform } from 'react-native'

import Loader from '../Loader'

//PROPS TYPES
import { ProfileAnswerCardProps } from './ProfileAnswerCard.props'

//STYLES
import {
  ProfileAnswerCardContainer,
  ProfileAnswerCardQuestion,
  ProfileAnswerCardAnswer,
  ProfileAnswerCardLoader,
} from './ProfileAnswerCard.styles'

function ProfileAnswerCard({
  question,
  answer,
  loading,
}: ProfileAnswerCardProps) {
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
      <ProfileAnswerCardAnswer weight="bold">{answer}</ProfileAnswerCardAnswer>
      {loading && (
        <ProfileAnswerCardLoader>
          <Loader />
        </ProfileAnswerCardLoader>
      )}
    </ProfileAnswerCardContainer>
  )
}

export default ProfileAnswerCard
