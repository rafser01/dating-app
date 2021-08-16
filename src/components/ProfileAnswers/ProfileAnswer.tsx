import React from 'react'
import {
  ProfileAnswersRow,
  ProfileAnswersRowText,
  ProfileAnswersRowButtonRound,
  ProfileAnswersButton,
  ProfileAnswersButtonContainer,
} from './ProfileAnswers.styled'

import { ProfileAnswersQuote } from './ProfileAnswers.props'
import { IconButton } from 'react-native-paper'
import { theme } from '../../theme'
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
          ? quote.prompt && quote.prompt.text
          : 'Select a Prompt'}
      </ProfileAnswersRowText>
      <ProfileAnswersRowText
        font="system"
        isItalic={
          quote && quote.prompt && quote.prompt.text !== '' ? false : true
        }>
        {quote && quote.quote !== ''
          ? quote.quote
          : 'And write your own answer'}
      </ProfileAnswersRowText>
      <ProfileAnswersRowButtonRound
        valid={!!quote.prompt && quote.prompt.text !== ''}>
        {quote && quote.prompt && quote.prompt.text !== '' ? (
          <ProfileAnswersButtonContainer
            style={{
              shadowColor: '#000',
              shadowOffset: {
                width: 0,
                height: 1,
              },
              shadowOpacity: 0.125,
              shadowRadius: 2.5,
              elevation: 2,
            }}>
            <IconButton
              icon="close-thick"
              size={16}
              onPress={() => onRemoveAnswer(quote.order_index)}
            />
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
