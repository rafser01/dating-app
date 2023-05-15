import Text from '../../components/Text'
import styled from 'styled-components/native'
import { scale } from '../../utils/media'
import { typography } from '../../theme'

export const WelcomeContainer = styled.View`
  flex: 1;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`

export const WelcomeInnerContainer = styled.View`
  flex: 1;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`

export const WelcomeText = styled(Text)`
  font-weight: bold;
  color: #000000;
  letter-spacing: -1.57px;
  font-size: 32px;
  margin-bottom: 42px;
  font-family: ${typography.timesBold};
`

export const WelcomeGrapeImage = styled.Image`
  height: 200px;
  width: 200px;
  resize-mode: contain;
`

export const WelcomeButton = styled.TouchableOpacity`
  background: ${({ theme }) => theme.colors.primary};
  height: ${scale(80)}px;
  width: 100%;
  justify-content: center;
  align-items: center;
`

export const WelcomeButtonText = styled(Text)`
  font-style: normal;
  font-weight: bold;
  color: #ffffff;
  font-size: 14px;
`
