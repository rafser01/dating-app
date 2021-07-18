import React from 'react'
import { ActivityIndicator } from 'react-native'
import { useTheme } from 'styled-components'
import { isColor } from '../../theme'
import { LoaderProps } from './Loader.props'

const Loader = ({
  color = 'primary',
  size = 16,
  loading = true,
}: LoaderProps) => {
  const theme = useTheme()
  if (!loading) return null
  return (
    <ActivityIndicator
      size={size}
      color={isColor(color) ? theme.colors[color] : color}
    />
  )
}

export default Loader
