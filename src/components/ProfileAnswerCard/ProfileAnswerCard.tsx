import React from 'react'
import { Platform, Text } from 'react-native'
import Loader from '../Loader'
import { ProfileAnswerCardProps } from './ProfileAnswerCard.props'
import {
  ProfileAnswerCardContainer,
  ProfileAnswerCardLoader,
  styles,
} from './ProfileAnswerCard.styles'

function ProfileAnswerCard({
  question,
  answer,
  loading,
  source,
}: ProfileAnswerCardProps) {
  return (
    <ProfileAnswerCardContainer
      style={Platform.OS === 'ios' ? styles.shadow : styles.elevation}>
      <Text style={styles.question}>{question}</Text>
      <Text
        numberOfLines={source ? 10 : 8}
        ellipsizeMode="tail"
        style={styles.answer}>
        {' '}
        {answer}
      </Text>
      {loading && (
        <ProfileAnswerCardLoader>
          <Loader />
        </ProfileAnswerCardLoader>
      )}
    </ProfileAnswerCardContainer>
  )
}

export default ProfileAnswerCard
