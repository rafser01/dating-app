import styled from 'styled-components/native'
import Button from '../../components/Button'
import Text from '../../components/Text'

export const SignUpLocationContainer = styled.View`
  padding-right: 20px;
`
export const SignUpLocationError = styled(Text)`
  font-style: normal;
  font-weight: normal;
  width: 75%;
  font-size: 20px;
  letter-spacing: -0.3px;
  color: #414141;
`

export const SignUpLocationMapContainer = styled.View`
  margin-top: 15px;
  display: flex;
  justify-content: center;
  align-items: center;
`

export const SignUpLocationMapButton = styled(Button)`
  width: 95%;
`
