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

export const DiscoverEmptyStateText = styled(Text).attrs(() => ({
  size: 16,
  align: 'center',
}))`
  line-height: 24px;
  font-family: ${typography.alata};
  margin-bottom: ${MARGIN_BOTTOM}px;
`
