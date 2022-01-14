import React from 'react'
import { Platform } from 'react-native'

//PROPS TYPES
import { ProfileAboutCardProps } from './ProfileAboutCard.props'

//STYLES
import {
  ProfileAboutCardContainer,
  ProfileAboutCardTitle,
  ProfileAboutCardAbout,
} from './ProfileAboutCard.styles'

function ProfileAboutCard({ about }: ProfileAboutCardProps) {
  return (
    <ProfileAboutCardContainer
      style={
        Platform.OS === 'ios'
          ? {
              shadowColor: '#000',
              shadowRadius: 2,
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.16,
            }
          : { elevation: 8 }
      }>
      <ProfileAboutCardTitle>About Me</ProfileAboutCardTitle>
      <ProfileAboutCardAbout>{about}</ProfileAboutCardAbout>
    </ProfileAboutCardContainer>
  )
}

export default ProfileAboutCard
