import React from 'react'
import {
  ProfileAnswersRow,
  ProfileAnswersRowText,
  ProfileAnswersRowButtonRound,
} from './ProfileAnswers.styled'
import PlusWhiteIcon from '../../assets/icons/plus-white.png'
import RemoveIcon from '../RemoveIcon/RemoveIcon'
import RoundButton from '../RoundButton'
import { ProfileAnswersQuote } from './ProfileAnswers.props'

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
        valid={
          !!quote.prompt &&
          quote.prompt.text !== '' &&
          quote.prompt &&
          quote.prompt.text !== ''
        }>
        {quote &&
        quote.prompt &&
        quote.prompt.text !== '' &&
        quote.prompt &&
        quote.prompt.text !== '' ? (
          <RemoveIcon onPress={() => onRemoveAnswer(quote.order_index)} />
        ) : (
          <RoundButton
            onPress={() => onAddAnswer(quote.order_index)}
            shadowBackground
            size={15}
            padding={6.25}
            image={PlusWhiteIcon}
            backgroundColor="primary"
          />
        )}
      </ProfileAnswersRowButtonRound>
    </ProfileAnswersRow>
  )
}

export default ProfileAnswer
