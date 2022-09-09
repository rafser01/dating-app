import React from 'react'
import { Platform, Text, View } from 'react-native'
import { ProfileDetailsCardProps } from '.'
import {
  ProfileDetailsCardContainer,
  ProfileDetailsContentContainer,
  ProfileDetailsIcon,
  ProfileDetailsVerticalDivider,
  ProfileDetailsHorizontalDivider,
  ProfileDetailsWorkContent,
  styles,
} from './ProfileDetailsCard.styled'
import LocationIcon from '../../assets/icons/location.png'
import AgeIcon from '../../assets/icons/birthday.png'
import EducationIcon from '../../assets/icons/education.png'
import WorkIcon from '../../assets/icons/work.png'

function ProfileDetailsCard({
  age,
  location,
  company,
  occupation,
  education,
}: ProfileDetailsCardProps) {
  return (
    <ProfileDetailsCardContainer
      style={
        Platform.OS === 'ios' ? styles.shadowStyle : styles.elevationStyle
      }>
      <ProfileDetailsContentContainer>
        {age && (
          <View style={styles.ageContainer}>
            <ProfileDetailsIcon
              source={AgeIcon}
              resizeMode="cover"
              style={styles.profileDetailsIcon}
            />
            <Text style={styles.detail}>{age}</Text>
          </View>
        )}
        <ProfileDetailsVerticalDivider />

        {location && (
          <View style={styles.locationContainer}>
            <ProfileDetailsIcon
              source={LocationIcon}
              resizeMode="contain"
              style={styles.profileLocationIcon}
            />
            <Text style={styles.detail} numberOfLines={1} ellipsizeMode="tail">
              {location}
            </Text>
          </View>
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
            <Text
              style={styles.detail}
              numberOfLines={1}
              ellipsizeMode="tail">{`${occupation} at ${company}`}</Text>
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
            <Text style={styles.detail} numberOfLines={1} ellipsizeMode="tail">
              {education}
            </Text>
          </ProfileDetailsWorkContent>
        )}
      </ProfileDetailsContentContainer>
    </ProfileDetailsCardContainer>
  )
}

export default ProfileDetailsCard
