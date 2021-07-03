import React from 'react'
import { View, Text } from 'react-native'
import TabHeader from '../../navigation/components/TabHeader'
// import { DiscoverProps } from './Discover.props'

const DiscoverScreen = () => {
  return (
    <View>
      <TabHeader title="Discover" iconProps={{ icon: 'filter' }} />
      {/* <Text>Discover</Text> */}
    </View>
  )
}

export default DiscoverScreen
