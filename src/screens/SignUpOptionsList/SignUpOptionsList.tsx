import React from 'react'
import { useState, useEffect } from 'react'
import { useMutation } from 'react-query'
import { phone } from 'phone'

import { updateUserProfile } from '../../fetchers/users'
import { TUserUpdateRequest, TUser } from '../../fetchers/users.types'

import ProgressBar from '../../components/ProgressBar'
import SignUpTemplate from '../../templates/SignUpTemplate'
import { SignUpOptionsListVersion } from './SignUpOptionsListProps.props'

import { translate } from '../../i18n'
import { useDispatch } from 'react-redux'
import { AppDispatch, RootState, setUser } from '../../store'

import { TxKeyPath } from '../../i18n/i18n'

// import { onboardingProgress } from '../../service/helper'
import { SignUpWelcomeVersion } from '../SignUpWelcomeScreen'
import { EditProfileSelectionType } from '../Settings/components/EditProfileSelectionType/EditProfileSelectionType'
import {
  CHURCH_TEACHINGS,
  DATING_INTENTIONS,
  EDUCATION_LEVELS,
  MASS_ATTENDANCE_LIST,
} from '../../constants/SettingsConstant'
import { ampli } from '../../ampli'
import { getDatingIntention } from '../../utils/SettingsUtils'
import { normalizePhone } from '../../utils/normalize-phone'
import { useSelector } from 'react-redux'
import { addAuthBreadCrumbs } from '../../utils/sentry'
import { MORE_INFO } from '../../components/ProgressBar/ProgressBar.type'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const SignUpOptionsListScreen = ({ navigation, route }: any) => {
  const source: SignUpOptionsListVersion = route.params?.source
  const { user } = useSelector((state: RootState) => state.auth)

  // const [typeOfComponent, setTypeOfComponent] = useState<
  // SignUpOptionsListVersion.HIGHEST_EDUCATION_LEVEL | SignUpOptionsListVersion.MASS_ATTENDANCE |
  // SignUpOptionsListVersion.CHURCH_TEACHINGS | SignUpOptionsListVersion.DATING_INTENTIONS
  // >(source)

  const [disabled] = useState(false)

  // const [progress] = useState(
  //   onboardingProgress('SIGN_UP_OPTIONS_LIST_SCREEN', false, source)
  // )
  const [question, setQuestion] = useState<TxKeyPath>('')
  useEffect(() => {
    if (source == SignUpOptionsListVersion.MASS_ATTENDANCE) {
      setQuestion('settings.massAttendanceHeader')
    } else if (source == SignUpOptionsListVersion.CHURCH_TEACHINGS) {
      setQuestion('settings.churchTeachingsHeader')
    } else if (source == SignUpOptionsListVersion.DATING_INTENTIONS) {
      setQuestion('settings.datingIntensionsHeader')
    } else {
      setQuestion('settings.educationLevelHeader')
    }
  }, [source])

  useEffect(() => {
    if (!user?.mobile_number) {
      return
    }
    const user_id = normalizePhone(
      user?.mobile_number?.split(
        phone(user?.mobile_number || '')?.countryCode as string
      )[1]
    )
    ampli.identify(user_id)
  }, [])

  const dispatch = useDispatch<AppDispatch>()
  const {
    mutate: mutateUpdateUserProfile,
    isLoading: loadingUpdateUserProfile,
  } = useMutation(
    (body: TUserUpdateRequest) =>
      updateUserProfile({
        ...body,
      }),
    {
      onSuccess: (response: TUser) => {
        dispatch(setUser(response))
      },
    }
  )

  const handleNext = async () => {
    switch (source) {
      case SignUpOptionsListVersion.HIGHEST_EDUCATION_LEVEL:
        mutateUpdateUserProfile({
          pending_signup_step: 'SIGN_UP_OPTIONS_LIST_SCREEN_MASS',
        })
        navigation.navigate('SIGN_UP_OPTIONS_LIST_SCREEN_MASS')
        return
      case SignUpOptionsListVersion.MASS_ATTENDANCE:
        mutateUpdateUserProfile({
          pending_signup_step: 'SIGN_UP_OPTIONS_LIST_SCREEN_CHURCH_TEACHING',
        })
        navigation.navigate('SIGN_UP_OPTIONS_LIST_SCREEN_CHURCH_TEACHING')
        return
      case SignUpOptionsListVersion.CHURCH_TEACHINGS:
        mutateUpdateUserProfile({
          pending_signup_step: 'SIGN_UP_OPTIONS_LIST_SCREEN_DATING_INTENTION',
        })
        navigation.navigate('SIGN_UP_OPTIONS_LIST_SCREEN_DATING_INTENTION')
        return
      case SignUpOptionsListVersion.DATING_INTENTIONS:
        mutateUpdateUserProfile({
          pending_signup_step: 'SIGN_UP_PROFILE_WITH_PERSONALITY_INFO_SCREEN',
        })
        navigation.navigate('SIGN_UP_PROFILE_WITH_PERSONALITY_INFO_SCREEN', {
          version: SignUpWelcomeVersion.PROFILES_WITH_PERSONALITY,
        })
        return
    }
  }

  const renderComponent = () => {
    switch (source) {
      case SignUpOptionsListVersion.HIGHEST_EDUCATION_LEVEL:
        return (
          <EditProfileSelectionType
            data={EDUCATION_LEVELS}
            onBackPress={() => {
              null
            }}
            selectedValue={''}
            selectionType="radio"
            title={translate('settings.educationLevel')}
            isAlwaysHidden={true}
            userAttribute={'education_level'}
            source="signup"
            callback={(level: string) => {
              ampli.fillEducationLevel({
                level,
              })
              addAuthBreadCrumbs(
                'SIGN_UP_OPTIONS_LIST_SCREEN',
                'click',
                'Fill Education Level',
                { click: level }
              )
            }}
          />
        )
      case SignUpOptionsListVersion.MASS_ATTENDANCE:
        return (
          <EditProfileSelectionType
            data={MASS_ATTENDANCE_LIST}
            onBackPress={() => {
              null
            }}
            selectedValue={''}
            selectionType="radio"
            title={translate('settings.massAttendanceHeader')}
            isAlwaysHidden={false}
            userAttribute={'go_to_mass'}
            source="signup"
            callback={(mass_attendance) => {
              ampli.massAttendance({
                mass_attendance: mass_attendance,
              })
              addAuthBreadCrumbs(
                'SIGN_UP_OPTIONS_LIST_SCREEN',
                'click',
                'Mass Attendance',
                { click: mass_attendance }
              )
            }}
            defaultVisibility={true}
          />
        )
      case SignUpOptionsListVersion.CHURCH_TEACHINGS:
        return (
          <EditProfileSelectionType
            data={CHURCH_TEACHINGS}
            onBackPress={() => {
              null
            }}
            selectedValue={''}
            selectionType="checkbox"
            isMultipleSelection={true}
            title={''}
            isAlwaysHidden={false}
            userAttribute={''}
            source="signup"
            callback={() => {
              //null
            }}
            defaultVisibility={true}
          />
        )
      case SignUpOptionsListVersion.DATING_INTENTIONS:
        return (
          <EditProfileSelectionType
            data={DATING_INTENTIONS.map((i) => getDatingIntention(i))}
            onBackPress={() => {
              null
            }}
            selectedValue={''}
            selectionType="radio"
            isMultipleSelection={false}
            title={''}
            isAlwaysHidden={false}
            userAttribute={'dating_intentions'}
            source="signup"
            callback={(value) => {
              ampli.fillDatingIntentions({
                intentions: value,
              })
              addAuthBreadCrumbs(
                'SIGN_UP_OPTIONS_LIST_SCREEN',
                'click',
                'Fill Dating Intentions',
                { click: value }
              )
            }}
            parse={(value: string) => {
              let ENUM_KEY = ''
              DATING_INTENTIONS.map((i) => {
                if (translate(`signupGoToMass.${i}`) == value) {
                  ENUM_KEY = i
                }
              })
              return ENUM_KEY
            }}
            defaultVisibility={true}
          />
        )
    }
  }

  return (
    <>
      <SignUpTemplate
        title={translate(question)}
        disabled={disabled}
        loading={loadingUpdateUserProfile}
        onNextPress={handleNext}
        closeIcon={false}>
        {renderComponent()}
      </SignUpTemplate>

      <ProgressBar
        step={source + MORE_INFO.LEVEL_OF_ATTAINED}
        type="MORE_DETAILS"
      />
    </>
  )
}

export default SignUpOptionsListScreen
