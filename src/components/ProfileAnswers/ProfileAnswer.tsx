import React, { useRef } from 'react'
import {
  ProfileAnswersRow,
  ProfileAnswersRowText,
  ProfileAnswersRowButtonRound,
  ProfileAnswersButton,
  ProfileAnswersButtonContainer,
  ProfileAnswersRowTextPrompt,
  EditButton,
} from './ProfileAnswers.styled'

import { ProfileAnswersQuote } from './ProfileAnswers.props'
import { theme } from '../../theme'
import XIcon from '../../assets/icons/x-icon.png'
import { Pressable } from 'react-native'
import ActionSheet from 'react-native-actionsheet'

type Props = {
  onRemoveAnswer: (orderIndex: number) => void
  onAddAnswer: (orderIndex: number) => void
  quote: ProfileAnswersQuote
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setShowModal: any
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  mode: any
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setMode: any
}

const ProfileAnswer = ({
  // onRemoveAnswer,
  onAddAnswer,
  quote,
  setShowModal,
  // mode,
  setMode,
}: Props) => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const actionSheet: any = useRef()
  const isValid = quote && quote.prompt && quote.prompt.text !== ''
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const optionArray1: any = ['Add', 'Cancel']
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const optionArray2: any = ['Replace', 'Cancel']

  const showActionSheet = () => {
    actionSheet?.current.show()
  }

  // const onRemovePromptPressed = () => {
  //   onRemoveAnswer(quote.order_index)
  // }

  const onPromptPressed = () => {
    if (!isValid) {
      onAddPromptPressed()
    } else {
      onUpdatePromptPressed()
    }
  }
  const onAddPromptPressed = () => {
    onAddAnswer(quote.order_index)
  }

  const onUpdatePromptPressed = () => {
    setMode('answer')
    setShowModal(true)
  }

  return (
    <Pressable onPress={showActionSheet}>
      <ProfileAnswersRow
        valid={
          !!quote.prompt && quote.prompt.text !== '' && quote.quote !== ''
        }>
        <ProfileAnswersRowText
          font="system"
          isItalic={!!quote.prompt && quote.prompt.text === ''}
          valid={!!quote.prompt && quote.prompt.text !== ''}>
          {quote && quote.prompt && quote.prompt.text !== ''
            ? quote.prompt && quote.prompt.text + '...'
            : 'Select a Prompt'}
        </ProfileAnswersRowText>
        <ProfileAnswersRowTextPrompt
          font="system"
          valid={!!quote.prompt && quote.prompt.text !== ''}
          isItalic={
            quote && quote.prompt && quote.prompt.text !== '' ? false : true
          }>
          {quote && quote.quote !== ''
            ? quote.quote
            : 'And write your own answer'}
        </ProfileAnswersRowTextPrompt>
        <ProfileAnswersRowButtonRound
          valid={!!quote.prompt && quote.prompt.text !== ''}>
          {quote && quote.prompt && quote.prompt.text !== '' ? (
            <ProfileAnswersButtonContainer style={{}}>
              <Pressable onPress={showActionSheet}>
                <EditButton source={XIcon} />
              </Pressable>
            </ProfileAnswersButtonContainer>
          ) : (
            <ProfileAnswersButtonContainer>
              <ProfileAnswersButton
                icon="plus-thick"
                color={theme.colors.white}
                size={16}
                onPress={showActionSheet}
              />
            </ProfileAnswersButtonContainer>
          )}
        </ProfileAnswersRowButtonRound>

        <ActionSheet
          ref={actionSheet}
          title={
            !isValid
              ? 'Would you like to add your profile prompt'
              : 'Would you like to update your profile prompt'
          }
          options={!isValid ? optionArray1 : optionArray2}
          cancelButtonIndex={1}
          tintColor="#000"
          onPress={(index) => {
            if (index === 0) {
              onPromptPressed()
            } else {
              return
            }
          }}
        />
      </ProfileAnswersRow>
    </Pressable>
  )
}

export default ProfileAnswer
