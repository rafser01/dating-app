import React from 'react'
import { EmptySectionProps } from './EmptySection.props'
import {
  EmptySectionContainer,
  EmptySectionImageContainer,
  EmptySectionMessage,
  EmptySectionMessageContainer,
} from './EmptySection.styled'

const EmptySection = ({ message, Svg }: EmptySectionProps) => {
  return (
    <EmptySectionContainer>
      <EmptySectionImageContainer>
        <Svg width={100} height={100} />
      </EmptySectionImageContainer>
      <EmptySectionMessageContainer>
        <EmptySectionMessage align={'center'}>{message}</EmptySectionMessage>
      </EmptySectionMessageContainer>
    </EmptySectionContainer>
  )
}

export default EmptySection
