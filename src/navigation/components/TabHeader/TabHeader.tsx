import React from 'react'
import { useMemo } from 'react'
import { ReactNode } from 'react'
import { IconButton } from 'react-native-paper'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { Divider, Margin } from '../../../components'
import { SCREEN_HEIGHT } from '../../../constants/layout'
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
}

const TabHeader = ({ title, iconProps, renderIcon }: TabHeaderProps) => {
  const { top } = useSafeAreaInsets()

  const shouldRenderIcon = useMemo(
    () => !!iconProps || !!renderIcon,
    [iconProps, renderIcon]
  )

  return (
    <TabHeaderContainer style={{ paddingTop: top }}>
      {shouldRenderIcon && (
        <TabHeaderIconContainer>
          {iconProps && <IconButton {...iconProps} />}
          {renderIcon ? renderIcon : null}
        </TabHeaderIconContainer>
      )}
      <Margin mt={shouldRenderIcon ? 2.5 : SCREEN_HEIGHT * 0.055} />
      <TabHeaderTitle>{title}</TabHeaderTitle>
      <Divider mt={7.5} />
    </TabHeaderContainer>
  )
}

export default TabHeader
