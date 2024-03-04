import React from 'react'
import { Image, StyleSheet, ViewStyle } from 'react-native'

import { translate } from '../../../../../i18n'

import { Box } from '../../../../../components/Box'
import { ReStyleButtonContainer } from '../../../../../components/ButtonContainer/ButtonContainer'
import { RestyleText } from '../../../../../components/ReStyleText'
import { palette, typography } from '../../../../../theme'
import GatherLogo from '../../../../../assets/icons/BottomTab/gather.png'
import CloseIcon from '../../../../../assets/icons/x_letter.png'
import { SCREEN_HEIGHT } from '../../../../../constants'
interface Props {
  closeAction: () => void
  title?: string
  titleContainerStyle?: ViewStyle
}

export const SurveyHeaderContainer: React.FC<Props> = ({
  closeAction,
  title,
  titleContainerStyle = {},
}) => {
  return (
    <Box bg="white" style={RNstyles.container}>
      {/* =-=-= logo wrapper =-=- */}
      <Box bg="primary" style={RNstyles.imgContainer}>
        <Image style={RNstyles.imgStyle} source={GatherLogo} />
      </Box>
      {/*  =-=-= close button =-=-= */}
      <Box style={RNstyles.closeContainer}>
        <ReStyleButtonContainer
          hitSlop={{ top: 20, right: 20, bottom: 20, left: 20 }}
          onPress={closeAction}>
          <Image style={RNstyles.closeButtonStyle} source={CloseIcon} />
        </ReStyleButtonContainer>
      </Box>

      {/* =-=-= title container =-=-=*/}
      <Box alignItems="center" style={titleContainerStyle}>
        <RestyleText
          fontFamily={typography['TiemposHeadline-Semibold']}
          style={RNstyles.titleStyle}>
          {title ? title : translate('discover.howDidYouHearAboutUs')}
        </RestyleText>
      </Box>
    </Box>
  )
}
const RNstyles = StyleSheet.create({
  container: {
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    alignItems: 'center',
    paddingBottom: 30,
  },
  imgContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 40,
    borderColor: palette.white,
    borderWidth: 4,
    top: -(SCREEN_HEIGHT * 0.05),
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
    height: 20,
    width: 20,
    tintColor: palette.black,
  },
  titleStyle: {
    fontSize: 28,
    textAlign: 'center',
  },
})
