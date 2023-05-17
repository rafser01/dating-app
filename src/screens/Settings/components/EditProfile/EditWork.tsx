import React, { useState } from 'react'
import { Box } from '../../../../components/Box'
import { translate } from '../../../../i18n'
import { EditProfileCheckboxVisibility } from '../../../../components/EditProfileComponents/EditProfileCheckboxVisibility'

import { EditProfileContainer } from '../../../../components/EditProfileComponents/EditProfileContainer'
import { EditProfileTextInput } from '../../../../components/EditProfileComponents/EditProfileTextInput'

type Props = {
  onBackPress: () => void
}
export const EditWork: React.FC<Props> = ({ onBackPress }) => {
  const [isVisible, setVisible] = useState<boolean>(true)
  const [workplaceName, setWorkPlaceName] = useState<string>('')
  return (
    <EditProfileContainer
      leftIconAction={() => {
        setVisible(true)
        onBackPress && onBackPress()
      }}
      title={translate('settings.work')}>
      <EditProfileTextInput
        inputValue={workplaceName}
        setInputValue={setWorkPlaceName}
        placeHolder={translate('settings.workPlaceholder')}
      />

      <Box marginTop="96">
        <EditProfileCheckboxVisibility
          onPress={() => setVisible(!isVisible)}
          checked={isVisible}
        />
      </Box>
    </EditProfileContainer>
  )
}
