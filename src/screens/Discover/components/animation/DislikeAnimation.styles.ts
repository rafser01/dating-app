import { theme } from './../../../../theme/index'
import { StyleSheet } from 'react-native'

import { SCREEN_WIDTH } from '../../../../constants/layout'
import { scale } from '../../../../utils/media'

export const dislikeStyles = StyleSheet.create({
  container: {
    width: SCREEN_WIDTH,
    height: scale(250),
    alignSelf: 'center',
    justifyContent: 'flex-start',
    alignItems: 'center',
    position: 'absolute',
    backgroundColor: theme.colors.white,
  },
  iconAnimate: {
    height: scale(100),
    width: scale(100),
    borderRadius: scale(50),
    justifyContent: 'center',
    marginTop: SCREEN_WIDTH * 0.2,
  },
  dislikeImage: {
    height: scale(50),
    width: scale(50),
    borderRadius: scale(50),
    alignSelf: 'center',
  },
})
