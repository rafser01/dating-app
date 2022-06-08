import React from 'react'

import Image from '../Image'
import { LikeCardProps } from './LikeCard.props'
import {
  LikeCardContainer,
  LikeCardImageContainer,
  LikeCardName,
  LikeComment,
  PhotoBlurContainer,
  LikeCardDivider,
} from './LikeCard.styled'

const LikeCard = ({ user, onPressed, disabled }: LikeCardProps) => {
  return (
    <LikeCardContainer onPress={onPressed} disabled={disabled}>
      <LikeComment>Like your comment</LikeComment>
      <LikeCardDivider />
      <LikeCardName>{user?.first_name}</LikeCardName>
      <LikeCardDivider />
      <LikeCardImageContainer haveImage={!!user?.avatar_url}>
        {user?.avatar_url && (
          <>
            <Image
              url={user?.avatar_url}
              style={{
                resizeMode: 'cover',
                height: '100%',
                width: '100%',
                borderBottomLeftRadius: 10,
                borderBottomRightRadius: 10,
              }}
            />
            {disabled && (
              <PhotoBlurContainer
                style={{
                  resizeMode: 'cover',
                  height: '100%',
                  width: '100%',
                  borderBottomLeftRadius: 10,
                  borderBottomRightRadius: 10,
                }}
              />
            )}
          </>
        )}
      </LikeCardImageContainer>
    </LikeCardContainer>
  )
}

export default LikeCard
