import styled from 'styled-components/native'
import { SCREEN_WIDTH } from '../../../../constants/layout'
import { typography } from '../../../../theme/typography'

import Text from '../../../../components/Text'

const MARGIN_BOTTOM = SCREEN_WIDTH * 0.06125

export const DiscoverEmptyStateConatainer = styled.View`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding-vertical: 20px;
  padding-horizontal: ${SCREEN_WIDTH * 0.05}px;
`
export const DiscoverEmptyStateIcon = styled.Image`
  width: 120px;
  resize-mode: contain;
  margin-bottom: ${SCREEN_WIDTH * 0.1}px;
`
export const DiscoverEmptyStateTexts = styled.View`
  margin-bottom: ${MARGIN_BOTTOM}px;
`
export const DiscoverEmptyStateText = styled(Text).attrs(() => ({
  size: 16,
  align: 'center',
}))`
  line-height: 24px;
  font-family: ${typography.primary};
  margin-bottom: ${MARGIN_BOTTOM}px;
`
export const DiscoverEmptyStateButton = styled.Pressable.attrs(({ theme }) => ({
  color: theme.colors.primary,
}))`
  font-family: ${typography.primary};
  padding-vertical: 16px;
  padding-horizontal: 56px;
  background-color: ${({ theme }) => theme.colors.primary};
  border-radius: 50px;
  display: flex;
  justify-content: center;
  align-items: center;
`
export const DiscoverEmptyStateButtonText = styled(Text).attrs(() => ({
  size: 22,
}))`
  color: white;
  line-height: 28px;
`
