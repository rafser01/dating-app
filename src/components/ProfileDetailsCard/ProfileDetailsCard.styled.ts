import styled from 'styled-components/native'
import { SCREEN_WIDTH } from '../../constants/layout'
import Text from '../Text'
import FastImage from 'react-native-fast-image'

const PADDING_CONTAINER = SCREEN_WIDTH * 0.0625
const CONTAINER_WIDTH = SCREEN_WIDTH * 0.9
const ITEM_WIDTH = SCREEN_WIDTH * 0.8
const INFO_FONT_SIZE = SCREEN_WIDTH * 0.0675 * 0.6

export const ProfileDetailsCardContainer = styled.View`
  border-radius: 8px;
  background-color: ${({ theme }) => theme.colors.background};
  width: ${CONTAINER_WIDTH}px;
  margin-top: 8px;
  margin-bottom: 8px;
  padding-horizontal: ${PADDING_CONTAINER}px;
  padding-vertical: ${PADDING_CONTAINER * 0.7}px;
`

export const ProfileDetailsContentContainer = styled.View`
  flex-direction: row;
  width: ${ITEM_WIDTH}px;
`
export const ProfileDetailsContent = styled.View`
  flex-direction: row;
  justify-content: center;
  align-items: center;
`
export const ProfileDetailsWorkContent = styled.View`
  flex-direction: row;
  justify-content: flex-start;
  align-items: center;
  padding-right: 10%;
  width: ${ITEM_WIDTH}px;
`
export const ProfileDetailsVerticalDivider = styled.View`
  height: 38px;
  width: 1.2px;
  margin-horizontal: 10px;
  background-color: ${({ theme }) => theme.colors.divider};
`
export const ProfileDetailsHorizontalDivider = styled.View`
  height: 1.2px;
  width: 100%;
  margin-vertical: 10px;
  background-color: ${({ theme }) => theme.colors.divider};
`

export const ProfileDetailsIcon = styled(FastImage)`
  width: 20px;
  height: 20px;
`

export const ProfileDetailsText = styled(Text).attrs(() => ({
  size: INFO_FONT_SIZE,
}))``

export const ProfileDetailsWorkText = styled(Text).attrs(() => ({
  size: INFO_FONT_SIZE,
}))``
