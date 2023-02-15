import React from 'react'
import { Platform, Text } from 'react-native'
import { SCREEN_WIDTH } from '../../constants'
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
}: ProfileAnswerCardProps) {
  let fontSize = 0
  switch (true) {
    case answer?.length > 170:
      fontSize = SCREEN_WIDTH * 0.0675 * 0.9
      break
    case answer?.length > 150:
      fontSize = SCREEN_WIDTH * 0.0675 * 1
      break
    default:
      fontSize = styles?.answer?.fontSize
  }
  return (
    <ProfileAnswerCardContainer
      style={Platform.OS === 'ios' ? styles.shadow : styles.elevation}>
      <Text style={styles.question}>{question}</Text>
      <Text style={[styles.answer, { fontSize: fontSize }]}>{answer}</Text>
      {loading && (
        <ProfileAnswerCardLoader>
          <Loader />
        </ProfileAnswerCardLoader>
      )}
    </ProfileAnswerCardContainer>
  )
}

export default ProfileAnswerCard
