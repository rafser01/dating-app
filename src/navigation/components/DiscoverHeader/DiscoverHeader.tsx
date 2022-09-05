import React, { useMemo } from 'react'
import { Text } from 'react-native'
import { IconButton } from 'react-native-paper'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { Divider, Margin } from '../../../components'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../../constants/layout'

import { DiscoverHeaderProps } from './DiscoverHeader.props'
import {
  DiscoverHeaderContainer,
  DiscoverHeaderIconContainer,
  DiscoverHeaderTitleContainer,
  styles,
} from './DiscoverHeader.styled'

const DiscoverHeader = ({
  title,
  iconProps,
  renderIcon,
  remove,
  name,
  scrolled,
}: DiscoverHeaderProps) => {
  const { top } = useSafeAreaInsets()

  const shouldRenderIcon = useMemo(
    () => !!iconProps || !!renderIcon,
    [iconProps, renderIcon]
  )

  return (
    <DiscoverHeaderContainer scrolled={scrolled}>
      {scrolled && (
        <DiscoverHeaderTitleContainer>
          <Text style={styles.titleScrolled}>{name}</Text>
        </DiscoverHeaderTitleContainer>
      )}
      {shouldRenderIcon && (
        <DiscoverHeaderIconContainer top={top}>
          {iconProps && <IconButton {...iconProps} />}
          {renderIcon ? renderIcon : null}
        </DiscoverHeaderIconContainer>
      )}
      <Margin mt={SCREEN_HEIGHT * 0.055} />
      {!remove && <Text style={styles.title}>{title}</Text>}
      {!remove && <Divider mt={7.5} style={{ width: SCREEN_WIDTH }} />}
    </DiscoverHeaderContainer>
  )
}

export default DiscoverHeader
