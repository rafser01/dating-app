import React from 'react'
import { LikeHeaderProps } from './LikeHeader.props'
import {
  LikeHeaderContainer,
  LikeHeaderSafeView,
  LikeHeaderTitle,
} from './LikeHeader.styled'

const LikeHeader = ({ title }: LikeHeaderProps) => {
  return (
    <LikeHeaderSafeView>
      <LikeHeaderContainer>
        <LikeHeaderTitle>{title}</LikeHeaderTitle>
      </LikeHeaderContainer>
    </LikeHeaderSafeView>
  )
}

export default LikeHeader
