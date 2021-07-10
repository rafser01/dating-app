import React, { useState, useEffect } from 'react'
import { View } from 'react-native'
import * as Location from 'expo-location'
import PreferenceModal from '../../components/PreferenceModal'
import { PermissionHandler } from '../../utils/permission-handler'
import TabHeader from '../../navigation/components/TabHeader'
import { DiscoverPreference, DiscoverPreferenceIcon } from './Discover.styled'
import PreferenceIcon from '../../assets/icons/preference.png'
// import { DiscoverProps } from './Discover.props'
import DiscoverEmptyState from './components/DiscoverEmptyState'
import { DiscoverContent } from './Discover.styled'

const DiscoverScreen = () => {
  const [location, setLocation] = useState<boolean>(false)
  const [visible, setVisible] = useState<boolean>(false)

  useEffect(() => {
    (async () => {
      setLocation(!(await PermissionHandler.requestLocationPermission()))
    })()
  }, [])

  return (
    <View>
      <TabHeader
        title="Discover"
        renderIcon={
          <DiscoverPreference onPress={() => setVisible(!visible)}>
            <DiscoverPreferenceIcon source={PreferenceIcon} />
          </DiscoverPreference>
        }
      />
      <DiscoverContent>
        <DiscoverEmptyState isLocationEnabled={location} />
      </DiscoverContent>
      <PreferenceModal
        visible={visible}
        onHandleModal={() => setVisible(!visible)}
      />
    </View>
  )
}

export default DiscoverScreen
