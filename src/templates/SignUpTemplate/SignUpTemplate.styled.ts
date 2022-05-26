import styled from 'styled-components/native'
import { Platform } from 'react-native'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants/layout'
import { Text, IconButton } from 'react-native-paper'
import { SafeAreaView } from 'react-native-safe-area-context'
import { IS_BIG_SCREEN } from '../../constants/breakpoint'
import { typography } from '../../theme'
import { scale } from '../../utils/media'
export const ICON_OFFSET = SCREEN_WIDTH * 0.05

export const SignUpTemplateContainer = styled(SafeAreaView)`
  flex: 1;

  ${() =>
    Platform.OS !== 'ios' &&
    `
      padding-bottom: 10px;
    `}
`

export const SignUpTemplateDuIcon = styled(IconButton).attrs({
  icon: '',
  color: 'black',
  size: 20,
})`
  align-self: flex-end;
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

export const SignUpTemplateView = styled.View`
  position: absolute;
  margin-top: ${SCREEN_HEIGHT * 0.09}px;
  padding-left: 20px;
`

export const SignUpTemplateImage = styled.Image`
  width: 40px;
  height: 40px;
`

export const SignUpTemplateTitle = styled(Text)`
  margin-top: ${SCREEN_HEIGHT * 0.1}px;
  margin-bottom: ${() => (IS_BIG_SCREEN ? 8 : 4)}%;
  font-size: ${() => (IS_BIG_SCREEN ? 38 : 32)}px;
`

export const SignUpTemplateSubText = styled(Text)`
  margin-top: ${SCREEN_HEIGHT * 0.02}px;
  font-size: ${() => (IS_BIG_SCREEN ? 15 : 13)}px;
  color: gray;
  font-family: ${typography.nats};
  width: ${SCREEN_WIDTH * 0.8}px;
  line-height: 22px;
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
  margin-bottom: ${({ isLoaction }) =>
    isLoaction === 'Location' ? scale(80) : 10}px;
`
