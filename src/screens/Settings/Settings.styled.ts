import styled from "styled-components/native";
import { SCREEN_WIDTH } from "../../constants/layout";
import Text from '../../components/Text'

export const SettingsContainer = styled.View`
    padding: 30px 30px;
    flex-direction: column;
    flex:1;
`
export const SettingsContainerItem = styled.TouchableOpacity`
    flex-direction: row;
    justify-content: space-between;
    border-bottom-width: 0.5px;
    border-color: ${({theme}) => theme.colors.divider};
    padding: 10px 0px;
    align-items: center;
`
export const SettingsContainerUserItem = styled.TouchableOpacity`
    flex-direction: column;
    justify-content: space-between;
    border-bottom-width: 0.5px;
    margin-bottom: 20px;
    border-color: ${({theme}) => theme.colors.divider};
    padding: 10px 0px;
    align-items: center;
`
export const SettingsUserContainer = styled.View`
    background-color: #842BD7;
    width: 150px;
    height: 150px;
    border-radius: 80px;
    justify-content: center;
    align-content: center;
`
export const SettingsUserImageContainer = styled.Image`
    border-width: 5px;
    border-color: white;
    width: 140px;
    height: 140px;
    border-radius: 70px;
    align-self: center;
`
export const SettingsUserNameContainer = styled.TouchableOpacity`
    width: 80px;
    height: 80px;
    border-radius: 40px;
    background-color: white;
    position: relative;
    flex-direction: column;
    justify-content: space-evenly;
    align-items: center;
    margin-top: -40px;
    margin-bottom: -40px;

`
export const SettingsContainerItemIcon = styled.Image`
    width: 20px;
    height: 20px;
`
export const Header = styled.View`
  position: relative;
  padding: 10px 5px;
`
export const Content = styled.View`
  padding: 0px 20px;
`
export const HeaderButton = styled.TouchableOpacity`
  position: absolute;
`
export const IconButton = styled.Image`
  width: 20px;
  height: 20px;
  resize-mode: contain;
`
export const SettingTitleText = styled(Text)`
  font-size: 16px;
  margin-top: 20px;
  margin-left: 10px;
  font-weight: bold;
  color: ${({theme}) => theme.colors.paragraph};
`