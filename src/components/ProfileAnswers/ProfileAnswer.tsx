import React from 'react'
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
import { IconButton } from 'react-native-paper'
import { theme } from '../../theme'
import XIcon from '../../assets/icons/x-icon.png'
import { Pressable } from 'react-native'

type Props = {
  onRemoveAnswer: (orderIndex: number) => void
  onAddAnswer: (orderIndex: number) => void
  quote: ProfileAnswersQuote
}

const ProfileAnswer = ({ onRemoveAnswer, onAddAnswer, quote }: Props) => {
  return (
    <ProfileAnswersRow
      valid={!!quote.prompt && quote.prompt.text !== '' && quote.quote !== ''}>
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
            <Pressable onPress={() => onRemoveAnswer(quote.order_index)}>
              <EditButton source={XIcon} />
            </Pressable>
          </ProfileAnswersButtonContainer>
        ) : (
          <ProfileAnswersButtonContainer>
            <ProfileAnswersButton
              icon="plus-thick"
              color={theme.colors.white}
              size={16}
              onPress={() => onAddAnswer(quote.order_index)}
            />
          </ProfileAnswersButtonContainer>
        )}
      </ProfileAnswersRowButtonRound>
    </ProfileAnswersRow>
  )
}

export default ProfileAnswer
