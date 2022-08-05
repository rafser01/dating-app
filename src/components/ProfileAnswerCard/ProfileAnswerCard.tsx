import React from 'react'
import { Platform, Text } from 'react-native'
import Loader from '../Loader'
import { ProfileAnswerCardProps } from './ProfileAnswerCard.props'
import {
  ProfileAnswerCardContainer,
  ProfileAnswerCardQuestion,
  ProfileAnswerCardLoader,
  styles,
} from './ProfileAnswerCard.styles'

function ProfileAnswerCard({
  question,
  answer,
  loading,
}: ProfileAnswerCardProps) {
  return (
    <ProfileAnswerCardContainer
      style={Platform.OS === 'ios' ? styles.shadow : styles.elevation}>
      <ProfileAnswerCardQuestion weight={answer ? 'bold' : 'normal'}>
        {question}
      </ProfileAnswerCardQuestion>
      <Text style={styles.answer}>{answer}</Text>
      {loading && (
        <ProfileAnswerCardLoader>
          <Loader />
        </ProfileAnswerCardLoader>
      )}
    </ProfileAnswerCardContainer>
  )
}

export default ProfileAnswerCard
