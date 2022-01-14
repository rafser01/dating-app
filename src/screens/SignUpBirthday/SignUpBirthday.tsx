import React from 'react'
import { useState, useEffect } from 'react'
import { Platform, View } from 'react-native'
import { useMutation } from 'react-query'

import { updateUserProfile } from '../../fetchers/users'
import { TUserUpdateRequest, TUser } from '../../fetchers/users.types'

import SignUpTemplate from '../../templates/SignUpTemplate'
import { SignUpBirthdayProps } from './SignUpBirthday.props'
import DateTimePicker from '@react-native-community/datetimepicker'
import getAge from '../../utils/get-age'
import messageHandler from '../../utils/message-handler'

import { Text } from '../../components'
import { SignUpBirthdayButton } from './SignUpBirthday.styled'
import ProgressBar from '../../components/ProgressBar'

const SignUpBirthdayScreen = ({ navigation }: SignUpBirthdayProps) => {
  const [showDatePicker, setShowDatePicker] = useState<boolean>(true)
  const [birthdate, setBirthdate] = useState(new Date())
  const [age, setAge] = useState(0)
  const [progress, setProgress] = useState(1)

  const {
    mutate: mutateUpdateUserProfile,
    isLoading: loadingUpdateUserProfile,
  } = useMutation(
    (body: TUserUpdateRequest) =>
      updateUserProfile({
        ...body,
        pending_signup_step: 'SIGN_UP_GENDER_SCREEN',
      }),
    {
      onSuccess: (response: TUser) => {
        navigation.navigate(
          response.pending_signup_step || 'SIGN_UP_GENDER_SCREEN'
        )
      },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      onError: (err: any) => {
        messageHandler.danger(JSON.stringify(err.response.data), false)
      },
    }
  )

  useEffect(() => {
    if (age && progress < 2) {
      setProgress(progress + 1)
    }
  }, [age])

  const handleBirthdayChange = (_: unknown, date?: Date) => {
    if (date) {
      setShowDatePicker(false)
      setBirthdate(date)
      setAge(getAge(date))
    }
  }

  const handleNext = async () => {
    const iso8601 = `${birthdate.getFullYear()}-${
      birthdate.getMonth() + 1
    }-${birthdate.getDate()}`
    await mutateUpdateUserProfile({
      birth_date: iso8601,
    })
  }

  return (
    <>
      <SignUpTemplate
        title="What's your date of birth?"
        disabled={age < 18}
        loading={loadingUpdateUserProfile}
        onNextPress={handleNext}>
        {Platform.OS === 'ios' && (
          <DateTimePicker
            testID="dateTimePicker"
            value={birthdate}
            display="spinner"
            onChange={handleBirthdayChange}
          />
        )}
        {Platform.OS === 'android' && showDatePicker && (
          <DateTimePicker
            testID="dateTimePicker"
            value={birthdate}
            display="spinner"
            onChange={handleBirthdayChange}
          />
        )}
        {Platform.OS === 'android' && !showDatePicker && (
          <View>
            <Text>Birth: {birthdate.toDateString()}</Text>
            <SignUpBirthdayButton onPress={() => setShowDatePicker(true)}>
              Update birthday date
            </SignUpBirthdayButton>
          </View>
        )}
      </SignUpTemplate>

      <ProgressBar progress={progress} />
    </>
  )
}

export default SignUpBirthdayScreen
