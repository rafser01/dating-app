import React, { useState, useEffect } from 'react'
import { View } from 'react-native'
import PreferenceModal from '../../components/PreferenceModal'
import { PermissionHandler } from '../../utils/permission-handler'
import TabHeader from '../../navigation/components/TabHeader'
import { DiscoverPreference, DiscoverPreferenceIcon } from './Discover.styled'
import PreferenceIcon from '../../assets/icons/preference.png'
// import { DiscoverProps } from './Discover.props'
import DiscoverEmptyState from './components/DiscoverEmptyState'
import { DiscoverContent } from './Discover.styled'
import { useAuthContext } from '../../contexts/auth/auth.context'

const DiscoverScreen = () => {
  const { user } = useAuthContext()
  const [isLocationEnabled, setIsLocationEnabled] = useState<boolean>(true)
  const [visible, setVisible] = useState<boolean>(false)

  useEffect(() => {
    if (user) {
      const { latitude, longitude } = user
      if (!latitude && !longitude) {
        setIsLocationEnabled(false)
      } else {
        setIsLocationEnabled(true)
      }
    } else {
      (async () => {
        setIsLocationEnabled(
          await PermissionHandler.requestLocationPermission()
        )
      })()
    }
  }, [])

  const handlePreferencesPopup = () => {
    setVisible(!visible)
  }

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
        <DiscoverEmptyState
          isLocationEnabled={isLocationEnabled}
          onPreferencePopup={handlePreferencesPopup}
        />
      </DiscoverContent>
      <PreferenceModal
        visible={visible}
        onHandleModal={() => setVisible(!visible)}
      />
    </View>
  )
}

export default DiscoverScreen
