import React, { useEffect } from 'react'
import { useState } from 'react'
import ProfileAnswers from '../../components/ProfileAnswers'
import SignUpTemplate from '../../templates/SignUpTemplate'
import { SignUpProfileAnswersProps } from './SignUpProfileAnswers.props'
import { SignUpProfileAnswersContainer } from './SignUpProfileAnswers.styled'
import { REQUIRED_ANSWERS_QUANTITY } from '../../constants/answer'
import { UpsertUserQuoteRequest } from '../../api/user-quote'
import { useUserQuoteContext } from '../../contexts/user-quote'
// import { View } from 'react-native'
// import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants/layout'
import { useAuthContext } from '../../contexts/auth'
import { useUserContext } from '../../contexts/user'
import ProgressBar from '../../components/ProgressBar'

const SignUpProfileAnswersScreen = ({
  navigation,
}: SignUpProfileAnswersProps) => {
  const [disabled, setDisabled] = useState<boolean>(true)
  const [quotes, setQuotes] = useState<UpsertUserQuoteRequest[]>([])
  const { upsertUserQuotes, loadingUpsertUserQuotes } = useUserQuoteContext()
  const [progress, setProgress] = useState(6)
  const { setInCompletedSession } = useAuthContext()
  const { updateUserProfile } = useUserContext()

  useEffect(() => {
    if (quotes && progress < 7) {
      setProgress(progress + 1)
    }
  }, [quotes])

  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-extra-semi
    ;(async () => {
      if (quotes.length === REQUIRED_ANSWERS_QUANTITY) {
        await upsertUserQuotes(quotes)
      }
    })()
    setDisabled(quotes.length === REQUIRED_ANSWERS_QUANTITY ? false : true)
  }, [quotes])

  const handleNext = async () => {
    await updateUserProfile({
      // pending_signup_step: 'SIGN_UP_WELCOME_SCREEN',
    }).then(async () => {
      setInCompletedSession('SIGN_UP_WELCOME_SCREEN')
      navigation.navigate('SIGN_UP_WELCOME_SCREEN')
    })
  }

  return (
    <>
      <SignUpTemplate
        title="Write your profile answers"
        disabled={disabled}
        loading={loadingUpsertUserQuotes}
        onNextPress={handleNext}>
        <SignUpProfileAnswersContainer>
          <ProfileAnswers onUserQuotesChange={(quotes) => setQuotes(quotes)} />
        </SignUpProfileAnswersContainer>
      </SignUpTemplate>

      <ProgressBar progress={progress} />
    </>
  )
}

export default SignUpProfileAnswersScreen
