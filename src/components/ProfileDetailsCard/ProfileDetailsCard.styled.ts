import styled from 'styled-components/native'
import { Image } from 'react-native'
import { SCREEN_WIDTH } from '../../constants/layout'
import Text from '../Text'

const PADDING_CONTAINER = SCREEN_WIDTH * 0.0625
const CONTAINER_WIDTH = SCREEN_WIDTH * 0.9

export const ProfileDetailsCardContainer = styled.View`
  border-radius: 8px;
  background-color: ${({ theme }) => theme.colors.background};
  width: ${CONTAINER_WIDTH}px;
  margin-top: 8px;
  margin-bottom: 8px;
  padding-horizontal: ${PADDING_CONTAINER}px;
  padding-vertical: ${PADDING_CONTAINER}px;
`

export const ProfileDetailsContentContainer = styled.View`
  flex-direction: row;
  width: ${SCREEN_WIDTH}px;
  margin-bottom: 15px;
`
export const ProfileDetailsContent = styled.View`
  flex-direction: row;
  justify-content: center;
  align-items: center;
`
export const ProfileDetailsWorkContent = styled.View`
  flex-direction: row;
  justify-content: center;
  align-items: center;
`
export const ProfileDetailsVerticalDivider = styled.View`
  height: 38px;
  width: 1.2px;
  background-color: ${({ theme }) => theme.colors.divider};
`
export const ProfileDetailsHorizontalDivider = styled.View`
  height: 1.2px;
  width: 100%;
  margin-bottom: 20px;
  background-color: ${({ theme }) => theme.colors.divider};
`

export const ProfileDetailsIcon = styled(Image)`
  width: 25px;
  height: 25px;
`

export const ProfileDetailsText = styled(Text)`
  font-size: 20px;
`

export const ProfileDetailsWorkText = styled(Text)`
  font-size: 15px;
`
