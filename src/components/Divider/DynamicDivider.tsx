import React from 'react'
import { Box } from '../Box'
import { SCREEN_WIDTH } from '../../constants'

type TDivider = {
  expandRight?: boolean
}

const DynamicDivider: React.FC<TDivider> = ({ expandRight }) => {
  return (
    <Box
      height={0.6}
      backgroundColor="divider"
      width={expandRight ? SCREEN_WIDTH : undefined}
      //   paddingHorizontal={'twenty'}
    />
  )
}

export default DynamicDivider
