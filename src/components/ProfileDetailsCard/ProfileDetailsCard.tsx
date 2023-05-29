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
import AgeIcon from '../../assets/icons/birthday_new.png'
import EducationIcon from '../../assets/icons/education.png'
import WorkIcon from '../../assets/icons/job_work.png'
import HeightIcon from '../../assets/icons/height.png'
import SchoolIcon from '../../assets/icons/school_icon.png'
import MassIcon from '../../assets/icons/GO_TO_MASS.png'
import ChurchIcon from '../../assets/icons/CHURCH.png'
import SearchIcon from '../../assets/icons/search_icon.png'
import { convertToFeetAndInchesForGeneralInfo } from '../../utils/Signup.Utils'
import {
  getChurchTeachingLabel,
  getDatingIntention,
} from '../../utils/SettingsUtils'

const ProfileDetailsCard: React.FC<ProfileDetailsCardProps> = ({ user }) => {
  const {
    age,
    job_title,
    job_title_visible,
    occupation,
    go_to_mass,
    go_to_mass_visible,
    church_teaching_visible,
    location,
    height,
    education,
    school,
    school_visible,
    dating_intentions_visible,
    dating_intentions,
  } = user
  return (
    <ProfileDetailsCardContainer
      style={
        Platform.OS === 'ios' ? styles.shadowStyle : styles.elevationStyle
      }>
      <ProfileDetailsContentContainer
        style={styles.profileDetailsContentContainer}>
        {age ? (
          <>
            <View style={styles.ageContainer}>
              <ProfileDetailsIcon
                source={AgeIcon}
                resizeMode="cover"
                style={styles.profileDetailsIcon}
              />
              <Text style={styles.ageText}>{age}</Text>
            </View>
            <ProfileDetailsVerticalDivider />
          </>
        ) : null}

        {height ? (
          <>
            <View style={styles.ageContainer}>
              <ProfileDetailsIcon
                source={HeightIcon}
                resizeMode="cover"
                style={styles.profileDetailsIcon}
              />
              <Text style={styles.detail}>
                {convertToFeetAndInchesForGeneralInfo(height)}
              </Text>
            </View>

            <ProfileDetailsVerticalDivider />
          </>
        ) : null}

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

      <>
        {job_title_visible && job_title ? (
          <>
            <ProfileDetailsHorizontalDivider style={styles.dividerHorizontal} />

            <ProfileDetailsContentContainer>
              <ProfileDetailsWorkContent>
                <ProfileDetailsIcon
                  source={WorkIcon}
                  resizeMode="contain"
                  style={styles.workIconStyle}
                />
                <Text
                  style={styles.workJobText}
                  numberOfLines={1}
                  ellipsizeMode="tail">{`${job_title} at ${occupation}`}</Text>
              </ProfileDetailsWorkContent>
            </ProfileDetailsContentContainer>
          </>
        ) : null}
      </>

      <>
        {school_visible && school ? (
          <>
            <ProfileDetailsHorizontalDivider style={styles.dividerHorizontal} />

            <ProfileDetailsContentContainer>
              <ProfileDetailsWorkContent>
                <ProfileDetailsIcon
                  source={SchoolIcon}
                  resizeMode="contain"
                  style={styles.schoolIconStyle}
                />
                <Text
                  style={styles.workJobText}
                  numberOfLines={1}
                  ellipsizeMode="tail">
                  {school}
                </Text>
              </ProfileDetailsWorkContent>
            </ProfileDetailsContentContainer>
          </>
        ) : null}
      </>
      <>
        {go_to_mass_visible && go_to_mass ? (
          <>
            <ProfileDetailsHorizontalDivider style={styles.dividerHorizontal} />

            <ProfileDetailsContentContainer>
              <ProfileDetailsWorkContent>
                <ProfileDetailsIcon
                  source={MassIcon}
                  resizeMode="contain"
                  style={styles.massIconStyle}
                />
                <Text
                  style={styles.workJobText}
                  numberOfLines={1}
                  ellipsizeMode="tail">
                  {go_to_mass}
                </Text>
              </ProfileDetailsWorkContent>
            </ProfileDetailsContentContainer>
          </>
        ) : null}
      </>

      <>
        {church_teaching_visible ? (
          <>
            <ProfileDetailsHorizontalDivider style={styles.dividerHorizontal} />

            <ProfileDetailsContentContainer>
              <ProfileDetailsWorkContent>
                <ProfileDetailsIcon
                  source={ChurchIcon}
                  resizeMode="contain"
                  style={styles.massIconStyle}
                />
                <Text
                  style={styles.churchText}
                  numberOfLines={1}
                  ellipsizeMode="tail">
                  {getChurchTeachingLabel(user)}
                </Text>
              </ProfileDetailsWorkContent>
            </ProfileDetailsContentContainer>
          </>
        ) : null}
      </>

      <>
        {dating_intentions_visible && dating_intentions ? (
          <>
            <ProfileDetailsHorizontalDivider style={styles.dividerHorizontal} />

            <ProfileDetailsContentContainer>
              <ProfileDetailsWorkContent>
                <ProfileDetailsIcon
                  source={SearchIcon}
                  resizeMode="contain"
                  style={styles.massIconStyle}
                />
                <Text
                  style={styles.churchText}
                  numberOfLines={1}
                  ellipsizeMode="tail">
                  {getDatingIntention(dating_intentions)}
                </Text>
              </ProfileDetailsWorkContent>
            </ProfileDetailsContentContainer>
          </>
        ) : null}
      </>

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
