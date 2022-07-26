import { theme } from '../../theme'
import styled from 'styled-components/native'
import { IS_BIG_SCREEN } from '../../constants/breakpoint'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants/layout'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Text } from 'react-native-paper'
import { Color } from '../../theme/color'

export const SignUpWaitListContainer = styled.View`
  flex-direction: column;
  justify-content: center;
  align-items: center;
  flex: 0.8;
`
export const SignUpTemplateContent = styled.View`
  padding-horizontal: auto;
  justify-content: flex-end;
  align-items: center;
  flex: 0.2;
`
export const SignUpWaitListImage = styled.Image`
  width: ${SCREEN_WIDTH * 0.7}px;
  height: ${SCREEN_HEIGHT * 0.2}px;
  resize-mode: cover;
`
export const SignUpWaitListTitle = styled.Text`
  margin-top: 20px;
  margin-bottom: 20px;
  font-weight: 600;
  font-size: ${() => (IS_BIG_SCREEN ? 24 : 18)}px;
`
export const SignUpWaitListNumber = styled.Text`
  font-size: ${() => (IS_BIG_SCREEN ? 54 : 44)}px;
  color: ${Color.PURPLE};
  font-weight: 700;
`
export const SignUpWaitListButton = styled.TouchableOpacity`
  border-radius: 25px;
  width: ${SCREEN_WIDTH * 0.8}px;
  height: 50px;
  justify-content: center;
  align-items: center;
  margin-bottom: 10px;
  background-color: ${Color.PURPLE};
  margin-top: 10px;
`
export const SignUpWaitListButton2 = styled.TouchableOpacity`
  border-radius: 25px;
  width: ${SCREEN_WIDTH * 0.8}px;
  height: 50px;
  justify-content: center;
  align-items: center;
  margin-bottom: 10px;
`
export const SignUpNotificationText = styled.Text`
  font-size: ${() => (IS_BIG_SCREEN ? 16 : 12)}px;
`
export const SignUpWaitListNotification = styled.Text`
  font-size: ${() => (IS_BIG_SCREEN ? 16 : 12)}px;
  color: ${theme.colors.grey3};
  text-decoration: underline;
`

export const SignUpTemplateContainer = styled(SafeAreaView)`
  flex: 1;
`
export const SignUpTemplateTitle = styled(Text)`
  font-size: ${() => (IS_BIG_SCREEN ? 34 : 28)}px;
`
