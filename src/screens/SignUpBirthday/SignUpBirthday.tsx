import React from 'react'
import { useState, useEffect } from 'react'
import { Modal, Platform, Text, TouchableOpacity, View } from 'react-native'
import { useMutation } from 'react-query'

import { updateUserProfile } from '../../fetchers/users'
import { TUserUpdateRequest, TUser } from '../../fetchers/users.types'

import SignUpTemplate from '../../templates/SignUpTemplate'
import { SignUpBirthdayProps } from './SignUpBirthday.props'
import DateTimePicker from '@react-native-community/datetimepicker'
import getAge from '../../utils/get-age'
import moment from 'moment'

import {
  SignUpBirthdayButton,
  SignUpBirthdayAgeContainer,
  SignUpBirthdayAgeText,
  SignUpBirthdayCantChangeText,
  SignUpConfirmationBackground,
  SignUpConfirmationInnerBackground,
  SignUpConfirmationTitle,
  SignUpConfirmationContent,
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
import { onboardingProgress } from '../../service/helper'

const SignUpBirthdayScreen = ({ navigation }: SignUpBirthdayProps) => {
  const [showDatePicker, setShowDatePicker] = useState<boolean>(false)
  const [birthdate, setBirthdate] = useState(
    subtractYears(DEFAULT_AGE, new Date())
  )
  const [age, setAge] = useState(DEFAULT_AGE)
  const [progress, setProgress] = useState(
    onboardingProgress('SIGN_UP_BIRTHDAY_SCREEN', true)
  )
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

  useEffect(() => {
    setProgress(onboardingProgress('SIGN_UP_BIRTHDAY_SCREEN', !!birthdate))
  }, [birthdate])

  const handleBirthdayChange = (event: { type: string }, date?: Date) => {
    if (event?.type == 'dismissed' && age < 18 && !date) {
      setShowDatePicker(false)
      setValid(false)
      return
    }
    if (event?.type == 'dismissed') {
      setShowDatePicker(false)
      return
    }
    if (date) {
      setShowDatePicker(false)
      setBirthdate(date)
      setAge(getAge(date))
      setValid(true)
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
  }

  useEffect(() => {
    if (confirmedInfo) {
      handleNext()
    }
  }, [confirmedInfo])

  return (
    <>
      <SignUpTemplate
        title={translate('signupBirthday.whatIsYourBirthday')}
        disabled={age < 18}
        loading={loadingUpdateUserProfile}
        onNextPress={handleNext}>
        {Platform.OS === 'ios' && (
          <>
            <DateTimePicker
              testID="dateTimePicker"
              value={birthdate}
              display="spinner"
              onChange={handleBirthdayChange}
              maximumDate={new Date()}
            />
            <View>
              <SignUpBirthdayAgeContainer />
              <SignUpBirthdayAgeText>Age {age}</SignUpBirthdayAgeText>
              <SignUpBirthdayCantChangeText>
                {translate('signupBirthday.thisCantBeChangedLater')}
              </SignUpBirthdayCantChangeText>
            </View>
          </>
        )}
        {Platform.OS === 'android' && showDatePicker && (
          <>
            <DateTimePicker
              testID="dateTimePicker"
              value={birthdate}
              display="spinner"
              onChange={handleBirthdayChange}
              maximumDate={new Date()}
            />
          </>
        )}
        {Platform.OS === 'android' && (!showDatePicker || !valid) && (
          <View>
            {/* <Text>Birth: {birthdate.toDateString()}</Text> */}
            <SignUpBirthdayButton onPress={() => setShowDatePicker(true)}>
              {age > 0 ? 'Update' : 'Set'} birthday date
            </SignUpBirthdayButton>

            <View>
              <SignUpBirthdayAgeContainer />
              <SignUpBirthdayAgeText>Age {age}</SignUpBirthdayAgeText>
              <SignUpBirthdayCantChangeText>
                {translate('signupBirthday.thisCantBeChangedLater')}
              </SignUpBirthdayCantChangeText>
            </View>
          </View>
        )}
      </SignUpTemplate>

      <Modal
        animationType="fade"
        transparent={true}
        visible={confirmInfoModalOpen}
        onRequestClose={() => {
          setConfirmInfoModalOpen(false)
        }}>
        <SignUpConfirmationBackground>
          <SignUpConfirmationInnerBackground>
            <SignUpConfirmationTitle>
              {translate('signupBirthday.confirmationModal.title')}
            </SignUpConfirmationTitle>

            <SignUpConfirmationContent>
              {translate('signupBirthday.confirmationModal.yearsOld', {
                age: age,
              })}
            </SignUpConfirmationContent>

            <SignUpConfirmationContent>
              {translate('signupBirthday.confirmationModal.bornOn', {
                dob: moment(birthdate).format('MMMM D, YYYY'),
              })}
            </SignUpConfirmationContent>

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

      <ProgressBar progress={progress} />
    </>
  )
}

export default SignUpBirthdayScreen
