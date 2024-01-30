import { Platform, StyleSheet } from 'react-native'
import styled from 'styled-components/native'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../../constants/layout'
import { palette, theme } from '../../../theme'
import { Color } from '../../../theme/color'
import { scale } from '../../../utils/media'

export const PackagesContainer = styled.View`
  height: 66%;
  background-color: #f7f7f7;
  padding-horizontal: ${scale(20)}px;
`

export const CloseView = styled.View`
  position: absolute;
  right: 10;
  margin-top: 50px;
  width: ${scale(50)}px;
`

export const PackageIconContainer = styled.View`
  align-self: center;
  padding: ${Platform.OS == 'android' ? `0` : `5%`};
  padding-top: ${Platform.OS == 'android' ? `20%` : 0};
`

export const PackagePressable = styled.TouchableOpacity`
    width: ${scale(SCREEN_WIDTH * 0.28)}px
    margin: ${scale(5)}px;
    border-radius: ${scale(10)}px;
    background-color: white;
    justify-content: center;
    align-items: center;
    border-color: ${(props) =>
      props.selected === props.index ? Color.PURPLE : '#D7D7D7'};
    border-width:  ${(props) =>
      props.selected === props.index ? '2px' : '1px'};;
`
export const PackageIcon = styled.Image`
  width: ${scale(40)}px;
  height: ${scale(40)}px;
`
export const MostPopularView = styled.View`
  background-color: ${palette.mostPopularColor};
  top: -${SCREEN_WIDTH * 0.05}px;
  padding-horizontal: ${scale(10)}px;
  padding-vertical: ${scale(2)}px;
  border-radius: ${scale(10)}px;
  margin-top: ${scale(10)}px;
  position: absolute;
`
export const PackageItemContainer = styled.View`
  margin-vertical: ${scale(20)}px;
  justify-content: center;
  align-items: center;
`
export const PressableText = styled.Pressable`
  padding-left: ${scale(10)}px;
  padding-right: ${scale(10)}px;
  margin-bottom: ${scale(10)}px;
`

export const PressableContinue = styled.TouchableOpacity`
  background-color: ${(props) => (props.disabled ? '#A88FF9' : Color.PURPLE)};
  border-radius: ${scale(25)}px;
  height: ${scale(50)}px;
  width: ${scale(SCREEN_WIDTH * 0.9)}px;
  align-items: center;
  justify-content: center;
  align-self: center;
  margin-vertical: ${scale(10)}px;
`
export const TermsGroup = styled.View``
export const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
  },
  modal: {
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    margin: 0,
    minHeight: SCREEN_HEIGHT * 1.02,
  },
  priceText: {},
  subscriptionRow: { flexDirection: 'row', marginTop: SCREEN_HEIGHT * 0.035 },
  selectedPointerStyle: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: theme.colors.primary,
    alignSelf: 'center',
  },
  pointerStyle: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: theme.colors.grey2,
    alignSelf: 'center',
  },
  pressAbleContainer: {
    justifyContent: 'center',
    alignSelf: 'center',
    paddingTop: 10,
    height: SCREEN_HEIGHT * 0.16,
  },
  discountContainer: {
    paddingHorizontal: 5,
    backgroundColor: palette.primary,
    borderRadius: 5,
    paddingVertical: 5,
    marginTop: 10,
  },
  discountText: { textTransform: 'uppercase', color: palette.white },
  imgStyle: {
    height: SCREEN_WIDTH * 0.1,
    width: SCREEN_WIDTH * 0.1,
    resizeMode: 'contain',
    marginRight: 15,
  },
  headerBg: { height: SCREEN_HEIGHT * 0.33, width: SCREEN_WIDTH },
  gatherPlusImg: {
    alignSelf: 'center',
    position: 'absolute',
    height: SCREEN_HEIGHT * 0.07,
    width: '40%',
    top: SCREEN_WIDTH * 0.125,
  },
  gatherPlusHeaderContainer: {
    flexDirection: 'row',
    marginTop: SCREEN_HEIGHT * 0.19,
    paddingHorizontal: SCREEN_WIDTH * 0.075,
  },
  fontWeightForAndroid: Platform.OS == 'android' ? { fontWeight: '700' } : {},
  subscribeContainer: {
    borderRadius: scale(25),
    height: scale(50),
    width: SCREEN_WIDTH * 0.9,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginVertical: scale(10),
  },
})
