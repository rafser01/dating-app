import React from 'react'
import { Platform, Text } from 'react-native'
import Loader from '../Loader'
import { ProfileAnswerCardProps } from './ProfileAnswerCard.props'
import { ProfileAnswerCardLoader, styles } from './ProfileAnswerCard.styles'
import { Box } from '../Box'
import { SCREEN_WIDTH } from '../../constants'
import { RestyleText } from '../ReStyleText'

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

  const CONTAINER_WIDTH = SCREEN_WIDTH * 0.9
  const TEXT_CONTAINER_WIDTH = SCREEN_WIDTH * 0.8

  return (
    <Box
      borderRadius={8}
      backgroundColor="background"
      width={CONTAINER_WIDTH}
      marginVertical={'small'}
      style={[dynamicStyles, animateStyle, styles.paddingContainer]}>
      <Box width={TEXT_CONTAINER_WIDTH}>
        <RestyleText numberOfLines={1} ellipsizeMode="tail" style={styles.question}>
          {question}
        </RestyleText>
        <Text numberOfLines={8} ellipsizeMode="tail" style={styles.answer}>
          {answer}
        </Text>
      </Box>
      {loading && (
        <ProfileAnswerCardLoader>
          <Loader />
        </ProfileAnswerCardLoader>
      )}
    </Box>
  )
}

export default ProfileAnswerCard
