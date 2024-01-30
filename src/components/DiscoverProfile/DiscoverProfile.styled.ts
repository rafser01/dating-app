import { View } from 'react-native'
import styled from 'styled-components/native'
import { StyleSheet } from 'react-native'
import { Text } from '../../components'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants/layout'
import { typography } from '../../theme/typography'
import { scale } from '../../utils/media'
import { palette } from '../../theme'
import { ELEMENT_INITIAL_HEIGHT } from '../../constants'
import { IS_IOS } from '../../constants/breakpoint'

const ABOUT_FONT_SIZE = SCREEN_WIDTH * 0.0675

export const DiscoverProfileUserName = styled(Text)`
  margin-top: 10px;
  font-size: 32px;
  font-family: ${typography.alata};
`

export const DiscoverProfileAbout = styled(Text).attrs(() => ({
  size: ABOUT_FONT_SIZE,
}))`
  line-height: ${ABOUT_FONT_SIZE}px;
`
export const UpgradeModalContainer = styled.View`
  background-color: #cecece90;
  height: ${scale(80)}px;
  width: 95%;
  justify-content: space-between;
  align-items: center;
  flex-direction: row;
  border-radius: ${scale(10)}px;
  margin-start: ${scale(10)}px;
  margin-end: ${scale(10)}px;
  padding-start: ${scale(10)}px;
  padding-end: ${scale(10)}px;
  overflow: hidden;
`
export const DiscoverProfileBottomView = styled(View)`
  margin-bottom: 100px;
`
export const MARGIN_BOTTOM_OF_BOTTOM_NAV = IS_IOS ? 90 : SCREEN_HEIGHT * 0.17
export const styles = StyleSheet.create({
  matchDecisionName: {
    fontSize: 26,
    fontFamily: typography['poppins-semibold'],
  },
  name: {
    fontSize: 28,
    fontFamily: typography['poppins-semibold'],
    marginTop: SCREEN_HEIGHT * 0.005,
  },
  matchDecisionNameTouchable: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 3,
  },
  nameTouchable: {
    flexDirection: 'row',
    paddingHorizontal: 3,
    marginTop: SCREEN_HEIGHT * 0.05,
    justifyContent: 'space-between',
  },
  flex1: { flex: 1 },
  marginHorizontal20: { marginLeft: -20, marginRight: -20 },
  flexEnd: { alignSelf: 'flex-end' },
  dividerStyle: {
    height: 0.6,
    width: '100%',
    backgroundColor: palette.gradientGray3,
    marginVertical: 20,
    alignSelf: 'center',
  },
  tutorialContainer: {
    justifyContent: 'center',
    borderRadius: 15,
    paddingHorizontal: 10,
  },
  heartButtonContainer: {
    borderWidth: 5,
    borderRadius: 33,
    borderColor: palette.transparent,
    position: 'absolute',
    right: 7,
    bottom: 15,
    zIndex: 1000,
  },
  roundButtonContainer: {
    bottom: MARGIN_BOTTOM_OF_BOTTOM_NAV,
    position: 'absolute',
    justifyContent: 'space-between',
    flexDirection: 'row',
    paddingHorizontal: 20,
  },
  width100: { width: '100%' },
  titleMatchView: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    width: SCREEN_WIDTH * 0.9,
  },
  likedElementView: {
    height: ELEMENT_INITIAL_HEIGHT + 40,
    backgroundColor: palette.transparent,
    flexDirection: 'column',
    justifyContent: 'center',
  },
  promptsLoader: {
    height: SCREEN_WIDTH * 0.8,
    width: SCREEN_WIDTH * 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
})
