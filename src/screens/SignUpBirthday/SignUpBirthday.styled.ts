import { SCREEN_WIDTH, SCREEN_HEIGHT } from './../../constants/layout'
import styled from 'styled-components'
import Button from '../../components/Button'
import { theme } from '../../theme'
import { View } from 'react-native'
import { Text } from '../../components'

export const SignUpBirthdayButton = styled(Button)`
  display: flex;
  margin-top: 25px;
  justify-content: center;
  align-items: center;
  width: 95%;
`

export const SignUpBirthdayAgeContainer = styled(View)`
  width: ${SCREEN_WIDTH * 0.8}px;
  height: 2px;
  background-color: ${theme.colors.altoWhite};
  margin-vertical: ${SCREEN_HEIGHT * 0.04}px;
`

export const SignUpBirthdayAgeText = styled(Text)`
  font-weight: bold;
  font-size: 32px;
  align-self: center;
`

export const SignUpBirthdayCantChangeText = styled(Text)`
  font-weight: normal;
  font-size: 18px;
  align-self: center;
  color: ${theme.colors.grey4};
  margin--top: 10px;
`
