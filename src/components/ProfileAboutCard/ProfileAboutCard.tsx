import React from 'react'
import { Platform, Text } from 'react-native'
import { ProfileAboutCardProps } from './ProfileAboutCard.props'

import {
  ProfileAboutCardContainer,
  ProfileAboutCardTitle,
  ProfileAboutContainer,
  ProfileAboutIcon,
  styles,
} from './ProfileAboutCard.styles'

import AboutIcon from '../../assets/icons/about-icon.png'

function ProfileAboutCard({ about, title }: ProfileAboutCardProps) {
  return (
    <ProfileAboutCardContainer
      style={Platform.OS === 'ios' ? styles.shadow : styles.elevation}>
      <ProfileAboutContainer>
        <ProfileAboutIcon source={AboutIcon} resizeMode="contain" />
        <ProfileAboutCardTitle>About {title}</ProfileAboutCardTitle>
      </ProfileAboutContainer>
      <Text style={styles.body}>{about}</Text>
    </ProfileAboutCardContainer>
  )
}

export default ProfileAboutCard
