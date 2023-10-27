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

import { TxKeyPath } from '../../i18n/i18n'

// import { onboardingProgress } from '../../service/helper'
import { Box } from '../../components/Box'
import { EditProfileCheckboxVisibility } from '../../components/EditProfileComponents/EditProfileCheckboxVisibility'
import { EditProfileTextInput } from '../../components/EditProfileComponents/EditProfileTextInput'
import { ampli } from '../../ampli'
import { addAuthBreadCrumbs } from '../../utils/sentry'
import { dynamicCSS } from '../../utils/styleUtils'
import { MORE_INFO } from '../../components/ProgressBar/ProgressBar.type'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const SignUpSingleAnswerScreen = ({ navigation, route }: any) => {
  const version = route.params?.version | 0
  const type: 'sign_up' | 'edit' = route.params?.typeOfEdit
  const enumCount = Object.keys(SignUpSingleAnswerVersion).length / 2 // Divide by 2 to exclude reverse mapping keys

  let nextPage = 'SIGN_UP_SINGLE_ANSWER_SCREEN'
  let nextVersion = version + 1
  if (nextVersion >= enumCount) {
    nextVersion = 0
    nextPage = 'SIGN_UP_OPTIONS_LIST_SCREEN'
  }

  const [disabled] = useState(false)
  const [value, setValue] = useState('')
  // const [progress, setProgress] = useState(
  //   onboardingProgress('SIGN_UP_SINGLE_ANSWER', false)
  // )
  const getDefaultVisibility = () => {
    if (type == 'sign_up') {
      return true
    } else if (type == 'edit') {
      // TODO: this is temporary. On edit we don't return this component. So remove else if block and test it
      return false
    }
  }
  const [visibleOnProfile, setVisibleOnProfile] = useState(
    getDefaultVisibility()
  )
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
        if (route?.params?.typeOfEdit == 'sign_up') {
          setVisibleOnProfile(true)
        }
        navigation.navigate(response.pending_signup_step || nextPage, {
          version: nextVersion,
          typeOfEdit: route?.params?.typeOfEdit,
        })
      },
    }
  )

  useEffect(() => {
    // setProgress(onboardingProgress('SIGN_UP_SINGLE_ANSWER', true, version))
    setValue('')
    // setVisibleOnProfile(false)
  }, [version])

  const handleNext = async () => {
    let payload = {}

    if (version == SignUpSingleAnswerVersion.WORK) {
      payload = {
        occupation: value,
        occupation_visible: visibleOnProfile,
      }
      ampli.fillOccupation({ occupation: value })
      addAuthBreadCrumbs(
        'SIGN_UP_SINGLE_ANSWER_SCREEN',
        'input',
        'Fill Occupation',
        { input: value }
      )
    } else if (version == SignUpSingleAnswerVersion.JOB_TITLE) {
      payload = {
        job_title: value,
        job_title_visible: visibleOnProfile,
      }
      ampli.fillJobTitle({ jobTitle: value })
      addAuthBreadCrumbs(
        'SIGN_UP_SINGLE_ANSWER_SCREEN',
        'input',
        'Fill Job Title',
        { input: value }
      )
    } else if (version == SignUpSingleAnswerVersion.SCHOOL) {
      payload = {
        school: value,
        school_visible: visibleOnProfile,
      }
      ampli.fillSchool({ school: value })
      addAuthBreadCrumbs(
        'SIGN_UP_SINGLE_ANSWER_SCREEN',
        'input',
        'Fill School',
        { input: value }
      )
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
        <Box style={dynamicCSS('marginTop', '8%')}>
          <EditProfileTextInput
            inputValue={value}
            setInputValue={setValue}
            placeHolder={translate(hint)}
          />
        </Box>

        <Box style={dynamicCSS('marginTop', '20%')}>
          <EditProfileCheckboxVisibility
            onPress={() => setVisibleOnProfile(!visibleOnProfile)}
            checked={visibleOnProfile}
          />
        </Box>
      </SignUpTemplate>

      <ProgressBar step={version + MORE_INFO.WORK} type="MORE_DETAILS" />
    </>
  )
}

export default SignUpSingleAnswerScreen
