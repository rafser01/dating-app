import { View } from 'react-native'
import styled from 'styled-components'
import { Text } from '../../components'
import Button from '../../components/Button'
import { SCREEN_HEIGHT } from '../../constants/layout'
import { typography } from '../../theme'

export const OutOfLikesContainer = styled(View)`
  display: flex;
  height: ${SCREEN_HEIGHT}px;
  align-items: center;
  margin-top: ${SCREEN_HEIGHT * 0.25}px;
  flex-direction: column;
`

export const OutOfLikesTitle = styled(Text)`
  font-size: 32px;
  font-family: ${typography.alata};
  color: ${({ theme }) => theme.colors.primary};
`

export const OutOfLikesDescriptionContainer = styled(View)`
  margin-top: 14%;
  margin-bottom: 8%;
  display: flex;
  justify-content: center;
  text-align: center;
  align-items: center;
  padding-left: 5%;
  padding-right: 5%;
`

export const OutOfLikesDescription = styled(Text)`
  margin-top: -8px;
  font-size: 25px;
  font-family: ${typography.nats};
  color: ${({ theme }) => theme.colors.paragraphSecondary};
  line-height: 35px;
  text-align: center;
`
export const OutOfLikesText = styled(Text)`
  font-size: 20px;
  justify-content: center;
  align-items: center;
  color: #676767;
  font-family: ${typography.alata};
  font-style: normal;
  line-height: 30px;
  font-weight: 500;
  letter-spacing: 0.5;
`
export const OutOfLikesButtonContainer = styled(View)``

export const OutOfLikesButton = styled(Button)`
  width: 80%;
  font-size: 35px;
`
