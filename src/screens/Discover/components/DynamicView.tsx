import React, { forwardRef } from 'react'
import LinearGradient from 'react-native-linear-gradient'
import { styles } from '../Discover'
import { palette } from '../../../theme'

type Props = {
  isLikesDecisionVisible: boolean
  setLikesDecisionVisible: (v: boolean) => void
}
// eslint-disable-next-line
export const DynamicView: React.FC<Props> = forwardRef(({ children }, ref) => {

  /* Task:Change the gradient from white to HEX #f1f1f1, gradient reach midway down the first photo*/

  return (
    <LinearGradient
      style={styles.container}
      colors={[ palette.white,palette.gradientBg]}
      locations={[0.25, 0.75]}>
      {children}
    </LinearGradient>
  )
})
