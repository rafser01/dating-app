import styled from "styled-components/native";

export const SettingsContainer = styled.View`
    padding: 30px 30px;
    flex-direction: column;
    flex:1;
`
export const SettingsContainerItem = styled.TouchableOpacity`
    flex-direction: row;
    justify-content: space-between;
    border-bottom-width: 2px;
    border-color: ${({theme}) => theme.colors.divider};
    padding: 10px 0px;
    align-items: center;
`

export const SettingsContainerItemIcon = styled.Image`
    width: 20px;
    height: 20px;
`