import styled from 'styled-components/native'
import { Platform } from 'react-native'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants/layout'
import { Text, IconButton } from 'react-native-paper'
import { SafeAreaView } from 'react-native-safe-area-context'
import { IS_BIG_SCREEN } from '../../constants/breakpoint'
import { typography } from "../../theme/typography";


export const ICON_OFFSET = SCREEN_WIDTH * 0.05

export const SignUpTemplateContainer = styled(SafeAreaView)`
  flex: 1;

  ${() =>
    Platform.OS !== 'ios' &&
    `
      padding-bottom: 18px;
    `}
`

export const SignUpTemplateCloseIcon = styled(IconButton).attrs({
  icon: 'close',
  color: 'black',
  size: 20,
})`
  align-self: flex-end;
`

export const SignUpTemplateKeyboard = styled.KeyboardAvoidingView`
  flex: 1;
`

export const SignUpTemplateContent = styled.View`
  flex: 1;
  padding-horizontal: 20px;
  margin-left: ${() => (IS_BIG_SCREEN ? 5 : 0)}%;
`

export const SignUpTemplateTitle = styled(Text)`
  margin-top: ${SCREEN_HEIGHT * 0.1}px;
  margin-bottom: ${() => (IS_BIG_SCREEN ? 8 : 4)}%;
  font-size: ${() => (IS_BIG_SCREEN ? 34 : 28)}px;
`

export const SignUpTemplateSubText = styled(Text)`
  margin-top: ${SCREEN_HEIGHT * 0.02}px;
  font-size: ${() => (IS_BIG_SCREEN ? 15 : 13)}px;
  color: gray;
  font-family: ${typography.nats};
  line-height: 22px;
  width: ${SCREEN_WIDTH * 0.65}px;
`

export const SignUpTemplateIcon = styled.TouchableOpacity`
  background-color: ${({ theme, disabled }) =>
    disabled ? theme.colors.disabled : theme.colors.accent};
  border-radius: 1000px;
  width: ${() => (IS_BIG_SCREEN ? 55 : 45)}px;
  height: ${() => (IS_BIG_SCREEN ? 55 : 45)}px;
  justify-content: center;
  align-items: center;
  position: absolute;
  right: ${ICON_OFFSET}px;
  margin-bottom: ${() => (IS_BIG_SCREEN ? 0 : 15)}px;
`
