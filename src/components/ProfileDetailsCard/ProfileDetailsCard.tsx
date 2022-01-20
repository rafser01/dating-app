import React from 'react'
import { Platform } from 'react-native'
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
      </ProfileDetailsContentContainer>

      {company && occupation && <ProfileDetailsHorizontalDivider />}

      <ProfileDetailsContentContainer>
        {company && occupation && (
          <ProfileDetailsWorkContent>
            <ProfileDetailsIcon
              source={WorkIcon}
              resizeMode="contain"
              style={{ marginRight: 10 }}
            />
            {isMe ? (
              <ProfileDetailsText>{`${occupation} at ${company}`}</ProfileDetailsText>
            ) : (
              <ProfileDetailsWorkText>{`${occupation} at ${company}`}</ProfileDetailsWorkText>
            )}
          </ProfileDetailsWorkContent>
        )}
      </ProfileDetailsContentContainer>

      {education && <ProfileDetailsHorizontalDivider />}

      <ProfileDetailsContentContainer>
        {education && (
          <ProfileDetailsContent>
            <ProfileDetailsIcon
              source={EducationIcon}
              resizeMode="contain"
              style={{ marginLeft: -7, width: 37, height: 37, marginRight: 5 }}
            />
            {isMe ? (
              <ProfileDetailsText>{education}</ProfileDetailsText>
            ) : (
              <ProfileDetailsWorkText>{education}</ProfileDetailsWorkText>
            )}
          </ProfileDetailsContent>
        )}
      </ProfileDetailsContentContainer>
    </ProfileDetailsCardContainer>
  )
}

export default ProfileDetailsCard
