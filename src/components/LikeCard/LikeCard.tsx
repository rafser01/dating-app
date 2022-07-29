import React from 'react'

import { StyleSheet } from 'react-native'
import Image from '../Image'
import { LikeCardProps } from './LikeCard.props'
import {
  LikeCardContainer,
  LikeCardImageContainer,
  LikeCardName,
  PhotoBlurContainer,
  LikeCardDivider,
} from './LikeCard.styled'

const LikeCard = ({ user, onPressed, disabled }: LikeCardProps) => {
  return (
    <LikeCardContainer onPress={onPressed} disabled={disabled}>
      <LikeCardName>{user?.first_name}</LikeCardName>
      <LikeCardDivider />
      <LikeCardImageContainer haveImage={!!user?.avatar_url}>
        {user?.avatar_url && (
          <>
            <Image url={user?.avatar_url} style={styles.imageStyle} />
            {disabled && <PhotoBlurContainer style={styles.blurStyle} />}
          </>
        )}
      </LikeCardImageContainer>
    </LikeCardContainer>
  )
}

export default LikeCard

const styles = StyleSheet.create({
  imageStyle: {
    resizeMode: 'cover',
    height: '100%',
    width: '100%',
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
  },
  blurStyle: {
    resizeMode: 'cover',
    height: '100%',
    width: '100%',
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
  },
})
