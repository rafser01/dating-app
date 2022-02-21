import React, { useEffect } from 'react'
import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from 'react-query'
import * as Amplitude from 'expo-analytics-amplitude'

import { updateUserProfile, getMe } from '../../fetchers/users'
import { TUserUpdateRequest, TUser } from '../../fetchers/users.types'
import { upsertUserQuote, getUserQuotes } from '../../fetchers/user_quotes'
import {
  TUpsertUserQuoteRequest,
  TUserQuote,
} from '../../fetchers/user_quotes.types'
import ProfileAnswers from '../../components/ProfileAnswers'
import SignUpTemplate from '../../templates/SignUpTemplate'
import { SignUpProfileAnswersProps } from './SignUpProfileAnswers.props'
import { SignUpProfileAnswersContainer } from './SignUpProfileAnswers.styled'
import { REQUIRED_ANSWERS_QUANTITY } from '../../constants/answer'
import messageHandler from '../../utils/message-handler'

import ProgressBar from '../../components/ProgressBar'
import { AMPLITUDE_FILL_ALL_PROMPTS } from '../../constants/amplitude'

const SignUpProfileAnswersScreen = ({
  navigation,
}: SignUpProfileAnswersProps) => {
  const queryClient = useQueryClient()
  const [progress, setProgress] = useState(6)

  const { data: user } = useQuery<TUser, Error>(['Me'], () => getMe())

  const { data: userQuotesData } = useQuery<TUserQuote[], Error>(
    ['UserQuotes'],
    () => getUserQuotes(user?.id)
  )
  const userQuotes = userQuotesData || []

  const {
    mutate: mutateUpdateUserProfile,
    isLoading: loadingUpdateUserProfile,
  } = useMutation(
    (body: TUserUpdateRequest) =>
      updateUserProfile({
        ...body,
        pending_signup_step: 'SIGN_UP_WELCOME_SCREEN',
      }),
    {
      onSuccess: (response: TUser) => {
        Amplitude.logEventAsync(AMPLITUDE_FILL_ALL_PROMPTS)
        navigation.navigate(
          response.pending_signup_step || 'SIGN_UP_WELCOME_SCREEN'
        )
      },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      onError: (err: any) => {
        messageHandler.danger(JSON.stringify(err.response.data), false)
      },
    }
  )

  const { mutate: mutateUpsertUserQuote, isLoading: loadingUpsertUserQuote } =
    useMutation((body: TUpsertUserQuoteRequest) => upsertUserQuote(body), {
      onSuccess: async () => {
        queryClient.invalidateQueries(['UserQuotes'])
      },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      onError: (err: any) => {
        messageHandler.danger(JSON.stringify(err.response.data), false)
      },
    })

  useEffect(() => {
    if (userQuotes && progress < 7) {
      setProgress(progress + 1)
    }
  }, [userQuotes])

  const handleNext = async () => {
    await mutateUpdateUserProfile({})
  }

  return (
    <>
      <SignUpTemplate
        title="Write your profile answers"
        disabled={userQuotes.length < REQUIRED_ANSWERS_QUANTITY}
        loading={loadingUpsertUserQuote || loadingUpdateUserProfile}
        onNextPress={handleNext}>
        <SignUpProfileAnswersContainer>
          <ProfileAnswers
            isSignUp={true}
            answers={userQuotes}
            onUserQuotesChange={async (quote: TUpsertUserQuoteRequest) => {
              await mutateUpsertUserQuote(quote)
            }}
          />
        </SignUpProfileAnswersContainer>
      </SignUpTemplate>

      <ProgressBar progress={progress} />
    </>
  )
}

export default SignUpProfileAnswersScreen
