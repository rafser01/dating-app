import React, { useState } from 'react'
import { Box } from '../../../components/Box'
import { RestyleText } from '../../../components/ReStyleText'
import { translate } from '../../../i18n'
import FastImage from 'react-native-fast-image'
import { StyleSheet, TouchableOpacity } from 'react-native'
import { MaterialIndicator as Indicator } from 'react-native-indicators'

import { palette, typography } from '../../../theme'
import PauseImage from '../../../assets/images/Pause.png'
import { dynamicCSS } from '../../../utils/styleUtils'
type Props = {
  unpauseAction: () => void
}
export const UserInPauseMode: React.FC<Props> = ({ unpauseAction }) => {
  const [isLoading, setLoading] = useState<boolean>(false)
  return (
    <>
      <Box style={styles.container}>
        {/** Title */}
        <Box>
          <RestyleText style={styles.titleText}>
            {translate('discover.discover')}
          </RestyleText>
        </Box>
        {/** Paused image and text */}
        <Box style={styles.imageTextGroup}>
          <Box style={styles.imageGroup}>
            <FastImage source={PauseImage} style={styles.image} />
          </Box>
          <Box style={styles.messageGroup}>
            <RestyleText style={styles.message}>
              {translate('discover.pausedMessage')}
            </RestyleText>
          </Box>
        </Box>
        {/** Unpause action/button */}
        <Box>
          <TouchableOpacity
            onPress={() => {
              unpauseAction()
              setLoading(true)
            }}
            style={dynamicCSS('alignItems', 'center')}>
            <Box style={styles.buttonGroup}>
              <RestyleText style={styles.buttonText}>
                {translate('discover.unpauseProfile')}
              </RestyleText>
            </Box>
          </TouchableOpacity>
        </Box>
      </Box>
      {isLoading ? (
        <Box style={styles.loader}>
          <Indicator color={palette.grey5} size={40} />
        </Box>
      ) : null}
    </>
  )
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: 20, marginVertical: '30%' },
  titleText: { fontFamily: typography['poppins-semibold'], fontSize: 24 },
  imageTextGroup: {
    minHeight: '40%',
    justifyContent: 'center',
    alignContent: 'center',
  },
  imageGroup: { alignItems: 'center', paddingTop: '15%' },
  image: { width: 130, height: 130 },
  messageGroup: { paddingTop: '5%' },
  message: { fontSize: 15, textAlign: 'center' },
  buttonGroup: {
    backgroundColor: palette.primary,
    borderRadius: 28,
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 25,
  },
  buttonText: {
    color: palette.white,
    fontFamily: typography['poppins-semibold'],
    fontSize: 14,
  },
  loader: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: palette.gradientBgLight,
    opacity: 0.9,
    justifyContent: 'center',
    alignItems: 'center',
  },
})
