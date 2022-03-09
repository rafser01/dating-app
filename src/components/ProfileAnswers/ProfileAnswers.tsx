import React, { useEffect } from 'react'
import { useState } from 'react'
import { SafeAreaView } from 'react-native'

import { ProfileAnswersProps } from './ProfileAnswers.props'
import { TProfileAnswersQuote } from '../../fetchers/user_quotes.types'
import Text from '../../components/Text'
import ProfileAnswer from './ProfileAnswer'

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
  isSignUp,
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
      console.log('lenght: ', answer)
      // if(answer?.remote === false){
      //   onUserQuotesChange({
      //     prompt_id: answer.prompt ? answer.prompt.id : '',
      //     quote: answer.quote,
      //     order_index: answer.order_index,
      //   })
      // }else{
      //   onUserQuotesChange({
      //     prompt_id: answer.prompt ? answer.prompt.id : '',
      //     quote: answer.quote,
      //     order_index: answer.order_index,
      //   })
      // }
      onUserQuotesChange({
        prompt_id: answer.prompt ? answer.prompt.id : '',
        quote: answer.quote,
        order_index: answer.order_index,
      })
    }
  }

  const handleRemoveAnswer = (answer: TProfileAnswersQuote) => {
    console.log(answer)
    // TODO develop me
  }

  return (
    <SafeAreaView>
      {answers.map((answer, i) => (
        <ProfileAnswer
          key={i}
          onAddOrUpdateAnswer={handleAddOrUpdateAnswer}
          onRemoveAnswer={handleRemoveAnswer}
          answer={answer}
        />
      ))}
      {quotesQuantity > answers.length &&
        [...Array(quotesQuantity - answers.length).keys()].map((index) => (
          <ProfileAnswer
            isSignUp={isSignUp}
            key={answers.length + index}
            onAddOrUpdateAnswer={handleAddOrUpdateAnswer}
            onRemoveAnswer={handleRemoveAnswer}
            answer={emptyUserQuote(answers.length + index)}
          />
        ))}
      {showRequired && (
        <Text
          color="paragraph"
          style={{
            marginLeft: 5,
          }}>{`${quotesQuantity} required`}</Text>
      )}
    </SafeAreaView>
  )
}

export default ProfileAnswers
