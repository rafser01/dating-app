import React from 'react'
import { Platform, StyleSheet } from 'react-native'
import { theme } from '../../theme'
import Loader from '../Loader'
import { ProfileAnswerCardProps } from './ProfileAnswerCard.props'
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
      style={Platform.OS === 'ios' ? styles.shadow : styles.elevation}>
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

const styles = StyleSheet.create({
  shadow: {
    shadowColor: theme.colors.black,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.16,
  },
  elevation: { elevation: 8 },
})
