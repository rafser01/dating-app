import styled from 'styled-components/native'
import { IS_BIG_SCREEN } from '../../constants/breakpoint'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants/layout'

export const ICON_OFFSET = SCREEN_WIDTH * 0.05

export const SignUpEmailContainer = styled.View`
  flex-direction: row;
`
export const SignUpSkipContainer = styled.TouchableOpacity`
  border-radius: 1000px;
  width: ${() => (IS_BIG_SCREEN ? 55 : 45)}px;
  height: ${() => (IS_BIG_SCREEN ? 55 : 45)}px;
  justify-content: center;
  align-items: center;
  position: absolute;
  left: ${ICON_OFFSET}px;
  margin-bottom: ${() => (IS_BIG_SCREEN ? 0 : 15)}px;
`
export const SignUpSkipText = styled.Text`
  font-size: ${() => (IS_BIG_SCREEN ? 16 : 12)}px;
`