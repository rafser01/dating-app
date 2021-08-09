import styled from 'styled-components/native'
import Input from '../../components/Input'

export const SignUpPhoneNumberContainer = styled.View`
  flex-direction: row;
  margin-top: 35px;
`

export const SignUpPhoneNumberCountryCode = styled(Input).attrs({
  value: '+1',
})`
  margin-right: 25px;
  font-size: 34px;
  padding-bottom: 0;
`
