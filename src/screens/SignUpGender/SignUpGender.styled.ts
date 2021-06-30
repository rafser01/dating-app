import { Text } from 'react-native'
import styled from "styled-components/native";

export const UserGenderStepText = styled(Text)`
    font-style: normal;
    font-weight: bold;
    font-size: 25px;
    color: #969696;
    margin-vertical: 20px;
`

export const UserGenderStepContainerButtons = styled.View`
    margin-vertical: 20px;
    flex-direction: row;
`
export const UserGenderStepButton = styled.TouchableOpacity<{touched: boolean}>`
    background: ${({touched}) => touched ? '#842bd7' : '#e7e7e7'};
    border-radius: 40px;
    padding-vertical: 20px;
    padding-horizontal: 30px;
    margin-right: 10px;
`
export const UserGenderStepButtonText = styled.Text<{touched: boolean}>`
    font-size: 14px;
    color:  ${({touched}) => touched ? '#ffffff' : '#000000'}; ;
    font-weight: bold;
    align-self: center;
`
