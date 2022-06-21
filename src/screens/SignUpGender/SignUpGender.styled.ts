import Text from '../../components/Text'
import styled from 'styled-components/native'
import { Color } from '../../theme/color'

export const UserGenderStepText = styled(Text)`
  font-style: normal;
  font-weight: normal;
  color: #939393;
  margin-vertical: 20px;
  letter-spacing: -0.3px;
  font-size: 20px;
`

export const UserGenderStepContainerButtons = styled.View`
  margin-vertical: 20px;
  flex-direction: row;
`
export const UserGenderStepButton = styled.TouchableOpacity<{
  touched: boolean
}>`
  background: ${({ touched }) => (touched ? Color.PURPLE : '#e7e7e7')};
  border-radius: 40px;
  padding-vertical: 8px;
  padding-horizontal: 20px;
  margin-right: 10px;
`
export const UserGenderStepButtonText = styled(Text)<{ touched: boolean }>`
  color: ${({ touched }) => (touched ? '#ffffff' : '#000000')};
  font-weight: bold;
  align-self: center;
  font-size: 20px;
`
