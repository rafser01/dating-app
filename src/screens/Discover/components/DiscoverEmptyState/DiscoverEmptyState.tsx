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
            Your location is not enabled! Please grant Gather location access in
            your phone&apos;s Settings panel so you can discover people in your
            area.
          </DiscoverEmptyStateText>
        ) : (
          <DiscoverEmptyStateText>
            You&apos;ve seen everyone who fits your preferences, but check back
            soon for new people!
          </DiscoverEmptyStateText>
        )}
      </DiscoverEmptyStateTexts>

      <DiscoverEmptyStateButton onPress={onPreferencePopup}>
        <DiscoverEmptyStateButtonText>
          Widen Preferences
        </DiscoverEmptyStateButtonText>
      </DiscoverEmptyStateButton>
    </DiscoverEmptyStateConatainer>
  )
}

export default DiscoverEmptyState
