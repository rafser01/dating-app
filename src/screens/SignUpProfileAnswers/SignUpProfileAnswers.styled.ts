import styled from "styled-components/native"

export const SignUpProfileAnswersContainer = styled.View``

export const SignUpProfileAnswersRow = styled.View<{valid: boolean}>`
    position: relative;
    margin: 5px;
    padding: 20px;
    border-style: ${({valid}) => valid ? 'solid' : 'dashed'};
    border-radius: 10px;
    border-width: 1px;
    border-color: #000000;
`

export const SignUpProfileAnswersRowText = styled.Text`
    color: #bbbbbb;
`

export const SignUpProfileAnswersRowButtonRound = styled.TouchableOpacity<{valid: boolean}>`
    position: absolute;
    right: -5px;
    top: -5px;
    width: 20px;
    height: 20px;
    background-color: ${({valid}) => valid ? '#ffffff' : '#842bd7'};
    border-radius: 10px;
    justify-content: center;
`

export const SignUpProfileAnswersRowButtonRoundText = styled.Text<{valid: boolean}>`
    text-align: center;
    color: ${({valid}) => valid ? '#000000' : '#ffffff'};
    font-weight: bold;
`

export const SignUpProfileAnswersModalContainer = styled.View``

export const SignUpProfileAnswersModalHeader = styled.View`
    position: relative;
    padding: 10px;
    border-bottom-color: #bbbbbb;
    border-bottom-width: 1px;
`

export const SignUpProfileAnswersModalHeaderTitle = styled.Text`
    text-align: center;
    font-size: 20px;
    font-weight: bold;
`

export const SignUpProfileAnswersModalHeaderButton = styled.TouchableOpacity`
    position: absolute;
`
export const SignUpProfileAnswersModalHeaderRow = styled.TouchableOpacity`
    position: relative;
    margin: 5px;
    padding: 20px;
    border-bottom-width: 1px;
    border-color: #bbbbbb;
`

export const SignUpProfileAnswersModalBody = styled.View`
    position: relative;
    padding: 10px;
    margin-top: 30px;
`

export const SignUpProfileAnswersModalBodyGroupInput = styled.View`
    position: relative;
`

export const SignUpProfileAnswersModalBodyTextInput = styled.TextInput`
    padding: 15px;
    text-align-vertical: top;
    border-width: 1px;
    border-radius: 10px;
    border-color: #ebebeb;
    margin-bottom: 12px;
`