import React, { forwardRef } from 'react'
import LinearGradient from 'react-native-linear-gradient'
import { styles } from '../Discover'
import { theme } from '../../../theme'

type Props = {
  isLikesDecisionVisible: boolean
  setLikesDecisionVisible: (v: boolean) => void
}
// eslint-disable-next-line
export const DynamicView: React.FC<Props> = forwardRef(({ children }, ref) => {
  const { white, gradientGray1, gradientGray2, gradientGray3 } = theme.colors
  return (
    <LinearGradient
      style={styles.container}
      colors={[white, gradientGray1, gradientGray2, gradientGray3]}
      locations={[0.2, 0.4, 0.5, 1]}>
      {children}
    </LinearGradient>
  )
})
