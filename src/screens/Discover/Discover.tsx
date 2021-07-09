import React, { useState, useEffect } from 'react'
import { View } from 'react-native'
import * as Location from 'expo-location'
import { PermissionHandler } from '../../utils/permission-handler'
import TabHeader from '../../navigation/components/TabHeader'
// import { DiscoverProps } from './Discover.props'
import DiscoverEmptyState from './components/DiscoverEmptyState'
import { DiscoverContent } from './Discover.styled'

const DiscoverScreen = () => {
  const [location, setLocation] = useState<boolean>(false)

  useEffect(() => {
    (async () => {
      setLocation(!(await PermissionHandler.requestLocationPermission()))
    })()
  }, [])

  return (
    <View>
      <TabHeader title="Discover" iconProps={{ icon: 'filter' }} />
      <DiscoverContent>
        <DiscoverEmptyState isLocationEnabled={location} />
      </DiscoverContent>
    </View>
  )
}

export default DiscoverScreen
