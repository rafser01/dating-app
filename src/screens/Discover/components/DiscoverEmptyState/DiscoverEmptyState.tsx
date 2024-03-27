import React, { useEffect, useState } from 'react'

import { DiscoverEmptyStateProps } from './DiscoverEmptyState.props'
import { DiscoverEmptyStateText } from './DiscoverEmptyState.styled'

import DiscoverEmptyStateImage from '../../../../assets/images/equal_gray.png'
import { translate } from '../../../../i18n'
import { ampli } from '../../../../ampli'
import { useSelector } from 'react-redux'
import { RootState } from '../../../../store'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../../../constants'
import { Platform, StyleSheet } from 'react-native'
import { Box } from '../../../../components/Box'
import { PermissionHandler } from '../../../../utils/permission-handler'
import { FullScreenLoader } from '../../../../components/Loader/FullScreenLoader'
import FastImage from 'react-native-fast-image'
import { RestyleText } from '../../../../components/ReStyleText'
import TabHeader from '../../../../navigation/components/TabHeader'
import { palette } from '../../../../theme'
import Button from '../../../../components/Button'

const DiscoverEmptyState = ({ onPreferencePopup }: DiscoverEmptyStateProps) => {
  const { user } = useSelector((state: RootState) => state.auth)
  const [isLocationEnabled, setIsLocationEnabled] = useState<boolean>(true)
  const [shouldLoading, setStatusOfLoader] = useState<boolean>(false)
  const isReradySkippedProfiles = false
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
      <TabHeader title={translate('discover.discover')} />
      <Box height={SCREEN_HEIGHT * 0.3} style={styles.imageContainer}>
        <FastImage style={styles.image} source={DiscoverEmptyStateImage} />
      </Box>
      <Box
        style={{
          paddingHorizontal: SCREEN_WIDTH * 0.08,
          marginTop: -(SCREEN_HEIGHT * 0.05),
        }}>
        <Box>
          {!isLocationEnabled ? (
            <DiscoverEmptyStateText>
              {translate('discover.locationNotEnabled')}
            </DiscoverEmptyStateText>
          ) : (
            <Box>
              <RestyleText style={styles.description}>
                {translate('discover.checkBackForNewPeople')}
              </RestyleText>
            </Box>
          )}
        </Box>

        <Box style={styles.preferenceButton}>
          <Button
            color={palette.black}
            tx="settings.changePreferences"
            onPress={onPreferencePopup}
            textProps={{
              color: palette.white,
              font: 'poppins',
              size: 15,
            }}
          />
          {isReradySkippedProfiles ? (
            <Button
              color={palette.background}
              tx="settings.reviewSkippedProfiles"
              textProps={{
                color: palette.black,
                font: 'poppins',
                size: 14,
              }}
              style={styles.skippedProfileButton}
            />
          ) : (
            <></>
          )}
        </Box>
      </Box>
    </Box>
  )
}

export default DiscoverEmptyState

const styles = StyleSheet.create({
  container: {
    flex: 1,

    // alignItems: 'center',
    // justifyContent: 'center',
    paddingVertical: 20,
    // paddingHorizontal: SCREEN_WIDTH * 0.05,
    // marginTop: -(SCREEN_HEIGHT * 0.1),
  },
  imageContainer: { justifyContent: 'center', alignItems: 'center' },
  image: { width: 110, height: 110 },
  description: {
    fontSize: 12,
    textAlign: 'center',
    color: palette.black3,
    lineHeight: 24,
  },
  preferenceButton: { paddingHorizontal: 35, paddingVertical: 20 },
  skippedProfileButton: {
    borderColor: palette.grey10,
    borderWidth: 1,
    marginTop: 15,
  },
})
