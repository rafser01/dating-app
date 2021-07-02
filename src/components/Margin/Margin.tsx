import React from 'react'
import { View } from 'react-native'
import { MarginProps } from './Margin.props'

const Margin = ({
  children,
  m,
  mv,
  mh,
  mt,
  mb,
  ml,
  mr,
  style,
  ...props
}: MarginProps) => {
  const margins = {}
  if (m) margins['margin'] = m
  if (mv) margins['marginVertical'] = mv
  if (mh) margins['marginHorizontal'] = mh
  if (mt) margins['marginTop'] = mt
  if (mb) margins['marginBottom'] = mb
  if (ml) margins['marginLeft'] = mb
  if (mr) margins['marginRight'] = mb

  return (
    <View {...props} style={[style, margins]}>
      {children}
    </View>
  )
}

export default Margin
