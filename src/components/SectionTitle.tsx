import React from 'react'
import { Box } from './Box'
import { RestyleText } from './ReStyleText'
import Divider from './Divider/Divider'
import { spacing } from '../theme/spacing'
import { typography } from '../theme'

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
    <>
      <RestyleText
        marginLeft={marginLeft}
        fontFamily={typography['poppins-medium']}
        marginTop={'twenty'}
        color='grey8'
        fontSize={16}
        >
        {title}
      </RestyleText>
      {hasDivider && (
        <Box marginTop="small">
          <Box height={0.6} backgroundColor='white5' />
        </Box>
      )}
    </>
  )
}
