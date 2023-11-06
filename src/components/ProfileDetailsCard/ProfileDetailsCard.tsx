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
import LocationIconSrc from '../../assets/icons/location.png'
import BirthDayIconSrc from '../../assets/icons/birthday.png'
import WorkIconSrc from '../../assets/icons/workplaceORjobtitle_NoCircle.png'
import HeightIconSrc from '../../assets/icons/height.png'
import SchoolIconSrc from '../../assets/icons/schoolProfile.png'
import MassIconSrc from '../../assets/icons/GO_TO_MASS.png'
import ChurchIconSrc from '../../assets/icons/CHURCH.png'
import SearchIconSrc from '../../assets/icons/search.png'
import { convertToFeetAndInchesForGeneralInfo } from '../../utils/Signup.Utils'
import {
  getChurchTeachingLabel,
  getDatingIntention,
} from '../../utils/SettingsUtils'
import { dynamicCSS } from '../../utils/styleUtils'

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
                source={BirthDayIconSrc}
                resizeMode="cover"
                style={styles.profileDetailsIcon}
              />
              <Text style={styles.gen_info_text}>{age}</Text>
            </View>
            <ProfileDetailsVerticalDivider />
          </>
        ) : null}

        {height ? (
          <>
            <View style={styles.ageContainer}>
              <ProfileDetailsIcon
                source={HeightIconSrc}
                resizeMode="cover"
                style={styles.profileDetailsIcon}
              />
              <Text style={styles.gen_info_text}>
                {convertToFeetAndInchesForGeneralInfo(height)}
              </Text>
            </View>

            <ProfileDetailsVerticalDivider />
          </>
        ) : null}

        {location && (
          <View style={styles.locationContainer}>
            <ProfileDetailsIcon
              source={LocationIconSrc}
              resizeMode="contain"
              style={styles.profileLocationIcon}
            />
            <Text
              style={styles.gen_info_text}
              numberOfLines={1}
              ellipsizeMode="tail">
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
                  source={WorkIconSrc}
                  resizeMode="contain"
                  style={styles.workIconStyle}
                />
                <Text
                  style={[styles.gen_info_text, dynamicCSS('marginLeft', 14)]}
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
                  source={SchoolIconSrc}
                  resizeMode="contain"
                  style={styles.schoolIconStyle}
                />
                <Text
                  style={[styles.gen_info_text, dynamicCSS('marginLeft', 14)]}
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
                  source={MassIconSrc}
                  resizeMode="contain"
                  style={styles.massIconStyle}
                />
                <Text
                  style={styles.gen_info_text}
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
                  source={ChurchIconSrc}
                  resizeMode="contain"
                  style={styles.massIconStyle}
                />
                <Text
                  style={styles.gen_info_text}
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
                  source={SearchIconSrc}
                  resizeMode="contain"
                  style={styles.massIconStyle}
                />
                <Text
                  style={styles.gen_info_text}
                  numberOfLines={1}
                  ellipsizeMode="tail">
                  {getDatingIntention(dating_intentions)}
                </Text>
              </ProfileDetailsWorkContent>
            </ProfileDetailsContentContainer>
          </>
        ) : null}
      </>
    </ProfileDetailsCardContainer>
  )
}

export default ProfileDetailsCard
