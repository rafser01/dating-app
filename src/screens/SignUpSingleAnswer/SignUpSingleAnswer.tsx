import React from 'react'
import { useState, useEffect } from 'react'
import { useMutation } from 'react-query'

import { updateUserProfile } from '../../fetchers/users'
import { TUserUpdateRequest, TUser } from '../../fetchers/users.types'

import ProgressBar from '../../components/ProgressBar'
import SignUpTemplate from '../../templates/SignUpTemplate'
import { SignUpSingleAnswerVersion } from './SignUpSingleAnswerProps.props'

import { translate } from '../../i18n'
// import { ampli } from '../../ampli'
import { useDispatch } from 'react-redux'
import { AppDispatch, setUser } from '../../store'
import Input from '../../components/Input'
import { StyleSheet, View } from 'react-native'
import { IS_BIG_SCREEN } from '../../constants/breakpoint'
import { TxKeyPath } from '../../i18n/i18n'
import Checkbox from '../../components/Checkbox'
import { onboardingProgress } from '../../service/helper'

const styles = StyleSheet.create({
  inputStyle: {
    fontSize: IS_BIG_SCREEN ? 38 : 34,
  },
  checkboxContainerStyle: {
    marginTop: 24,
  },
})

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const SignUpSingleAnswerScreen = ({ navigation, route }: any) => {
  const version = route.params ? route.params.version : 0

  const enumCount = Object.keys(SignUpSingleAnswerVersion).length / 2 // Divide by 2 to exclude reverse mapping keys

  let nextPage = 'SIGN' // TODO: change this to be the education page
  const nextVersion = version + 1
  if (nextVersion < enumCount) {
    nextPage = 'SIGN_UP_SINGLE_ANSWER_SCREEN'
  }

  const [disabled] = useState(false)
  const [value, setValue] = useState('')
  const [progress, setProgress] = useState(
    onboardingProgress('SIGN_UP_SINGLE_ANSWER', false)
  )
  const [visibleOnProfile, setVisibleOnProfile] = useState(true)
  const dispatch = useDispatch<AppDispatch>()
  const {
    mutate: mutateUpdateUserProfile,
    isLoading: loadingUpdateUserProfile,
  } = useMutation(
    (body: TUserUpdateRequest) =>
      updateUserProfile({
        ...body,
        pending_signup_step: nextPage,
      }),
    {
      onSuccess: (response: TUser) => {
        dispatch(setUser(response))
        // ampli.identify(undefined, { height: selectedHeight })
        //TODO: change over to identifying the right properties

        navigation.navigate(response.pending_signup_step || nextPage, {
          version: nextVersion,
        })
      },
    }
  )

  useEffect(() => {
    setProgress(onboardingProgress('SIGN_UP_SINGLE_ANSWER', true, version))
    setValue('')
    setVisibleOnProfile(false)
  }, [version])

  const handleNext = async () => {
    let payload = {}

    if (version == SignUpSingleAnswerVersion.WORK) {
      payload = {
        occupation: value,
        occupation_visible: visibleOnProfile,
      }
    } else if (version == SignUpSingleAnswerVersion.JOB_TITLE) {
      payload = {
        job_title: value,
        job_title_visible: visibleOnProfile,
      }
    } else if (version == SignUpSingleAnswerVersion.SCHOOL) {
      payload = {
        school: value,
        school_visible: visibleOnProfile,
      }
    }

    await mutateUpdateUserProfile(payload)
  }

  let question: TxKeyPath = 'signupSingleAnswer.whereDoYouWork'
  let hint: TxKeyPath = 'signupSingleAnswer.addWorkplace'
  if (version == SignUpSingleAnswerVersion.WORK) {
    question = 'signupSingleAnswer.whereDoYouWork'
    hint = 'signupSingleAnswer.addWorkplace'
  } else if (version == SignUpSingleAnswerVersion.JOB_TITLE) {
    question = 'signupSingleAnswer.whatsYourJobTitle'
    hint = 'signupSingleAnswer.addJobTitle'
  } else if (version == SignUpSingleAnswerVersion.SCHOOL) {
    question = 'signupSingleAnswer.whereDidYouGoToSchool'
    hint = 'signupSingleAnswer.addSchool'
  }

  return (
    <>
      <SignUpTemplate
        title={translate(question)}
        disabled={disabled}
        loading={loadingUpdateUserProfile}
        onNextPress={handleNext}
        closeIcon={false}>
        <Input
          value={value}
          onChangeText={(val: string) => {
            setValue(val)
          }}
          style={styles.inputStyle}
          placeholder={translate(hint)}
          autoFocus
        />

        <View style={styles.checkboxContainerStyle}>
          <Checkbox
            title={translate('signupSingleAnswer.visibleOnProfile')}
            checked={visibleOnProfile}
            onCheckChange={(checked) => setVisibleOnProfile(checked)}
          />
        </View>
      </SignUpTemplate>

      <ProgressBar progress={progress} />
    </>
  )
}

export default SignUpSingleAnswerScreen
