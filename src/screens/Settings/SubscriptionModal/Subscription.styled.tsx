import { Platform, StyleSheet } from 'react-native'
import styled from 'styled-components/native'
import { Text } from '../../../components'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../../constants/layout'
import { palette, theme } from '../../../theme'
import { Color } from '../../../theme/color'
import { scale } from '../../../utils/media'

export const CarouselContainer = styled.View`
  background-color: ${Color.PURPLE};
  padding: ${scale(10)}px;
  border-top-left-radius: ${scale(25)}px;
  border-top-right-radius: ${scale(25)}px;
  height: 30%;
`

export const CarouselItem = styled.View`
  width: ${SCREEN_WIDTH}px;
  justify-content: center;
  align-items: center;
  height: ${Platform.OS == 'android' ? `80%` : `90%`};
`
export const CarouselItemGroup = styled.View`
  padding-left: ${scale(30)}px;
  padding-right: ${scale(30)}px;
  padding-top: ${Platform.OS == 'android' ? '0px' : `${scale(10)}px`};
  padding-bottom: ${Platform.OS == 'android' ? '0px' : `${scale(10)}px`};
`
export const CarouselItemDescription = styled(Text)`
  font-weight: 500;
  font-size: ${scale(20)}px;
  color: white;
`
export const PointerContainer = styled.View`
  justify-content: space-between;
  align-self: center;
  width: ${scale(60)}px;
  background-color: white;
  flex-direction: row;
  margin-top: ${scale(-15)}px;
  padding-horizontal: ${scale(10)}px;
  border-radius: ${scale(20)}px;
  border-color: #d7d7d7;
  height: ${scale(30)}px;
  border-width: 1px;
`
export const HorizontalSliderGroup = styled.View`
  justify-content: center;
  align-items: center;
`
export const CarouselHeader = styled.View`
  flex-direction: row;
  justify-content: space-between;
`
export const ModalheaderText = styled(Text)`
  padding: 15px 0;
  font-size: 20px;
  color: #ffffff;
`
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
export const CarouselImage = styled.Image`
  width: ${scale(60)}px;
  height: ${scale(60)}px;
`
export const PackageIconContainer = styled.View`
  align-self: center;
  padding: ${Platform.OS == 'android' ? `0` : `5%`};
  padding-top: ${Platform.OS == 'android' ? `20%` : 0};
`

export const PackagePressable = styled.TouchableOpacity`
    width: ${scale(SCREEN_WIDTH * 0.27)}px
    margin: ${scale(5)}px;
    height: ${scale(SCREEN_HEIGHT * 0.165)}px;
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
export const TermsText = styled(Text).attrs({
  textAlign: 'center',
  size: 10,
  color: '#6F6F6F',
})``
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
export const TermsGroup = styled.View`
  
`
export const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
  },
  modal: { marginHorizontal: 0, marginBottom: 0 },
  priceText: {},
  subscriptionRow: { flexDirection: 'row' },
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
  pressAbleContainer: { justifyContent: 'center', alignSelf: 'center' },
  discountContainer: {
    paddingHorizontal: 5,
    backgroundColor: palette.primary,
    borderRadius: 5,
    paddingVertical: 5,
    marginTop: 10,
  },
  discountText: { textTransform: 'uppercase', color: palette.white },
  imgStyle: {height: 40, width: 40, resizeMode: 'contain', marginRight:15}
})
