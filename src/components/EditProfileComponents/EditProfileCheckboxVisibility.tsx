import React from 'react'
import { IconButton } from 'react-native-paper'
import { Box } from '../Box'
import { palette } from '../../theme'
import { RestyleText } from '../ReStyleText'
import { translate } from '../../i18n'
import { dynamicCSS } from '../../utils/styleUtils'

type Props = {
  checked: boolean
  onPress: () => void
}
export const EditProfileCheckboxVisibility: React.FC<Props> = ({
  checked,
  onPress,
}) => {
  return (
    <Box flexDirection="row" alignItems="center">
      <Box style={dynamicCSS('marginLeft', -15)}>
        <IconButton
          icon={checked ? 'checkbox-marked' : 'checkbox-blank-outline'}
          color={palette.primary}
          size={25}
          onPress={onPress}
        />
      </Box>
      <RestyleText
        fontSize={15}
        fontWeight="400"
        fontFamily="Poppins"
        color="black">
        {translate('settings.visibleOnProfile')}
      </RestyleText>
    </Box>
  )
}
