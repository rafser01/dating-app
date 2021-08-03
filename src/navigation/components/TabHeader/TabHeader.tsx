import React, { useMemo, ReactNode, useState } from 'react'
import { Animated } from 'react-native'
import { IconButton } from 'react-native-paper'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { Divider, Margin } from '../../../components'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../../constants/layout'
import {
  TabHeaderContainer,
  TabHeaderIconContainer,
  TabHeaderTitle,
} from './TabHeader.styled'

export interface TabHeaderProps {
  title: string
  renderIcon?: ReactNode
  iconProps?: {
    icon: string
    color?: string
    onPress?: () => void
  }
  height?: any
  width?: any
  fontSize?: any
  onLayout?: any
  discoverTab?: boolean
}

const TabHeader = ({
  title,
  iconProps,
  renderIcon,
  height,
  fontSize,
  onLayout,
  width,
  discoverTab,
}: TabHeaderProps) => {
  const { top } = useSafeAreaInsets()

  const shouldRenderIcon = useMemo(
    () => !!iconProps || !!renderIcon,
    [iconProps, renderIcon]
  )

  return (
    <TabHeaderContainer
      style={
        discoverTab
          ? {
              paddingTop: top,
              paddingHorizontal: SCREEN_WIDTH * 0.05,
              height,
            }
          : { paddingTop: top }
      }
      as={Animated.View}>
      {shouldRenderIcon && (
        <TabHeaderIconContainer top={top}>
          {iconProps && <IconButton {...iconProps} />}
          {renderIcon ? renderIcon : null}
        </TabHeaderIconContainer>
      )}
      <Margin mt={SCREEN_HEIGHT * 0.055} />
      <TabHeaderTitle
        as={Animated.Text}
        style={discoverTab && { fontSize }}
        onLayout={discoverTab && onLayout}>
        {title}
      </TabHeaderTitle>
      <Animated.View style={discoverTab && { width }} />
      <Divider mt={7.5} />
    </TabHeaderContainer>
  )
}

export default TabHeader
