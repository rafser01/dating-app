import React from 'react'
import { SafeAreaView, StyleSheet } from 'react-native'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants/layout'
import { palette, typography } from '../../theme'

import { Box } from '../Box'
import { RestyleText } from '../ReStyleText'
import FastImage from 'react-native-fast-image'
import { IconButton } from 'react-native-paper'
import { useNavigation } from '@react-navigation/native'
import PhoneScreenIcon from '../../assets/icons/phone_number.png'
import ShieldIcon from '../../assets/icons/verification.png'
import NameIcon from '../../assets/icons/name.png'
import EmailIcon from '../../assets/icons/email.png'
import DOBIcon from '../../assets/icons/dob.png'
import PNIcon from '../../assets/icons/PN.png'
import LocationIcon from '../../assets/icons/location_v2.png'
import GenderSexIcon from '../../assets/icons/SexGender.png'
import HeightIcon from '../../assets/icons/height_icon.png'
import WorkJobIcon from '../../assets/icons/workplaceORjobtitle.png'
import LevelMassChurch from '../../assets/icons/church_teachings.png'
import MassIcon from '../../assets/icons/mass_icon.png'
import DatingIntentionsIcon from '../../assets/icons/dating_intentions.png'
import PhotosIcon from '../../assets/icons/photos.png'
import ProfileAnswersIcon from '../../assets/icons/profile_answers.png'
import SchoolIcon from '../../assets/icons/school.png'
import {
  BASIC_INFO_STEPS,
  FILL_OUT_PROFILE,
  MORE_INFO,
  PRIMARY,
} from './ProgressBar.type'
import { dynamicCSS } from '../../utils/styleUtils'
import { IS_IOS } from '../../constants/breakpoint'

type Props = {
  text?: string
  type: 'INITIAL' | 'BASIC_INFO' | 'MORE_DETAILS' | 'FILL_OUT_YOUR_PROFILE'
  step: number
  hasCloseIcon?: boolean
}
const ProgressBar: React.FC<Props> = ({ text, type, step, hasCloseIcon }) => {
  const navigation = useNavigation()
  const getIcon = () => {
    switch (type) {
      case 'INITIAL':
        if (step == PRIMARY.PHONE) {
          return PhoneScreenIcon
        } else if (step == PRIMARY.OTP) {
          return ShieldIcon
        }
        break
      case 'BASIC_INFO':
        switch (step) {
          case BASIC_INFO_STEPS.NAME:
            return NameIcon
          case BASIC_INFO_STEPS.EMAIL:
            return EmailIcon
          case BASIC_INFO_STEPS.DOB:
            return DOBIcon
          case BASIC_INFO_STEPS.NOTIFICATION:
            return PNIcon
        }
        break
      case 'MORE_DETAILS':
        switch (step) {
          case MORE_INFO.LOCATION:
            return LocationIcon
          case MORE_INFO.GENDER:
            return GenderSexIcon
          case MORE_INFO.HEIGHT:
            return HeightIcon
          case MORE_INFO.WORK:
            return WorkJobIcon
          case MORE_INFO.JOB:
            return WorkJobIcon
          case MORE_INFO.SCHOOL:
            return SchoolIcon
          case MORE_INFO.LEVEL_OF_ATTAINED:
            return SchoolIcon
          case MORE_INFO.MASS:
            return MassIcon
          case MORE_INFO.CHURCH_TEACHING:
            return LevelMassChurch
          case MORE_INFO.DATING_INTENTION:
            return DatingIntentionsIcon
        }
        break
      case 'FILL_OUT_YOUR_PROFILE':
        switch (step) {
          case FILL_OUT_PROFILE.PHOTOS:
            return PhotosIcon
          case FILL_OUT_PROFILE.PROFILE_ANSWERS:
            return ProfileAnswersIcon
        }
        break
    }
  }

  const maxLengthOfTheSection = () => {
    if (type == 'INITIAL') {
      return PRIMARY.OTP
    } else if (type == 'BASIC_INFO') {
      return BASIC_INFO_STEPS.NOTIFICATION
    } else if (type == 'MORE_DETAILS') {
      return MORE_INFO.DATING_INTENTION
    } else if (type == 'FILL_OUT_YOUR_PROFILE') {
      return FILL_OUT_PROFILE.PROFILE_ANSWERS
    }
    return 0
  }
  // Progress bar max height SCREEN_HEIGHT * .20 & status bar SCREEN_HEIGHT * .03
  const closeIconHeight = SCREEN_HEIGHT * 0.04
  const textGroupHeight = SCREEN_HEIGHT * 0.05
  const screenIconheight = SCREEN_HEIGHT * (IS_IOS ? 0.08 : 0.045)

  const renderRemainingSteps = () => {
    const items = []
    // if(type == 'INITIAL'){
    //   items.push(
    //     <FastImage key={0} style={{width: 40, height: 40}} source={getIcon()} />
    //   )
    //   return items
    // }

    for (let i = step == 0 ? 0 : step - 1; i <= maxLengthOfTheSection(); i++) {
      if (i == step) {
        items.push(
          <FastImage key={i} style={styles.iconStyle} source={getIcon()} />
        )
        continue
      }
      items.push(
        <Box
          key={i}
          style={[
            styles.dotIcon,
            dynamicCSS(
              'backgroundColor',
              i > step ? palette.grey11 : palette.dark
            ),
          ]}></Box>
      )
    }
    // console.log(items.length)
    return items
  }

  return (
    <SafeAreaView style={styles.container}>
      <Box
        alignSelf="flex-end"
        justifyContent="center"
        style={[
          dynamicCSS('paddingHorizontal', 25),
          dynamicCSS('marginTop', IS_IOS ? 0 : 50),
        ]}
        height={closeIconHeight}>
        {hasCloseIcon && (
          <IconButton
            size={20}
            icon={'close'}
            color="black"
            onPress={() => navigation.goBack()}
          />
        )}
      </Box>

      <Box
        // backgroundColor='primary'
        width={SCREEN_WIDTH}
        height={textGroupHeight}
        style={styles.textGroup}>
        {text && (
          <RestyleText
            fontFamily={typography.poppins}
            fontSize={12}
            color="grey9">
            {text || ''}
          </RestyleText>
        )}
      </Box>
      <Box
        // backgroundColor='grey'
        style={[
          styles.screenIcon,
          dynamicCSS('paddingHorizontal', step == 0 ? 20 : 0),
        ]}
        width={SCREEN_WIDTH}
        height={screenIconheight}>
        {renderRemainingSteps()}
      </Box>
    </SafeAreaView>
  )
}

export default ProgressBar

const styles = StyleSheet.create({
  textGroup: { justifyContent: 'center', alignItems: 'center' },
  container: {
    height: SCREEN_HEIGHT * 0.2,
    width: SCREEN_WIDTH,
    position: 'absolute',
  },
  screenIcon: { flexDirection: 'row', alignItems: 'center' },
  iconStyle: { width: 40, height: 40 },
  dotIcon: { width: 7, height: 7, borderRadius: 4, marginHorizontal: 10 },
})
