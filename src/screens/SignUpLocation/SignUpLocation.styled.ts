import styled from 'styled-components/native'
import Button from '../../components/Button'
import Text from '../../components/Text'

export const SignUpLocationContainer = styled.View`
  padding-right: 20px;
`
export const SignUpLocationError = styled(Text)`
  font-style: normal;
  font-weight: normal;
  width: 85%;
  font-size: 18px;
  letter-spacing: -0.3px;
  color: #6F6F6F;
`
export const SignUpLocationText = styled(Text)`
  font-style: normal;
  font-weight: normal;
  font-size: 18px;
  letter-spacing: -0.3px;
  color: #6F6F6F;
  text-align: center;
`

export const SignUpLocationMapContainer = styled.View`
  margin-top: 25%;
  display: flex;
  justify-content: center;
  align-items: center;
`

export const SignUpLocationMapButton = styled(Button)`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 95%;
`
