import React, { useEffect } from 'react'
import { useState } from 'react'

import { ProfileAnswersProps } from './ProfileAnswers.props'
import { TProfileAnswersQuote } from '../../fetchers/user_quotes.types'
import ProfileAnswer from './ProfileAnswer'
import { ProfileAnswersQuote } from './ProfileAnswers.styled'
import Text from '../Text'

const emptyUserQuote = (orderIndex: number): TProfileAnswersQuote => ({
  order_index: orderIndex,
  quote: '',
  prompt: null,
  remote: false,
})

const ProfileAnswers = ({
  showRequired = true,
  answers = [],
  onUserQuotesChange,
  onDisabled,
  quotesQuantity = 3,
}: ProfileAnswersProps) => {
  const [userAnswers, setUserAnswers] = useState<TProfileAnswersQuote[]>([])

  useEffect(() => {
    if (answers) {
      setUserAnswers(answers)
    }
  }, [answers])

  useEffect(() => {
    if (onDisabled && userAnswers) {
      const nonQuotes: TProfileAnswersQuote[] = []
      userAnswers.map((quote) => {
        if (!quote.prompt) nonQuotes.push(quote)
      })
      if (nonQuotes.length > 0) {
        onDisabled(true)
      } else {
        onDisabled(false)
      }
    }
  }, [onDisabled, userAnswers])

  const handleAddOrUpdateAnswer = (answer: TProfileAnswersQuote) => {
    if (onUserQuotesChange) {
      onUserQuotesChange({
        prompt_id: answer.prompt ? answer.prompt.id : '',
        quote: answer.quote,
        order_index: answer.order_index,
      })
    }
  }

  const answersToDisplay = []
  for (let i = 0; i < quotesQuantity; i++) {
    const answer =
      answers.find((answer) => answer.order_index === i) || emptyUserQuote(i)
    answersToDisplay.push(
      <ProfileAnswer
        key={i}
        onAddOrUpdateAnswer={handleAddOrUpdateAnswer}
        answer={answer}
        answersCount={answers.length}
      />
    )
  }

  return (
    <>
      {answersToDisplay}
      {showRequired && (
        <Text
          font="poppins-medium"
          color="paragraph"
          weight="600"
          size={13}>{`${quotesQuantity} answers required`}</Text>
      )}
    </>
  )
}

export default ProfileAnswers
