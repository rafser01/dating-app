import React, { useMemo } from 'react'
import { Text } from 'react-native'
import { IconButton } from 'react-native-paper'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { Divider, Margin } from '../../../components'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../../constants/layout'
import { TabHeaderProps } from './TabHeader.props'
import {
  styles,
  TabHeaderContainer,
  TabHeaderIconContainer,
} from './TabHeader.styled'

const TabHeader = ({
  title,
  iconProps,
  renderIcon,
  divider,
}: TabHeaderProps) => {
  const { top } = useSafeAreaInsets()

  const shouldRenderIcon = useMemo(
    () => !!iconProps || !!renderIcon,
    [iconProps, renderIcon]
  )

  return (
    <TabHeaderContainer>
      {shouldRenderIcon && (
        <TabHeaderIconContainer top={top}>
          {iconProps && <IconButton {...iconProps} />}
          {renderIcon ? renderIcon : null}
        </TabHeaderIconContainer>
      )}
      <Margin mt={SCREEN_HEIGHT * 0.055} />

      <Text style={styles.title}>{title}</Text>

      {divider && <Divider mt={7.5} style={{ width: SCREEN_WIDTH }} />}
    </TabHeaderContainer>
  )
}

export default TabHeader
