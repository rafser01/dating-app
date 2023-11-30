import React from 'react'
import { Image, StyleSheet, View } from 'react-native'
import FastImage from 'react-native-fast-image'

import { Text } from '../../../../../components'
import { translate } from '../../../../../i18n'
import {
  styles,
} from '../SurveyModal.styled'
import { Box } from '../../../../../components/Box'
import { ReStyleButtonContainer } from '../../../../../components/ButtonContainer/ButtonContainer'
import { RestyleText } from '../../../../../components/ReStyleText'
import { palette, typography } from '../../../../../theme'
import GatherLogo from '../../../../../assets/icons/BottomTab/gather.png'
import CloseIcon from '../../../../../assets/icons/CloseOrX.png'
import { SCREEN_WIDTH } from '../../../../../constants'
interface Props {
  isThankYou: boolean
}

export const SurveyHeaderContainer: React.FC<Props> = ({ isThankYou }) => {
  if (isThankYou) {
    return (
      <View style={styles.surveryHeaderContainer}>
        <Text style={styles.thankyouText}>
          {translate('discover.thanksForHelping')}
        </Text>
        <FastImage
          style={styles.logoStyle}
          source={require('../../../../../assets/icons/new-logo.png')}
        />
      </View>
    )
  }
  return (

    <Box bg="white" style={RNstyles.container}>
        {/* =-=-= logo wrapper =-=- */}
        <Box bg="primary" style={RNstyles.imgContainer}>
          <Image style={RNstyles.imgStyle} source={GatherLogo} />
        </Box>
        {/*  =-=-= close button =-=-= */}
        <ReStyleButtonContainer
          onPress={() => alert('Close press')}
          style={RNstyles.closeContainer}>
          <Image style={RNstyles.closeButtonStyle} source={CloseIcon} />
        </ReStyleButtonContainer>
        {/* =-=-= title container =-=-=*/}
        <Box alignItems="center">
          <RestyleText
            fontFamily={typography['TiemposHeadline-Semibold']}
            style={RNstyles.titleStyle}>
            {translate('discover.howDidYouHearAboutUs')}
          </RestyleText>
        </Box>
      </Box>  
  )
}
const RNstyles = StyleSheet.create({
  container: {
    borderTopLeftRadius:10,
    borderTopRightRadius: 10,
    alignItems: 'center',
    paddingBottom: 30
  },
  imgContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 40,
    borderColor: palette.white,
    borderWidth: 4,
    top: -30,
  },
  imgStyle: {
    height: 42,
    width: 42,
    tintColor: palette.white,
  },
  closeContainer: {
    right: 20,
    top: 20,
    position: 'absolute',
  },
  closeButtonStyle: {
    height: 12,
    width: 12,
    tintColor: palette.black,
  },
  titleStyle: {
    fontSize: SCREEN_WIDTH * 0.675 * 0.105,
    textAlign: 'center'
  },
})