import React, { useEffect, useState } from 'react'

import { DiscoverEmptyStateProps } from './DiscoverEmptyState.props'
import {
  DiscoverEmptyStateIcon,
  DiscoverEmptyStateTexts,
  DiscoverEmptyStateText,
  DiscoverEmptyStateButton,
  DiscoverEmptyStateButtonText,
} from './DiscoverEmptyState.styled'

import DiscoverEmptyStateImage from '../../../../assets/icons/thee-dots.png'
import { translate } from '../../../../i18n'
import { ampli } from '../../../../ampli'
import { useSelector } from 'react-redux'
import { RootState } from '../../../../store'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../../../constants'
import { Platform, StyleSheet } from 'react-native'
import { Box } from '../../../../components/Box'
import { PermissionHandler } from '../../../../utils/permission-handler'
import { FullScreenLoader } from '../../../../components/Loader/FullScreenLoader'

const DiscoverEmptyState = ({ onPreferencePopup }: DiscoverEmptyStateProps) => {
  const { user } = useSelector((state: RootState) => state.auth)
  const [isLocationEnabled, setIsLocationEnabled] = useState<boolean>(true)
  const [shouldLoading, setStatusOfLoader] = useState<boolean>(false)
  useEffect(() => {
    if (!user) return
    ampli.youAreOutOfUsers({
      metro: user?.metro?.name || 'unknown',
      state: user?.metro?.state || 'unknown',
    })
  }, [])
  useEffect(() => {
    let isMounted = true
    if (!user) return
    async function updateLocation() {
      if (isMounted) setStatusOfLoader(true)
      const permission = await PermissionHandler.requestLocationPermission()
      if (isMounted) setStatusOfLoader(false)
      if (isMounted) setIsLocationEnabled(permission)
    }
    if (Platform.OS == 'android') {
      setTimeout(() => {
        if (isMounted) updateLocation()
      }, 2000)
    } else {
      updateLocation()
    }

    return () => {
      isMounted = false
    }
  }, [])

  return (
    <Box style={styles.container}>
      {shouldLoading ? <FullScreenLoader /> : null}
      <DiscoverEmptyStateIcon source={DiscoverEmptyStateImage} />
      <DiscoverEmptyStateTexts>
        {!isLocationEnabled ? (
          <DiscoverEmptyStateText>
            {translate('discover.locationNotEnabled')}
          </DiscoverEmptyStateText>
        ) : (
          <DiscoverEmptyStateText>
            {translate('discover.checkBackForNewPeople')}
          </DiscoverEmptyStateText>
        )}
      </DiscoverEmptyStateTexts>

      <DiscoverEmptyStateButton onPress={onPreferencePopup}>
        <DiscoverEmptyStateButtonText>
          {translate('discover.widenPreferences')}
        </DiscoverEmptyStateButtonText>
      </DiscoverEmptyStateButton>
    </Box>
  )
}

export default DiscoverEmptyState

const styles = StyleSheet.create({
  container: {
    flex: 1,

    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 20,
    paddingHorizontal: SCREEN_WIDTH * 0.05,
    marginTop: -(SCREEN_HEIGHT * 0.1),
  },
})
