import styled from 'styled-components/native'
import { Text } from '../../components'
import { scale } from '../../utils/media'

export const DeleteAccountLandingContainer = styled.View`
  flex: 1;
  justify-content: space-between;
`

export const DeleteAccountLandingTitle = styled(Text)`
  margin-top: ${scale(220)}px;
  font-size: ${scale(34)}px;
  padding-horizontal: ${scale(40)}px;
`
export const DeleteAccountLandingSubtitle = styled(Text)`
  font-size: ${scale(22)}px;
  margin-top: ${scale(50)}px;
`

export const ButtonContainer = styled.View``

export const DeleteAccountLandingImage = styled.Image`
  height: ${scale(180)}px;
  width: 100%;
  resize-mode: contain;
`

export const DeleteAccountLandingButton = styled.TouchableOpacity`
  background: ${({ theme }) => theme.colors.primary};
  height: ${scale(80)}px;
  width: 100%;
  justify-content: center;
  align-items: center;
`

export const DeleteAccountLandingButtonTitle = styled(Text)`
  color: ${({ theme }) => theme.colors.white};
  font-size: ${scale(22)}px;
  padding-bottom: ${scale(15)}px;
`
