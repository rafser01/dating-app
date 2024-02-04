import styled from 'styled-components/native'
import { scale } from '../../utils/media'
import { View } from 'react-native'

export const UpgradeModalContainer = styled(View)`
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
