import React from 'react'
import { Platform, Text } from 'react-native'
import Loader from '../Loader'
import { ProfileAnswerCardProps } from './ProfileAnswerCard.props'
import {
  ProfileAnswerCardContainer,
  ProfileAnswerCardLoader,
  styles,
} from './ProfileAnswerCard.styles'
import { Box } from '../Box'
import { SCREEN_WIDTH } from '../../constants'

function ProfileAnswerCard({
  question,
  answer,
  loading,
  isAnimate,
}: ProfileAnswerCardProps) {
  const dynamicStyles = Platform.OS === 'ios' ? styles.shadow : styles.elevation
  const animateStyle = isAnimate
    ? {
        width: '95%',
        minWidth: '95%',
        justifyContent: 'center',
        alignSelf: 'center',
        height: '95%',
      }
    : {}
  return (
    <ProfileAnswerCardContainer style={[dynamicStyles, animateStyle]}>
      <Box width={SCREEN_WIDTH * 0.7}>
        <Text style={styles.question}>{question}</Text>
        <Text numberOfLines={8} ellipsizeMode="tail" style={styles.answer}>
          {answer}
        </Text>
      </Box>
      {loading && (
        <ProfileAnswerCardLoader>
          <Loader />
        </ProfileAnswerCardLoader>
      )}
    </ProfileAnswerCardContainer>
  )
}

export default ProfileAnswerCard
