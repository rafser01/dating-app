import { Platform } from 'react-native'
import styled from 'styled-components/native'
import { IS_BIG_SCREEN, IS_TINY_SCREEN } from '../../constants/breakpoint'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants/layout'
import { typography } from '../../theme'

// console.log({SCREEN_WIDTH})

export const SignUpPhoneNameContainer = styled.View`
  flex-direction: row;
`
export const SignUpTemplateSubText = styled.Text`
  margin-top: ${Platform.OS === 'ios'
    ? SCREEN_HEIGHT * 0.34
    : SCREEN_HEIGHT * 0.37}px;
  padding-top: ${() => (IS_TINY_SCREEN ? 30 : 0)}px;
  font-size: ${() => (IS_BIG_SCREEN ? 18 : 15)}px;
  padding-horizontal: 20px;
  color: gray;
  position: absolute;
  font-family: ${typography.nats};
  width: ${SCREEN_WIDTH}px;
`
