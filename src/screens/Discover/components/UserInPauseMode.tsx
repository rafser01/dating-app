import React from 'react'
import { Box } from '../../../components/Box'
import { RestyleText } from '../../../components/ReStyleText'
import { translate } from '../../../i18n'
import FastImage from 'react-native-fast-image'
import { TouchableOpacity } from 'react-native'

export const UserInPauseMode = () => {
  return (
    <Box>
      {/** Title */}
      <Box>
        <RestyleText>{translate('discover.discover')}</RestyleText>
      </Box>
      {/** Paused image and text */}
      <Box>
        <Box>
          <FastImage />
        </Box>
        <Box>
          <RestyleText>{translate('discover.pausedMessage')}</RestyleText>
        </Box>
      </Box>
      {/** Unpause action/button */}
      <Box>
        <TouchableOpacity>
          <RestyleText></RestyleText>
        </TouchableOpacity>
      </Box>
    </Box>
  )
}
