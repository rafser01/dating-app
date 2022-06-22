import React from 'react'
import { UpgradePromptProps } from './UpgradePrompt.props'
import {
  UpgradeButton,
  UpgradeButtonText,
  UpgradeModalText,
} from './UpgradePrompt.styled'

export const UpgradePrompt = ({
  promptText,
  buttonText = 'Upgrade',
  onPressUpgrade,
}: UpgradePromptProps) => (
  <>
    <UpgradeButton onPress={onPressUpgrade}>
      <UpgradeButtonText>{buttonText}</UpgradeButtonText>
    </UpgradeButton>
    <UpgradeModalText>{promptText}</UpgradeModalText>
  </>
)
