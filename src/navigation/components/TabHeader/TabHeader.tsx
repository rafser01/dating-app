import React, { useMemo } from 'react'
import { StyleSheet } from 'react-native'
import { IconButton } from 'react-native-paper'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../../constants/layout'
import { TabHeaderProps } from './TabHeader.props'
import { Box } from '../../../components/Box'
import { palette, typography } from '../../../theme'
import { RestyleText } from '../../../components/ReStyleText'
import { IS_BIG_SCREEN } from '../../../constants/breakpoint'

/* Font Size - iPhone 15
 * title: 27
 */
const FONT_SIZE = SCREEN_WIDTH * 0.0675 * (IS_BIG_SCREEN ? 0.835 : 1.075)

const TabHeader = ({ title, iconProps, renderIcon }: TabHeaderProps) => {
  const { top } = useSafeAreaInsets()

  const shouldRenderIcon = useMemo(
    () => !!iconProps || !!renderIcon,
    [iconProps, renderIcon]
  )

  return (
    <Box style={styles.tabHeaderContainer}>
      {shouldRenderIcon && (
        <Box top={top} style={styles.tabHeaderIconContainer}>
          {iconProps && <IconButton {...iconProps} />}
          {renderIcon ? renderIcon : null}
        </Box>
      )}

      <RestyleText style={styles.title}>{title}</RestyleText>
    </Box>
  )
}

export default TabHeader

export const styles = StyleSheet.create({
  title: {
    fontSize: FONT_SIZE,
    fontFamily: typography['poppins-semibold'],
    marginLeft: 20,
  },
  tabHeaderIconContainer: {
    alignSelf: 'flex-end',
    position: 'absolute',
    right: 10,
  },
  tabHeaderContainer: {
    backgroundColor: palette.white,
    paddingBottom: '5%',
    paddingTop: SCREEN_HEIGHT * 0.125,
  },
})
