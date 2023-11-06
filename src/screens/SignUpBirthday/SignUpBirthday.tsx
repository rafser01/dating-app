import React from 'react'
import { useState, useEffect } from 'react'
import {
  Modal,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
} from 'react-native'
import { BlurView } from '@react-native-community/blur'
import { BlurView as ExpoBlurView } from 'expo-blur'

import { useMutation } from 'react-query'

import { updateUserProfile } from '../../fetchers/users'
import { TUserUpdateRequest, TUser } from '../../fetchers/users.types'

import SignUpTemplate from '../../templates/SignUpTemplate'
import { SignUpBirthdayProps } from './SignUpBirthday.props'

import getAge from '../../utils/get-age'
import moment from 'moment'

import {
  SignUpConfirmationBackground,
  SignUpConfirmationInnerBackground,
  SignUpConfirmationButtons,
  SignUpConfirmationButtonContainer,
  SignUpConfirmationHorizontalDivider,
  styles,
} from './SignUpBirthday.styled'
import ProgressBar from '../../components/ProgressBar'

import { subtractYears } from '../../utils/helper'
import { DEFAULT_AGE } from '../../constants/appConstants'
import { translate } from '../../i18n'
import { ampli } from '../../ampli'
import { useDispatch } from 'react-redux'
import { AppDispatch, setUser } from '../../store'
// import { onboardingProgress } from '../../service/helper'
import { AgeComponent } from '../../components/Age/age'

import { RestyleText } from '../../components/ReStyleText'
import { addAuthBreadCrumbs } from '../../utils/sentry'
import { dynamicCSS } from '../../utils/styleUtils'
import { BASIC_INFO_STEPS } from '../../components/ProgressBar/ProgressBar.type'

const SignUpBirthdayScreen = ({ navigation }: SignUpBirthdayProps) => {
  const [showDatePicker, setShowDatePicker] = useState<boolean>(false)
  const [birthdate, setBirthdate] = useState(
    subtractYears(DEFAULT_AGE, new Date())
  )
  const [age, setAge] = useState(DEFAULT_AGE)
  // const [progress, setProgress] = useState(
  //   onboardingProgress('SIGN_UP_BIRTHDAY_SCREEN', true)
  // )
  const [valid, setValid] = useState<boolean>(true)
  const [confirmedInfo, setConfirmedInfo] = useState(false)
  const [confirmInfoModalOpen, setConfirmInfoModalOpen] = useState(false)

  const dispatch = useDispatch<AppDispatch>()
  const {
    mutate: mutateUpdateUserProfile,
    isLoading: loadingUpdateUserProfile,
  } = useMutation(
    (body: TUserUpdateRequest) =>
      updateUserProfile({
        ...body,
        pending_signup_step: 'SIGN_UP_NOTIFICATION_SCREEN',
      }),
    {
      onSuccess: (response: TUser) => {
        dispatch(setUser(response))
        const yob = response.birth_date
          ? new Date(response.birth_date).getFullYear()
          : 'unknown'
        ampli.identify(undefined, { dob: response.birth_date, yob })
        ampli.fillDateOfBirth({ dob: response.birth_date, yob })
        navigation.navigate(
          response.pending_signup_step || 'SIGN_UP_NOTIFICATION_SCREEN'
        )
      },
    }
  )

  // useEffect(() => {
  //   setProgress(onboardingProgress('SIGN_UP_BIRTHDAY_SCREEN', !!birthdate))
  // }, [birthdate])

  const handleBirthdayChange = (event: { type: string }, date?: Date) => {
    if (event?.type == 'dismissed' && age < 18 && !date) {
      addAuthBreadCrumbs(
        'SIGN_UP_BIRTHDAY_SCREEN',
        'click',
        'Fill Date of Birth -> age less than 18'
      )
      setShowDatePicker(false)
      setValid(false)
      return
    }
    if (event?.type == 'dismissed') {
      setShowDatePicker(false)
      addAuthBreadCrumbs(
        'SIGN_UP_BIRTHDAY_SCREEN',
        'click',
        'Fill Date of Birth -> dismissed'
      )
      return
    }
    if (date) {
      setShowDatePicker(false)
      setBirthdate(date)
      setAge(getAge(date))
      setValid(true)
      addAuthBreadCrumbs(
        'SIGN_UP_BIRTHDAY_SCREEN',
        'click',
        'Fill Date of Birth',
        { select: date }
      )
    }
  }

  const handleNext = async () => {
    if (!confirmedInfo) {
      setConfirmInfoModalOpen(true)
      return
    }

    const iso8601 = `${birthdate.getFullYear()}-${
      birthdate.getMonth() + 1
    }-${birthdate.getDate()}`
    await mutateUpdateUserProfile({
      birth_date: iso8601,
    })
  }

  const handleEdit = () => {
    setConfirmInfoModalOpen(false)
  }

  const handleConfirm = () => {
    setConfirmInfoModalOpen(false)
    setConfirmedInfo(true)
    addAuthBreadCrumbs(
      'SIGN_UP_BIRTHDAY_SCREEN',
      'click',
      'Fill Date of Birth -> confirm'
    )
  }

  useEffect(() => {
    if (confirmedInfo) {
      handleNext()
    }
  }, [confirmedInfo])
  const DynamicBlurView = Platform.OS == 'ios' ? BlurView : ExpoBlurView

  return (
    <>
      <SignUpTemplate
        title={translate('signupBirthday.whatIsYourBirthday')}
        disabled={age < 18}
        loading={loadingUpdateUserProfile}
        onNextPress={handleNext}
        titleStyle={dynamicCSS('marginLeft', -5)}
        closeIcon={false}>
        <AgeComponent
          age={age}
          birthdate={birthdate}
          handleBirthdayChange={handleBirthdayChange}
          setShowDatePicker={setShowDatePicker}
          showDatePicker={showDatePicker}
          valid={valid}
          source="signup"
        />
      </SignUpTemplate>

      <Modal
        animationType="fade"
        transparent={true}
        visible={confirmInfoModalOpen}
        onRequestClose={() => {
          setConfirmInfoModalOpen(false)
        }}>
        <DynamicBlurView
          intensity={325}
          reducedTransparencyFallbackColor={'white'}
          blurType="light"
          blurAmount={15}
          style={StyleSheet.absoluteFill}
        />
        <SignUpConfirmationBackground>
          <SignUpConfirmationInnerBackground style={styles.confirmDialog}>
            <RestyleText fontFamily="times" fontSize={30} fontWeight="700">
              {translate('signupBirthday.confirmationModal.title')}
            </RestyleText>

            <RestyleText
              fontFamily="Poppins-Light"
              fontSize={16}
              fontWeight="500">
              {translate('signupBirthday.confirmationModal.yearsOld', {
                age: age,
              })}
            </RestyleText>

            <RestyleText
              fontFamily="Poppins-Light"
              fontSize={16}
              fontWeight="500">
              {translate('signupBirthday.confirmationModal.bornOn', {
                dob: moment(birthdate).format('MMMM D, YYYY'),
              })}
            </RestyleText>

            <SignUpConfirmationButtons>
              <SignUpConfirmationButtonContainer>
                <TouchableOpacity onPress={handleEdit}>
                  <Text style={styles.passiveTextStyle}>Edit</Text>
                </TouchableOpacity>
              </SignUpConfirmationButtonContainer>

              <SignUpConfirmationHorizontalDivider />

              <SignUpConfirmationButtonContainer>
                <TouchableOpacity onPress={handleConfirm}>
                  <Text style={styles.confirmTextStyle}>Confirm</Text>
                </TouchableOpacity>
              </SignUpConfirmationButtonContainer>
            </SignUpConfirmationButtons>
          </SignUpConfirmationInnerBackground>
        </SignUpConfirmationBackground>
      </Modal>

      <ProgressBar step={BASIC_INFO_STEPS.DOB} type="BASIC_INFO" />
    </>
  )
}

export default SignUpBirthdayScreen
