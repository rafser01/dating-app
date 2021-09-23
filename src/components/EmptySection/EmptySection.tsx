import React from 'react'
import { EmptySectionProps } from './EmptySection.props'
import {
  EmptySectionContainer,
  EmptySectionImage,
  EmptySectionImageContainer,
  EmptySectionMessage,
  EmptySectionMessageContainer,
} from './EmptySection.styled'

const EmptySection = ({ message, image, size }: EmptySectionProps) => {
  return (
    <EmptySectionContainer>
      <EmptySectionImageContainer>
        <EmptySectionImage source={image} size={size} resizeMode={'contain'} />
      </EmptySectionImageContainer>
      <EmptySectionMessageContainer>
        <EmptySectionMessage align={'center'}>{message}</EmptySectionMessage>
      </EmptySectionMessageContainer>
    </EmptySectionContainer>
  )
}

export default EmptySection
