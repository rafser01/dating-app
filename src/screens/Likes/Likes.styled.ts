import styled from 'styled-components/native'
import { scale } from '../../utils/media'

import Text from '../../components/Text'
import { Platform, StyleSheet } from 'react-native'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants/layout'
import { typography } from '../../theme'
const IMAGE_SIZE = SCREEN_WIDTH * 0.9

export const LikesContainer = styled.View`
  flex: 1;
  padding-horizontal: 20px;
  padding-top: 20px;
`

export const LikesEmptyContainer = styled.ScrollView`
  border: 1px dashed ${({ theme }) => theme.colors.divider};
  border-radius: 10px;
`

export const LikesCardsContainer = styled.View`
  margin-bottom: 0px;
`

export const LikesListContainer = styled.FlatList.attrs({})`
  margin-bottom: 70px;
`

export const PhotoCardContainer = styled.View`
  margin-top: 8px;
  margin-bottom: 8px;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
  overflow: hidden;
`

export const LikeCardName = styled(Text)`
  font-size: 24px;
`

export const LikeCardContainer = styled.TouchableOpacity`
  border: 1px #cecece90;
  border-radius: 10px;
  padding: 10px;
`

export const UpCardText = styled(Text)`
  font-size: 20px;
`

export const UpCardSubText = styled(Text)`
  font-size: 14px;
  font-weight: 100;
`

export const UpgradeModalContainer = styled.View`
  background-color: #cecece90;
  height: ${scale(80)}px;
  width: 100%;
  margin-bottom: ${scale(90)}px;
  position: absolute;
  bottom: -0;
  justify-content: space-between;
  align-items: center;
  flex-direction: row;
  border-radius: ${scale(10)}px;
  margin-start: ${scale(20)}px;

  padding-start: ${scale(10)}px;
  padding-end: ${scale(10)}px;
  overflow: hidden;
`

export const UpgradeButton = styled.TouchableOpacity`
  background-color: black;
  height: ${scale(50)}px;
  width: 30%;
  justify-content: center;
  align-items: center;
  border-radius: ${scale(25)}px;
`
export const UpgradeTextView = styled.View``

export const UpgradeButtonText = styled.Text`
  color: white;
  font-size: ${scale(14)}px;
  font-weight: bold;
`

export const UpgradeModalText = styled.Text`
  color: #252525;
  font-size: ${scale(14)}px;
  font-weight: bold;
  padding-left: ${scale(10)}px;
  padding-right: ${scale(120)}px;
  line-height: ${scale(20)}px;
`
export const styles = StyleSheet.create({
  blurView: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
  },
  contentContainerStyle: {
    paddingBottom: 60,
  },
  imageStyle: {
    width: IMAGE_SIZE - 30,
    height: IMAGE_SIZE - 30,
    borderRadius: 8,
  },
  emptyContainerStyle: {
    flex: 1,
    alignItems: 'center',
    marginTop: SCREEN_HEIGHT * 0.1,
  },
  upNextGroup: {
    height: '7%',
    width: '100%',
    marginTop: 30,
  },
})
