import { StyleSheet } from 'react-native'

import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants/layout'
import { Color } from '../../theme/color'
import { theme } from '../../theme'

export const styles = StyleSheet.create({
  container: {
    height: SCREEN_HEIGHT,
    width: SCREEN_WIDTH,
    alignItems: 'center',
    justifyContent: 'center',
  },
  innerContainer: {
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.black,
    height: SCREEN_HEIGHT,
    width: SCREEN_WIDTH,
    paddingLeft: 10,
    paddingRight: 10,
    opacity: 0.4,
  },
  innerMostContainer: {
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'space-around',
    backgroundColor: theme.colors.white,
    height: SCREEN_HEIGHT / 3,
    paddingHorizontal: 20,
    paddingTop: 25,
    borderTopRightRadius: 15,
    borderTopLeftRadius: 15,
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 15,
    zIndex: 50,
    position: 'absolute',
  },
  tutorialTextStyle: {
    fontWeight: '600',
    textAlign: 'left',
  },
  selfView: {
    width: '100%',
    height: SCREEN_HEIGHT * 0.001,
    backgroundColor: theme.colors.white3,
  },
  okayContainer: {
    height: '30%',
    width: '100%',
    paddingTop: 20,
    paddingHorizontal: 10,
  },
  okTextStyle: {
    color: Color.PURPLE,
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'left',
  },
  confirmTextStyle: {
    color: Color.PURPLE,
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
  },
  passiveTextStyle: {
    color: Color.BLACK,
    fontSize: 18,
    textAlign: 'center',
  },
  sizesLikes: {
    fontSize: 28,
    lineHeight: 40,
  },
  sizesOther: {
    fontSize: 35,
    lineHeight: 50,
  },
})
