/* eslint-disable @typescript-eslint/no-unused-vars */
import styled from 'styled-components/native'
import { typography } from '../../theme/typography'
import { SCREEN_HEIGHT } from '../../constants/layout'
import Text from '../../components/Text'
import Button from '../../components/Button'
import { Color } from '../../theme/color'

const MARGIN_BOTTOM_BASE = SCREEN_HEIGHT * 0.05

export const ItsAMatchContainer = styled.View`
  padding-horizontal: 13%;
  height: ${SCREEN_HEIGHT}px;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: ${Color.PURPLE};
  padding-bottom: ${SCREEN_HEIGHT * 0.1}px;
`
export const ItsAMatchTitle = styled(Text).attrs(() => ({
  size: 53,
  align: 'center',
  color: 'white',
}))`
  font-family: ${typography.nats};
  margin-bottom: ${MARGIN_BOTTOM_BASE}px;
`
export const ItsAMatchText = styled(Text).attrs(() => ({
  size: 18,
  align: 'center',
  color: 'font',
}))`
  font-family: ${typography.alata};
  margin-bottom: ${MARGIN_BOTTOM_BASE}px;
`

export const ItsAMatchOverlappingImageContent = styled.View`
  margin-bottom: ${SCREEN_HEIGHT * 0.08}px;
`

export const ItsAMatchButton = styled(Button).attrs(({ theme }) => ({
  mb: MARGIN_BOTTOM_BASE,
  textProps: {
    size: 18,
    style: {
      marginLeft: 25,
      marginRight: 25,
    },
    color: 'black',
  },
  color: 'white',
}))`
  font-family: ${typography.alata};
`

export const ItsAMatchButtonStart = styled(Text).attrs(() => ({
  size: 16,
  align: 'center',
  color: 'white',
}))`
  margin-top: -5%;
  font-family: ${typography.alata};
`
export const LoaderContainer = styled.View`
  margin-top: -5%;
`
