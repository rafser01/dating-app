import { View } from 'react-native'
import FastImage from 'react-native-fast-image'
import { Title, Text } from 'react-native-paper'
import { SafeAreaView } from 'react-native-safe-area-context'
import styled from 'styled-components/native'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants/layout'
import { Color } from '../../theme/color'
import { typography } from '../../theme/typography'

export const LandingContainer = styled(View)`
  flex: 1;
`

export const LandingSafeArea = styled(SafeAreaView)`
  flex: 1;
  background-color: ${Color.PURPLE};
`

export const LandingLogoContainer = styled(View)`
  flex-direction: column;
  bottom: ${SCREEN_HEIGHT * 0.481}px;
  position: absolute;
  align-self: center;
  justify-content: center;
`

export const LandingTitle = styled(Title)`
  font-family: ${typography.nats};
  line-height: 100px;
  font-size: 65px;
  text-align: center;
  align-self: center;
  color: white;
  margin-top: 20px;
`

export const LandingSubTitle = styled(Text)`
  text-align: center;
  font-size: 15.5px;
  margin-top: 7.5px;
`

export const LandingActions = styled(View)`
  margin-top: auto;
  padding-horizontal: ${SCREEN_WIDTH * 0.125}px;
  margin-bottom: ${SCREEN_HEIGHT * 0.125}px;
`

// prettier-ignore
export const LandingPolicy = styled(Text)<{ underline?: boolean }>`
  color: white;
  font-size: 12px;
  text-align: center;
  textDecorationLine: ${({ underline }) => (underline ? 'underline' : 'none')};
`

export const LandingImage = styled(FastImage)`
  width: 90px;
  height: 90px;
  resize-mode: contain;
  align-self: center;
`
