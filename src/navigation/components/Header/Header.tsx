import React  from 'react'
import { View, Text } from 'react-native'

export interface HeaderProps {}

const Header = (props: HeaderProps) => {

  return (
    <View>
      <Text> Example navigation component</Text>
    </View>
  )
}

export default Header