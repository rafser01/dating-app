import { SCREEN_WIDTH, SCREEN_HEIGHT } from './../../constants/layout'
import styled from 'styled-components'
import Button from '../../components/Button'
import { palette, theme, typography } from '../../theme'
import { StyleSheet, View } from 'react-native'
import { Text } from '../../components'
import { Color } from '../../theme/color'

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
  font-size: 16px;
  align-self: center;
  color: ${theme.colors.grey8};
  margin-top: 10px;
  font-family: 'Poppins-Medium';
`

export const SignUpConfirmationBackground = styled(View)`
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background-color: rgba(0, 0, 0, 0.2);
`

export const SignUpConfirmationInnerBackground = styled(View)`
  display: flex;
  flex-direction: column;
  background: white;
  width: 80%;
  padding-top: 48px;
  border-radius: 8px;
`

export const SignUpConfirmationTitle = styled(Text)`
  font-weight: normal;
  font-size: 28px;
  align-self: center;
  font-family: ${typography.timesBold};
  margin-bottom: 16px;
  padding-left: 16px;
  padding-right: 16px;
`

export const SignUpConfirmationContent = styled(Text)`
  width: 100%;
  text-align: left;
  font-weight: normal;
  font-size: 16px;
  align-self: center;
  padding-left: 16px;
  padding-right: 16px;
`

export const SignUpConfirmationButtons = styled(View)`
  flex-direction: row;
  margin-top: 32px;
  border-top-width: 1;
  border-top-color: lightgray;
`

export const SignUpConfirmationButtonContainer = styled(View)`
  flex: 1;
  flex-direction: row;
  justify-content: center;
  padding-top: 16px;
  padding-bottom: 16px;
`

export const SignUpConfirmationHorizontalDivider = styled(View)`
  flex: 1;
  height: 100%;
  width: 1px;
  max-width: 1px;
  background: lightgray;
`

export const styles = StyleSheet.create({
  confirmTextStyle: {
    color: Color.PURPLE,
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
  },
  passiveTextStyle: {
    color: Color.BLACK,
    fontSize: 18,
    textAlign: 'center',
  },
  modalContainer: { backgroundColor: palette.grey6, opacity: 0.97 },
  confirmDialog: { paddingHorizontal: 25 },
})
