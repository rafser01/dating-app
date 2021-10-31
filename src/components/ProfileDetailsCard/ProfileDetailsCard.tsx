import React from 'react'
import { Platform, View } from 'react-native'
import { ProfileDetailsCardProps } from '.'
import {
  ProfileDetailsCardContainer,
  ProfileDetailsContent,
  ProfileDetailsContentContainer,
  ProfileDetailsIcon,
  ProfileDetailsText,
  ProfileDetailsVerticalDivider,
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
        Platform.OS === 'ios'
          ? {
              shadowColor: '#000',
              shadowRadius: 2,
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.16,
            }
          : { elevation: 8 }
      }>
      <ProfileDetailsContentContainer>
        {age && (
          <ProfileDetailsContent>
            <ProfileDetailsIcon source={AgeIcon} />
            <ProfileDetailsText style={{ marginLeft: 10, marginRight: 10 }}>
              {age}
            </ProfileDetailsText>
          </ProfileDetailsContent>
        )}
        <ProfileDetailsVerticalDivider />

        {location && (
          <ProfileDetailsContent>
            <ProfileDetailsIcon
              source={LocationIcon}
              style={{ marginLeft: 10, marginRight: 5, width: 20, height: 20 }}
            />
            <ProfileDetailsText>{location}</ProfileDetailsText>
          </ProfileDetailsContent>
        )}

        {company && occupation && (
          <ProfileDetailsContent>
            <ProfileDetailsIcon
              source={WorkIcon}
              style={{ marginLeft: 10, marginRight: 5, width: 20, height: 20 }}
            />
            <ProfileDetailsText>{`${occupation} at ${company}`}</ProfileDetailsText>
          </ProfileDetailsContent>
        )}

        {education && (
          <ProfileDetailsContent>
            <ProfileDetailsIcon
              source={EducationIcon}
              style={{ marginLeft: 10, marginRight: 5, width: 20, height: 20 }}
            />
            <ProfileDetailsText>{education}</ProfileDetailsText>
          </ProfileDetailsContent>
        )}
      </ProfileDetailsContentContainer>
    </ProfileDetailsCardContainer>
  )
}

export default ProfileDetailsCard
