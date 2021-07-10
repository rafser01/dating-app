import styled from 'styled-components/native'
import { typography } from '../../theme/typography'
import { SCREEN_HEIGHT } from '../../constants/layout'
import Text from '../../components/Text'
import Button from '../../components/Button'

const MARGIN_BOTTOM_BASE = SCREEN_HEIGHT * 0.05

export const ItsAMatchContainer = styled.View`
  padding-horizontal: 20px;
  height: ${SCREEN_HEIGHT}px;
  display: flex;
  justify-content: center;
  align-items: center;
`
export const ItsAMatchTitle = styled(Text).attrs(() => ({
  size: 64,
  align: 'center',
  color: 'primary',
}))`
  line-height: 80px;
  font-family: ${typography.secondary};
  margin-bottom: ${MARGIN_BOTTOM_BASE}px;
`
export const ItsAMatchText = styled(Text).attrs(() => ({
  size: 24,
  align: 'center',
  color: 'font',
}))`
  line-height: 24px;
  font-family: ${typography.primary};
  margin-bottom: ${MARGIN_BOTTOM_BASE}px;
  font-weight: bold;
`

export const ItsAMatchOverlappingImageContent = styled.View`
  margin-bottom: ${SCREEN_HEIGHT * 0.08}px;
`

export const ItsAMatchButton = styled(Button).attrs(({ theme }) => ({
  color: theme.colors.primary,
  mb: MARGIN_BOTTOM_BASE,
  textProps: {
    size: 22,
    style: { lineHeight: 28 },
  },
}))`
  font-family: ${typography.primary};
  padding-vertical: 28px;
  padding-horizontal: 48px;
`

export const ItsAMatchButtonStart = styled(Text).attrs(() => ({
  size: 18,
  align: 'center',
  color: 'font',
}))`
  line-height: 18px;
  font-family: ${typography.primary};
  font-weight: bold;
`
