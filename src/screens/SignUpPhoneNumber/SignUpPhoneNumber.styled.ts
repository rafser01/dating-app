import styled from 'styled-components/native'
import Input from '../../components/Input'
import { IS_BIG_SCREEN } from '../../constants/breakpoint'
import { StyleSheet } from 'react-native'

export const SignUpPhoneNumberContainer = styled.View`
  flex-direction: row;
  margin-top: 35px;
`

export const SignUpPhoneNumberCountryCode = styled(Input).attrs({
  value: '+1',
})`
  margin-right: 6%;
  padding-bottom: 0;
  ${() =>
    IS_BIG_SCREEN
      ? `
      margin-right: 8%;
      font-size: 38px;
    `
      : `
    margin-right: 6%;
    font-size: 34px;
  `}
`

export const styles = StyleSheet.create({
  inputStyle: {
    width: '80%',
    fontSize: IS_BIG_SCREEN ? 38 : 34,
    paddingBottom: 0,
    letterSpacing: 2,
  },
})
