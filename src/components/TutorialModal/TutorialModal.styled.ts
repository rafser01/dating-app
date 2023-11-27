import { StyleSheet } from 'react-native'

import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants/layout'
import { Color } from '../../theme/color'
import { theme, typography } from '../../theme'
import { IS_IOS } from '../../constants/breakpoint'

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
    paddingHorizontal: 25,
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
    marginTop: 20,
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
  sizesLikes: {
    fontSize: 28,
    lineHeight: 40,
  },
  sizesOther: {
    fontSize: 35,
    lineHeight: 50,
  },
  tutorialText: {
    fontSize: IS_IOS ? 26 : 30,
    fontFamily: IS_IOS
      ? 'SourceSerif4-Semibold'
      : typography['SourceSerif4_18pt-SemiBold'],
    marginTop: '10%',
  },
  modal: { marginLeft: 0, marginBottom: '30%' },
})
