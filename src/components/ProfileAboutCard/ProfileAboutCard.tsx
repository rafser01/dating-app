import React from 'react'
import { Platform, StyleSheet } from 'react-native'
import { ProfileAboutCardProps } from './ProfileAboutCard.props'

import {
  ProfileAboutCardContainer,
  ProfileAboutCardTitle,
  ProfileAboutCardAbout,
  ProfileAboutContainer,
  ProfileAboutIcon,
} from './ProfileAboutCard.styles'

import AboutIcon from '../../assets/icons/about-icon.png'
import { theme } from '../../theme'

function ProfileAboutCard({ about, title }: ProfileAboutCardProps) {
  return (
    <ProfileAboutCardContainer
      style={Platform.OS === 'ios' ? styles.shadow : styles.elevation}>
      <ProfileAboutContainer>
        <ProfileAboutIcon source={AboutIcon} resizeMode="contain" />
        <ProfileAboutCardTitle>About {title}</ProfileAboutCardTitle>
      </ProfileAboutContainer>
      <ProfileAboutCardAbout>{about}</ProfileAboutCardAbout>
    </ProfileAboutCardContainer>
  )
}

export default ProfileAboutCard

const styles = StyleSheet.create({
  shadow: {
    shadowColor: theme.colors.black,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.16,
  },
  elevation: { elevation: 8 },
})
