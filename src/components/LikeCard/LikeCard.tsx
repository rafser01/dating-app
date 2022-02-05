import React from 'react'

import Image from '../Image'
import { LikeCardProps } from './LikeCard.props'
import {
  LikeCardContainer,
  LikeCardImageContainer,
  LikeCardName,
  LikeCardNameContainer,
} from './LikeCard.styled'

const LikeCard = ({ user, onPressed, disabled }: LikeCardProps) => {
  return (
    <LikeCardContainer onPress={onPressed} disabled={disabled}>
      <LikeCardNameContainer>
        <LikeCardName>{user && user.first_name}</LikeCardName>
      </LikeCardNameContainer>
      <LikeCardImageContainer haveImage={!!user.avatar_url}>
        {user.avatar_url && (
          <Image
            url={user.avatar_url}
            style={{
              resizeMode: 'cover',
              height: '100%',
              width: '100%',
              borderBottomLeftRadius: 10,
              borderBottomRightRadius: 10,
            }}
          />
        )}
      </LikeCardImageContainer>
    </LikeCardContainer>
  )
}

export default LikeCard
