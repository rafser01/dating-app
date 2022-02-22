import { Image, TouchableOpacity, View } from 'react-native'
import styled from 'styled-components'
import { Text } from '../../components'
import { IS_BIG_SCREEN } from '../../constants/breakpoint'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants/layout'

const BOTTOM = SCREEN_HEIGHT * (IS_BIG_SCREEN ? 0.05 : 0.03)

export const DeleteAccountLandingTitle = styled(Text)`
  font-size: ${IS_BIG_SCREEN ? 38 : 32}px;
`
export const DeleteAccountLandingSubtitle = styled(Text)`
  margin-top: 100px;
  font-size: ${IS_BIG_SCREEN ? 32 : 24}px;
`

export const DeleteAccountLandingTitleContainer = styled(View)`
  margin-top: 50px;
  padding: 10%;
`
export const DeleteAccountLandingContainer = styled(View)`
  height: ${SCREEN_HEIGHT}px;
`

export const DeleteAccountLandingContentContainer = styled(View)`
  position: absolute;
  justify-content: center;
  align-items: center;
  bottom: ${BOTTOM}px;
`

export const DeleteAccountLandingButton = styled(TouchableOpacity)`
  background: ${({ theme }) => theme.colors.primary};
  width: ${SCREEN_WIDTH}px;
  height: 60px;
  padding-top: 10px;
  justify-content: center;
  align-items: center;
`

export const DeleteAccountLandingButtonPadding = styled(View)`
  background: ${({ theme }) => theme.colors.primary};
  width: ${SCREEN_WIDTH}px;
  height: 20px;
  justify-content: center;
  align-items: center;
`

export const DeleteAccountLandingButtonTitle = styled(Text)`
  color: ${({ theme }) => theme.colors.white};
  font-size: 22px;
`
export const DeleteAccountLandingImage = styled(Image)`
  width: ${SCREEN_WIDTH}px;
  height: ${IS_BIG_SCREEN ? 170 : 150}px;
`
