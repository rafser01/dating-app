import { View } from 'react-native'
import styled from 'styled-components/native'
import { Text } from '../../components'
import { SCREEN_WIDTH } from '../../constants/layout'
import { typography } from '../../theme/typography'

const ABOUT_FONT_SIZE = SCREEN_WIDTH * 0.0675

export const DiscoverProfileUserName = styled(Text)`
  margin-top: 10px;
  font-size: 32px;
  font-family: ${typography.alata};
`

export const DiscoverProfileLikeContainer = styled(View)`
  position: absolute;
  right: 7px;
  bottom: 15px;
`
export const DiscoverProfileLikeCard = styled(View)`
  position: absolute;
  right: 7px;
  bottom: 15px;
`

export const DiscoverProfileAbout = styled(Text).attrs(() => ({
  size: ABOUT_FONT_SIZE,
}))`
  line-height: ${ABOUT_FONT_SIZE}px;
`
