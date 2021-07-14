import { View } from "react-native"
import styled from "styled-components/native"
import Text from '../../components/Text'

export const SignUpModeContainer = styled.View``

export const SignUpModeSubtitle = styled(Text)`
    font-weight: 400;
    color: #414141;
`

export const SignUpModeOptionContainer = styled.View`
    margin-top: 40px;
`

export const SignUpModeOption = styled.TouchableOpacity<{checked: boolean}>`
    position: relative;
    background: ${({checked}) => checked ? ({ theme }) => theme.colors.primary : '#eeeeee'};
    padding: 10px 0px 20px 0px;
    margin: 10px 0px;
    border-radius: 10px;
    padding-left: 20px;
`

export const SignUpModeOptionTitle = styled(Text)<{checked: boolean}>`
    font-weight: 400;
    letter-spacing: -0.36px;
    color: ${({checked}) => checked ? '#ffffff' : '#545454'};
`

export const SignUpModeOptionText = styled(Text)<{checked: boolean}>`
    font-weight: 400;
    letter-spacing: -0.23px;
    padding-right: 20px;
    color: ${({checked}) => checked ? '#ffffff' : '#545454'};
`
export const SignUpModeOptionCheck = styled(View)<{checked: boolean}>`
    position: absolute;
    background: ${({checked}) => checked ? '#ffffff' : 'transparent'};
    overflow: hidden;
    border-width: 2px;
    border-radius: 20px;
    right: 10px;
    border-color: ${({checked}) => checked ? ({ theme }) => theme.colors.primary : '#d5d5d5'};
    right: 10px;
    top: 20px;
    width: 35px;
    height: 35px;
    justify-content: center;
    align-items: center;
`