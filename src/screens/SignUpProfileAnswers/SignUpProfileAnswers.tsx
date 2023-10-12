import React, { useEffect } from 'react'
import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from 'react-query'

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

import ProgressBar from '../../components/ProgressBar'

import { AppEventsLogger } from 'react-native-fbsdk-next'
import { translate } from '../../i18n'
import { ampli } from '../../ampli'
import { useDispatch } from 'react-redux'
import { AppDispatch, setUser } from '../../store'
import { addAuthBreadCrumbs } from '../../utils/sentry'

const SignUpProfileAnswersScreen = ({
  navigation,
}: SignUpProfileAnswersProps) => {
  const queryClient = useQueryClient()
  const [progress, setProgress] = useState(6)

  const { data: user } = useQuery<TUser, Error>({
    queryKey: ['Me'],
    queryFn: () => getMe(),
  })

  const { data: userQuotesData } = useQuery<TUserQuote[], Error>(
    [`UserQuotes${user?.id}`],
    () => getUserQuotes(user?.id)
  )
  const userQuotes = userQuotesData || []
  const dispatch = useDispatch<AppDispatch>()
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
        ampli.fillAllPrompts()
        dispatch(setUser(response))
        AppEventsLogger.logEvent('Finish Signup')
        navigation.navigate(
          response.pending_signup_step || 'SIGN_UP_WELCOME_SCREEN'
        )
      },
    }
  )

  const { mutate: mutateUpsertUserQuote, isLoading: loadingUpsertUserQuote } =
    useMutation((body: TUpsertUserQuoteRequest) => upsertUserQuote(body), {
      onSuccess: async () => {
        queryClient.invalidateQueries({ queryKey: [`UserQuotes${user?.id}`] })
      },
    })

  useEffect(() => {
    if (userQuotes && progress < 7) {
      setProgress(progress + 1)
    }
  }, [userQuotes])

  const handleNext = async () => {
    await mutateUpdateUserProfile({})
    addAuthBreadCrumbs('SIGN_UP_PROFILE_ANSWERS_SCREEN', 'click', 'NEXT')
  }

  return (
    <>
      <SignUpTemplate
        title={translate('signupProfileAnswers.writeProfileAnswer')}
        disabled={userQuotes.length < REQUIRED_ANSWERS_QUANTITY}
        loading={loadingUpsertUserQuote || loadingUpdateUserProfile}
        onNextPress={handleNext}>
        <SignUpProfileAnswersContainer testID="testSignupProfileAnswersContainer">
          <ProfileAnswers
            answers={userQuotes}
            onUserQuotesChange={async (quote: TUpsertUserQuoteRequest) => {
              await mutateUpsertUserQuote(quote)
              addAuthBreadCrumbs(
                'SIGN_UP_PROFILE_ANSWERS_SCREEN',
                'input',
                'Fill Prompts',
                { input: quote?.quote }
              )
            }}
          />
        </SignUpProfileAnswersContainer>
      </SignUpTemplate>

      <ProgressBar progress={progress} />
    </>
  )
}

export default SignUpProfileAnswersScreen
