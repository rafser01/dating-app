import React from 'react'
import { Box } from './Box'
import { RestyleText } from './ReStyleText'
import Divider from './Divider/Divider'
import { spacing } from '../theme/spacing'

type Props = {
  title: string
  hasDivider?: boolean
  marginLeft?: keyof typeof spacing
}

export const SectionTitle: React.FC<Props> = ({
  title,
  hasDivider,
  marginLeft = 'none',
}) => {
  return (
    <Box>
      <RestyleText
        marginLeft={marginLeft}
        fontFamily="Alata-Regular"
        variant="title">
        {title}
      </RestyleText>
      {hasDivider && (
        <Box marginTop="small">
          <Divider />
        </Box>
      )}
    </Box>
  )
}
