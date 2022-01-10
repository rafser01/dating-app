import styled from 'styled-components/native'
import { IS_BIG_SCREEN } from '../../constants/breakpoint'
import { SCREEN_WIDTH } from '../../constants/layout'

export const ICON_OFFSET = SCREEN_WIDTH * 0.05

export const SignUpNotificationContainer = styled.View`
  flex-direction: column;
`
export const SignUpNotificationButton = styled.TouchableOpacity`
  border-radius: 25px;
  width: ${() => (IS_BIG_SCREEN ? 200 : 150)}px;
  height: ${() => (IS_BIG_SCREEN ? 50 : 40)}px;
  justify-content: center;
  align-items: center;
  margin-bottom: 10px;
`
export const SignUpNotificationText = styled.Text`
  font-size: ${() => (IS_BIG_SCREEN ? 16 : 12)}px;
`
