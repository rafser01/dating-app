import styled from 'styled-components/native'
import Input from '../../components/Input'
import { IS_BIG_SCREEN } from '../../constants/breakpoint'
import { StyleSheet } from 'react-native'
import { typography } from '../../theme'

export const SignUpPhoneNumberContainer = styled.View`
  flex-direction: row;
  margin-top: 35px;
`

export const SignUpPhoneNumberCountryCode = styled(Input).attrs({
  value: '🇺🇸  +1',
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
    width: '65%',
    fontSize: 30,
    paddingBottom: 10,
    letterSpacing: 2,
    fontFamily: typography['poppins-semibold'],
    height: 40,
    marginTop: 17,
  },
  countryCode: {
    width: 90,
    fontFamily: typography['poppins-medium'],
    height: 40,
    marginTop: 17,
    paddingBottom: 10,
    fontSize: 30,
  },
})
