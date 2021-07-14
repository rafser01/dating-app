import styled from 'styled-components/native'
import { Platform } from 'react-native'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants/layout'
import { Text, IconButton } from 'react-native-paper'
import { SafeAreaView } from 'react-native-safe-area-context'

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
`

export const SignUpTemplateTitle = styled(Text)`
  margin-top: ${SCREEN_HEIGHT * 0.05}px;
  margin-bottom: 20px;
  font-size: 25px;
`

export const SignUpTemplateIcon = styled.TouchableOpacity`
  background-color: ${({ theme, disabled }) =>
    disabled ? theme.colors.disabled : theme.colors.accent};
  border-radius: 50px;
  width: 45px;
  height: 45px;
  justify-content: center;
  align-items: center;
  position: absolute;
  right: ${ICON_OFFSET}px;
  margin-bottom: 15px;
`
