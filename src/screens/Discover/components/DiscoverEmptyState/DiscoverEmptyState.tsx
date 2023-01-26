import React, { useEffect } from 'react'

import { DiscoverEmptyStateProps } from './DiscoverEmptyState.props'
import {
  DiscoverEmptyStateConatainer,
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
    <DiscoverEmptyStateConatainer>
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
    </DiscoverEmptyStateConatainer>
  )
}

export default DiscoverEmptyState
