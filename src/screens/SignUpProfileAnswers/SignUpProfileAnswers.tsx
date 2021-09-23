import React, { useEffect } from 'react'
import { useState } from 'react'
import ProfileAnswers from '../../components/ProfileAnswers'
import SignUpTemplate from '../../templates/SignUpTemplate'
import { SignUpProfileAnswersProps } from './SignUpProfileAnswers.props'
import { SignUpProfileAnswersContainer } from './SignUpProfileAnswers.styled'
import { REQUIRED_ANSWERS_QUANTITY } from '../../constants/answer'
import { UpsertUserQuoteRequest } from '../../api/user-quote'
import { useUserQuoteContext } from '../../contexts/user-quote'

const SignUpProfileAnswersScreen = ({
  navigation,
}: SignUpProfileAnswersProps) => {
  const [disabled, setDisabled] = useState<boolean>(true)
  const [quotes, setQuotes] = useState<UpsertUserQuoteRequest[]>([])
  const { upsertUserQuotes, loadingUpsertUserQuotes } = useUserQuoteContext()

  console.log(`quotes`, quotes)
  useEffect(() => {
    (async () => {
      if (quotes.length === REQUIRED_ANSWERS_QUANTITY) {
        await upsertUserQuotes(quotes)
      }
    })()
    setDisabled(quotes.length === REQUIRED_ANSWERS_QUANTITY ? false : true)
  }, [quotes])

  return (
    <SignUpTemplate
      title="Write your profile answers"
      disabled={disabled}
      loading={loadingUpsertUserQuotes}
      onNextPress={() => navigation.navigate('SIGN_UP_MODE_SCREEN')}>
      <SignUpProfileAnswersContainer>
        <ProfileAnswers onUserQuotesChange={quotes => setQuotes(quotes)} />
      </SignUpProfileAnswersContainer>
    </SignUpTemplate>
  )
}

export default SignUpProfileAnswersScreen
