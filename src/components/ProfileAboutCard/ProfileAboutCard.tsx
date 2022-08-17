import React from 'react'
import { Platform, Text } from 'react-native'
import { ProfileAboutCardProps } from './ProfileAboutCard.props'

import {
  ProfileAboutCardContainer,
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
        <Text style={styles.title}>About {title}</Text>
      </ProfileAboutContainer>
      <Text style={styles.body}>{about}</Text>
    </ProfileAboutCardContainer>
  )
}

export default ProfileAboutCard
