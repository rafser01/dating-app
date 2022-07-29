import React from 'react'
import { Platform, StyleSheet } from 'react-native'
import { ProfileDetailsCardProps } from '.'
import {
  ProfileDetailsCardContainer,
  ProfileDetailsContent,
  ProfileDetailsContentContainer,
  ProfileDetailsIcon,
  ProfileDetailsText,
  ProfileDetailsVerticalDivider,
  ProfileDetailsHorizontalDivider,
  ProfileDetailsWorkContent,
  ProfileDetailsWorkText,
} from './ProfileDetailsCard.styled'
import LocationIcon from '../../assets/icons/location.png'
import AgeIcon from '../../assets/icons/birthday.png'
import EducationIcon from '../../assets/icons/education.png'
import WorkIcon from '../../assets/icons/work.png'
import { theme } from '../../theme'

function ProfileDetailsCard({
  age,
  location,
  company,
  occupation,
  education,
  isMe,
}: ProfileDetailsCardProps) {
  return (
    <ProfileDetailsCardContainer
      style={
        Platform.OS === 'ios' ? styles.shadowStyle : styles.elevationStyle
      }>
      <ProfileDetailsContentContainer>
        {age && (
          <ProfileDetailsContent>
            <ProfileDetailsIcon
              source={AgeIcon}
              resizeMode="cover"
              style={styles.profileDetailsIcon}
            />
            <ProfileDetailsText style={styles.profileAgeText}>
              {age}
            </ProfileDetailsText>
          </ProfileDetailsContent>
        )}
        <ProfileDetailsVerticalDivider />

        {location && (
          <ProfileDetailsContent>
            <ProfileDetailsIcon
              source={LocationIcon}
              resizeMode="contain"
              style={styles.profileLocationIcon}
            />
            <ProfileDetailsText numberOfLines={1}>
              {location}
            </ProfileDetailsText>
          </ProfileDetailsContent>
        )}
      </ProfileDetailsContentContainer>

      {company && occupation ? <ProfileDetailsHorizontalDivider /> : null}

      <ProfileDetailsContentContainer>
        {company && occupation ? (
          <ProfileDetailsWorkContent>
            <ProfileDetailsIcon
              source={WorkIcon}
              resizeMode="contain"
              style={styles.workIconStyle}
            />
            {isMe ? (
              <ProfileDetailsText
                numberOfLines={
                  1
                }>{`${occupation} at ${company}`}</ProfileDetailsText>
            ) : (
              <ProfileDetailsWorkText
                numberOfLines={
                  1
                }>{`${occupation} at ${company}`}</ProfileDetailsWorkText>
            )}
          </ProfileDetailsWorkContent>
        ) : null}
      </ProfileDetailsContentContainer>

      {education && <ProfileDetailsHorizontalDivider />}

      <ProfileDetailsContentContainer>
        {education && (
          <ProfileDetailsWorkContent>
            <ProfileDetailsIcon
              source={EducationIcon}
              resizeMode="contain"
              style={styles.educationIconStyle}
            />
            {isMe ? (
              <ProfileDetailsText>{education}</ProfileDetailsText>
            ) : (
              <ProfileDetailsWorkText>{education}</ProfileDetailsWorkText>
            )}
          </ProfileDetailsWorkContent>
        )}
      </ProfileDetailsContentContainer>
    </ProfileDetailsCardContainer>
  )
}

export default ProfileDetailsCard

const styles = StyleSheet.create({
  shadowStyle: {
    shadowColor: theme.colors.black,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.16,
  },
  elevationStyle: { elevation: 8 },
  profileDetailsIcon: { width: 20, height: 20 },
  profileLocationIcon: {
    marginLeft: 10,
    marginRight: 5,
    width: 18,
    height: 18,
  },
  profileAgeText: { marginLeft: 5, marginRight: 10 },
  workIconStyle: { marginRight: 10, width: 18, height: 18 },
  educationIconStyle: { marginLeft: -7, width: 28, height: 28, marginRight: 5 },
})
