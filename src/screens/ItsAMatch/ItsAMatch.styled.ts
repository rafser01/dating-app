/* eslint-disable @typescript-eslint/no-unused-vars */
import styled from 'styled-components/native'
import { typography } from '../../theme/typography'
import { SCREEN_HEIGHT } from '../../constants/layout'
import Text from '../../components/Text'
import Button from '../../components/Button'

const MARGIN_BOTTOM_BASE = SCREEN_HEIGHT * 0.05

export const ItsAMatchContainer = styled.View`
  padding-horizontal: 15%;
  height: ${SCREEN_HEIGHT}px;
  display: flex;
  justify-content: center;
  align-items: center;
`
export const ItsAMatchTitle = styled(Text).attrs(() => ({
  size: 48,
  align: 'center',
  color: 'primary',
}))`
  font-family: ${typography.aclonica};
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
  },
}))`
  font-family: ${typography.alata};
`

export const ItsAMatchButtonStart = styled(Text).attrs(() => ({
  size: 16,
  align: 'center',
  color: 'font',
}))`
  margin-top: -5%;
  font-family: ${typography.alata};
`
