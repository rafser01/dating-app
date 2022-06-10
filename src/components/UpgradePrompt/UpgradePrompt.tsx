import React from 'react'
import { UpgradePromptProps } from './UpgradePrompt.props'
import {
  UpgradeButton,
  UpgradeButtonText,
  UpgradeModalText,
} from './UpgradePrompt.styled'

export const UpgradePrompt = ({
  promptText,
  onPressUpgrade,
}: UpgradePromptProps) => (
  <>
    <UpgradeButton onPress={onPressUpgrade}>
      <UpgradeButtonText>Upgrade</UpgradeButtonText>
    </UpgradeButton>
    <UpgradeModalText>{promptText}</UpgradeModalText>
  </>
)
