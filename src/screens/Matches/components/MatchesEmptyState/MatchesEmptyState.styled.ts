import styled from 'styled-components/native'
import { SCREEN_WIDTH, SCREEN_HEIGHT } from '../../../../constants/layout'
import { typography } from '../../../../theme/typography'

import Text from '../../../../components/Text'

export const MatchesEmptyStateContainer = styled.View`
  display: flex;
  align-items: center;
  justify-content: center;
  padding-vertical: 20px;
  padding-horizontal: ${SCREEN_WIDTH * 0.05}px;
  height: ${SCREEN_HEIGHT * 0.7}px;
`
export const MatchesEmptyStateText = styled(Text).attrs(() => ({
  size: 16,
  align: 'center',
}))`
  line-height: 24px;
  font-family: ${typography.alata};
  margin-bottom: ${SCREEN_WIDTH * 0.06125}px;
`

export const MatchesEmptyStateIcon = styled.Image`
  width: 120px
  height: 100px
  margin: 15px
`
