import React, { useEffect } from 'react'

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
import { StyleSheet } from 'react-native'
import { Box } from '../../../../components/Box'

const DiscoverEmptyState = ({
  isLocationEnabled,
  onPreferencePopup,
}: DiscoverEmptyStateProps) => {
  const { user } = useSelector((state: RootState) => state.auth)
  useEffect(() => {
    ampli.youAreOutOfUsers({
      metro: user?.metro?.name || 'unknown',
      state: user?.metro?.state || 'unknown',
    })
  }, [])
  return (
    <Box style={styles.container}>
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
  container: {flex: 1, 
      
    alignItems: 'center',
     justifyContent: 'center',
     paddingVertical: 20,
     paddingHorizontal: SCREEN_WIDTH * .05,
     marginTop: - (SCREEN_HEIGHT * .1)
     }
})