import React from 'react'
import { useState, useEffect } from 'react'
import { useMutation } from 'react-query'

import { updateUserProfile } from '../../fetchers/users'
import { TUserUpdateRequest, TUser } from '../../fetchers/users.types'

import ProgressBar from '../../components/ProgressBar'
import SignUpTemplate from '../../templates/SignUpTemplate'
import { SignUpOptionsListVersion } from './SignUpOptionsListProps.props'
import { RadioButton } from 'react-native-paper'

import { translate } from '../../i18n'
// import { ampli } from '../../ampli'
import { useDispatch } from 'react-redux'
import { AppDispatch, setUser } from '../../store'
import { StyleSheet, View, Text } from 'react-native'
import { TxKeyPath } from '../../i18n/i18n'
import Checkbox from '../../components/Checkbox'
import { onboardingProgress } from '../../service/helper'
import { SignUpWelcomeVersion } from '../SignUpWelcomeScreen'

const styles = StyleSheet.create({
  optionsContainerStyle: {},
  visibilityCheckboxContainerStyle: {
    marginTop: 16,
  },
})

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const SignUpOptionsListScreen = ({ navigation, route }: any) => {
  const version = route.params ? route.params.version : 0

  const enumCount = Object.keys(SignUpOptionsListVersion).length / 2 // Divide by 2 to exclude reverse mapping keys

  let nextPage = 'SIGN_UP_OPTIONS_LIST_SCREEN'
  let nextVersion = version + 1
  if (nextVersion >= enumCount) {
    nextVersion = SignUpWelcomeVersion.PROFILES_WITH_PERSONALITY
    nextPage = 'SIGN_UP_NEW_WELCOME_SCREEN'
  }

  const [disabled] = useState(false)
  const [value, setValue] = useState('')
  const [values, setValues] = useState<string[]>([])
  const [showHiddenOnProfileTip, setShowHiddenOnProfileTip] = useState(true)
  const [showVisibleOnProfileOption, setShowVisibleOnProfileOption] =
    useState(false)
  const [singleChoice, setSingleChoice] = useState(true)
  const [progress, setProgress] = useState(
    onboardingProgress('SIGN_UP_OPTIONS_LIST_SCREEN', false, version)
  )
  const [question, setQuestion] = useState<TxKeyPath>('')
  const [options, setOptions] = useState<TxKeyPath[]>([])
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
      // onError: error => alert(error),
      onSuccess: (response: TUser) => {
        dispatch(setUser(response))
        // ampli.identify(undefined, { height: selectedHeight })
        //TODO: change over to identifying the right properties

        alert('nextPage=' + nextPage)
        alert('nextVersion=' + nextVersion)

        navigation.navigate(response.pending_signup_step || nextPage, {
          version: nextVersion,
        })
      },
    }
  )

  useEffect(() => {
    setProgress(
      onboardingProgress('SIGN_UP_OPTIONS_LIST_SCREEN', true, version)
    )
    setValue('')
    setVisibleOnProfile(false)
  }, [version])

  const handleNext = async () => {
    let payload = {}

    if (version == SignUpOptionsListVersion.HIGHEST_EDUCATION_LEVEL) {
      payload = {
        education_level: value,
      }
    } else if (version == SignUpOptionsListVersion.MASS_ATTENDANCE) {
      payload = {
        go_to_mass: value,
        go_to_mass_visible: visibleOnProfile,
      }
    } else if (version == SignUpOptionsListVersion.CHURCH_TEACHINGS) {
      payload = {
        church_teaching_visible: visibleOnProfile,
        church_teaching_gods_one_church:
          value == translate('signupOptionsList.catholicChurchGodsOneChurch'),
        church_teaching_christ_in_eucharist:
          value == translate('signupOptionsList.churchPresentEucharist'),
        church_teaching_contraception_wrong:
          value == translate('signupOptionsList.contraceptionAbortionWrong'),
        church_teaching_sex_before_marriage_wrong:
          value == translate('signupOptionsList.sexBeforeMarriage'),
        church_teaching_help_the_poor:
          value == translate('signupOptionsList.mustHelpPoor'),
        church_teaching_workers_rights_respected:
          value == translate('signupOptionsList.rightsOfWorkers'),
      }
    } else if (version == SignUpOptionsListVersion.DATING_INTENTIONS) {
      const getApiEnum = (label: string) => {
        switch (label) {
          case translate('signupOptionsList.marriageSoonish'):
            return 'MARRIAGE_SOONISH'
          case translate('signupOptionsList.marriageNotInRush'):
            return 'MARRIAGE_NOT_IN_A_RUSH'
          case translate('signupOptionsList.longTermCommitted'):
            return 'LONG_TERM_RELATIONSHIP'
          case translate('signupOptionsList.casualDatesFun'):
            return 'CASUAL_DATES'
          case translate('signupOptionsList.figuringOutDatingGoals'):
            return 'FIGURING_IT_OUT'
          case translate('signupOptionsList.preferNotToSay'):
            return 'PREFER_NOT_TO_SAY'
        }
      }

      payload = {
        dating_intentions: getApiEnum(value),
        dating_intentions_visible: visibleOnProfile,
      }
    }

    alert(JSON.stringify(payload))

    await mutateUpdateUserProfile(payload)
  }

  useEffect(() => {
    let currentQuestion: TxKeyPath =
      'signupOptionsList.whatsHighestEducationLevel'
    let currentOptions: TxKeyPath[] = []
    if (version == SignUpOptionsListVersion.HIGHEST_EDUCATION_LEVEL) {
      currentQuestion = 'signupOptionsList.whatsHighestEducationLevel'
      currentOptions = [
        'signupOptionsList.highSchool',
        'signupOptionsList.undergrad',
        'signupOptionsList.postgrad',
        'signupOptionsList.preferNotToSay',
      ]
      setSingleChoice(true)
      setShowHiddenOnProfileTip(true)
      setShowVisibleOnProfileOption(false)
    } else if (version == SignUpOptionsListVersion.MASS_ATTENDANCE) {
      currentQuestion = 'signupOptionsList.howOftenGoToMass'
      currentOptions = [
        'signupOptionsList.daily',
        'signupOptionsList.weekly',
        'signupOptionsList.everyNowAndThen',
        'signupOptionsList.majorHolidays',
        'signupOptionsList.notPracticing',
        'signupOptionsList.notCatholic',
      ]
      setSingleChoice(true)
      setShowHiddenOnProfileTip(false)
      setShowVisibleOnProfileOption(true)
    } else if (version == SignUpOptionsListVersion.CHURCH_TEACHINGS) {
      currentQuestion = 'signupOptionsList.doYouAcceptChurchTeachings'
      currentOptions = [
        'signupOptionsList.catholicChurchGodsOneChurch',
        'signupOptionsList.churchPresentEucharist',
        'signupOptionsList.contraceptionAbortionWrong',
        'signupOptionsList.sexBeforeMarriage',
        'signupOptionsList.mustHelpPoor',
        'signupOptionsList.rightsOfWorkers',
        'signupOptionsList.noneOfTheAbove',
      ]
      setSingleChoice(false)
      setShowHiddenOnProfileTip(false)
      setShowVisibleOnProfileOption(true)
    } else if (version == SignUpOptionsListVersion.DATING_INTENTIONS) {
      currentQuestion = 'signupOptionsList.whatAreDatingIntentions'
      currentOptions = [
        'signupOptionsList.marriageSoonish',
        'signupOptionsList.marriageNotInRush',
        'signupOptionsList.longTermCommitted',
        'signupOptionsList.casualDatesFun',
        'signupOptionsList.figuringOutDatingGoals',
        'signupOptionsList.preferNotToSay',
      ]
      setSingleChoice(true)
      setShowHiddenOnProfileTip(false)
      setShowVisibleOnProfileOption(true)
    }

    setQuestion(currentQuestion)
    setOptions(currentOptions)
  }, [version])

  return (
    <>
      <SignUpTemplate
        title={translate(question)}
        disabled={disabled}
        loading={loadingUpdateUserProfile}
        onNextPress={handleNext}
        closeIcon={false}>
        <View style={styles.optionsContainerStyle}>
          {singleChoice ? (
            <RadioButton.Group
              onValueChange={(value) => setValue(value)}
              value={value}>
              {options.map((o) => {
                return (
                  <>
                    <RadioButton.Item
                      key={o}
                      label={translate(o)}
                      value={translate(o)}
                    />
                  </>
                )
              })}
            </RadioButton.Group>
          ) : (
            options.map((o) => {
              return (
                <Checkbox
                  key={o}
                  title={translate(o)}
                  checked={values.indexOf(o) != -1}
                  onCheckChange={(checked) => {
                    if (checked) {
                      const clone = [...values]
                      if (clone.indexOf(o) == -1) {
                        clone.push(o)
                        setValues(clone)
                      }
                    } else {
                      const clone = [...values]
                      setValues(clone.filter((i) => i != o))
                    }
                  }}
                />
              )
            })
          )}

          {showHiddenOnProfileTip && (
            <Text>Always visible on your profile</Text>
          )}

          {showVisibleOnProfileOption && (
            <View style={styles.visibilityCheckboxContainerStyle}>
              <Checkbox
                title={translate('signupSingleAnswer.visibleOnProfile')}
                checked={visibleOnProfile}
                onCheckChange={(checked) => setVisibleOnProfile(checked)}
              />
            </View>
          )}
        </View>
      </SignUpTemplate>

      <ProgressBar progress={progress} />
    </>
  )
}

export default SignUpOptionsListScreen
