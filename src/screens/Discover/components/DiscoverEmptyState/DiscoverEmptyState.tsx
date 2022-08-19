import React from 'react'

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

const DiscoverEmptyState = ({
  isLocationEnabled,
  onPreferencePopup,
}: DiscoverEmptyStateProps) => {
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
