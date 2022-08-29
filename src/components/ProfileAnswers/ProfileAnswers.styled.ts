import styled from 'styled-components/native'
import { View, StyleSheet, Platform } from 'react-native'
import Text from '../../components/Text'
import { theme } from '../../theme'
import { IconButton } from 'react-native-paper'
import { scale } from '../../utils/media'
import FastImage from 'react-native-fast-image'

export const ProfileAnswersRow = styled.View<{ valid: boolean }>`
  position: relative;
  margin: 7px 0px 7px 0px;
  padding: 10px;
  background-color: white;
  border-style: ${({ valid }) => (valid ? 'solid' : 'solid')};
  border-radius: 10px;
  border-width: ${({ valid }) => (valid ? '0.75px' : '2px')};
  border-color: ${({ theme }) => theme.colors.divider};
  min-height: 90px;
`

export const ProfileAnswersRowText = styled(Text)<{
  valid?: boolean
  isItalic?: boolean
}>`
  font-style: ${({ isItalic }) => (isItalic ? 'italic' : 'normal')};
  color: ${({ valid }) => (valid ? '#6b6b6b' : theme.colors.disabled)};
`

export const ProfileAnswersRowTextPrompt = styled(Text)<{
  valid?: boolean
  isItalic?: boolean
}>`
  font-style: ${({ isItalic }) => (isItalic ? 'italic' : 'normal')};
  color: ${({ valid }) => (valid ? '#000' : theme.colors.disabled)};
  font-size: ${({ valid }) => (valid ? '16px' : '14px')};
  padding-top: ${({ valid }) => (valid ? '10px' : '0px')};
`
export const EditButton = styled(FastImage)`
  width: 15px;
  height: 15px;
  resize-mode: contain;
`

export const ProfileAnswersRowButtonRound = styled.TouchableOpacity<{
  valid: boolean
}>`
  position: absolute;
  top: 10px;
  right: 5px;
  color: ${({ theme }) => theme.colors.primary};
`

export const ProfileAnswersModalHeader = styled.View`
  position: relative;
  padding: 10px 10px 5px 10px;
  background-color: white;
`
export const ProfilePromptModalHeader = styled.View`
  margin-top: ${scale(60)}px;
  background-color: white;
`

export const ProfileAnswersModalHeaderButton = styled.TouchableOpacity`
  position: absolute;
`

export const ProfileAnswersModalButtonEdit = styled.TouchableOpacity`
  position: absolute;
  padding: 10px 10px 10px 20px;
  top: 10px;
  right: 10px;
  border-color: ${({ theme }) => theme.colors.divider};
  justify-content: center;
  align-items: center;
  border-left-width: 1px;
`

export const ProfileAnswersModalButtonEditIcon = styled(FastImage)`
  width: 25px;
  height: 25px;
`
export const ProfileAnswersModalHeaderRow = styled.TouchableOpacity`
  position: relative;
  margin: 5px;
  padding: 10px 20px 20px 20px;
  border-bottom-width: 1px;
  border-color: ${({ theme }) => theme.colors.divider};
`

export const ProfileAnswersModalBody = styled.View`
  position: relative;
  padding: 10px;
  margin-top: 30px;
`

export const ProfileAnswersModalBodyGroupInput = styled.View`
  position: relative;
`

export const ProfileAnswersModalBodyTextInput = styled.TextInput`
  padding: 25px;
  text-align-vertical: top;
  border-width: 1px;
  border-radius: 10px;
  border-color: ${({ theme }) => theme.colors.divider};
  margin-bottom: 12px;
  text-align-vertical: center;
  padding-right: ${Platform.OS == 'android' ? 70 : 60}px;
  color: #000000;
`

export const ProfileAnswersModalBodyTextArea = styled.TextInput`
  padding: 15px;
  text-align-vertical: top;
  border-width: 1px;
  border-radius: 10px;
  border-color: ${({ theme }) => theme.colors.divider};
  margin-bottom: 12px;
`

export const ProfileAnswersButtonContainer = styled(View)`
  width: 25px;
  height: 25px;
  justify-content: center;
  align-items: center;
`
export const ProfileAnswersButton = styled(IconButton)`
  background: ${({ theme }) => theme.colors.primary};
`

export const ProfileAnswersQuote = styled(Text)`
  margin-left: 5px;
`

export const styles = StyleSheet.create({
  safeView: { flex: 1 },
  innerContainer: { marginTop: 40 },
  headerButton: { position: 'absolute', top: 15, left: 20 },
  doneButtonStyle: { position: 'absolute', top: 15, right: 20 },
  promptTextStyle: {
    textAlign: 'center',
    alignSelf: 'center',
    color: theme.colors.grey3,
    marginTop: 10,
  },
  bodyTextArea: { minHeight: 150 },
  answerLengthStyle: { position: 'absolute', bottom: 30, right: 25 },
  red: { color: theme.colors.error },
})
