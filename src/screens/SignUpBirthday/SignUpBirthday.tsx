import React from 'react'
import { useState, useEffect } from 'react'
import { Platform, View } from 'react-native'
import { useMutation } from 'react-query'
import * as Amplitude from 'expo-analytics-amplitude'

import { updateUserProfile } from '../../fetchers/users'
import { TUserUpdateRequest, TUser } from '../../fetchers/users.types'

import SignUpTemplate from '../../templates/SignUpTemplate'
import { SignUpBirthdayProps } from './SignUpBirthday.props'
import DateTimePicker from '@react-native-community/datetimepicker'
import getAge from '../../utils/get-age'

import { Text } from '../../components'
import { SignUpBirthdayButton } from './SignUpBirthday.styled'
import ProgressBar from '../../components/ProgressBar'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants/layout'
import { AMPLITUDE_FILL_DATE_OF_BIRTH } from '../../constants/amplitude'
import { subtractYears } from '../../utils/helper'
import { DEFAULT_AGE } from '../../constants/appConstants'
import { theme } from '../../theme'

const SignUpBirthdayScreen = ({ navigation }: SignUpBirthdayProps) => {
  const [showDatePicker, setShowDatePicker] = useState<boolean>(true)
  const [birthdate, setBirthdate] = useState(
    subtractYears(DEFAULT_AGE, new Date())
  )
  const [age, setAge] = useState(DEFAULT_AGE)
  const [progress, setProgress] = useState(1)
  const [valid, setValid] = useState<boolean>(true)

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
        const yob = response.birth_date
          ? new Date(response.birth_date).getFullYear()
          : 'unknown'

        Amplitude.setUserPropertiesAsync({ dob: response.birth_date, yob })
        Amplitude.logEventWithPropertiesAsync(AMPLITUDE_FILL_DATE_OF_BIRTH, {
          dob: response.birth_date,
          yob,
        })
        navigation.navigate(
          response.pending_signup_step || 'SIGN_UP_GENDER_SCREEN'
        )
      },
    }
  )

  useEffect(() => {
    if (age && progress < 2) {
      setProgress(progress + 1)
    }
  }, [age])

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
          <>
            <DateTimePicker
              testID="dateTimePicker"
              value={birthdate}
              display="spinner"
              onChange={handleBirthdayChange}
              maximumDate={new Date()}
            />
            <View style={{}}>
              <View
                style={{
                  width: SCREEN_WIDTH * 0.8,
                  height: 2,
                  backgroundColor: theme.colors.altoWhite,
                  marginVertical: SCREEN_HEIGHT * 0.04,
                }}></View>
              <Text
                style={{
                  fontWeight: 'bold',
                  fontSize: 32,
                  alignSelf: 'center',
                }}>
                Age {age}
              </Text>
              <Text
                style={{
                  fontWeight: 'normal',
                  fontSize: 18,
                  alignSelf: 'center',
                  color: theme.colors.grey4,
                  marginTop: 10,
                }}>
                {`This can't be changed later`}
              </Text>
            </View>
          </>
        )}
        {Platform.OS === 'android' && showDatePicker && (
          <>
            <DateTimePicker
              testID="dateTimePicker"
              value={birthdate}
              display="default"
              onChange={handleBirthdayChange}
              maximumDate={new Date()}
            />
            {/* <View style={{}}>
              <View
                style={{
                  width: SCREEN_WIDTH * 0.8,
                  height: 2,
                  backgroundColor: '#dfdfdf',
                  marginVertical: SCREEN_HEIGHT * 0.04,
                }}></View>
              <Text
                style={{
                  fontWeight: 'bold',
                  fontSize: 32,
                  alignSelf: 'center',
                }}>
                Age {age}
              </Text>
              <Text
                style={{
                  fontWeight: 'normal',
                  fontSize: 18,
                  alignSelf: 'center',
                  color: '#999',
                  marginTop: 10,
                }}>
                This can&apos;t be changed later
              </Text>
            </View> */}
          </>
        )}
        {Platform.OS === 'android' && (!showDatePicker || !valid) && (
          <View>
            {/* <Text>Birth: {birthdate.toDateString()}</Text> */}
            <SignUpBirthdayButton onPress={() => setShowDatePicker(true)}>
              {age > 0 ? 'Update' : 'Set'} birthday date
            </SignUpBirthdayButton>

            <View style={{}}>
              <View
                style={{
                  width: SCREEN_WIDTH * 0.8,
                  height: 2,
                  backgroundColor: theme.colors.altoWhite,
                  marginVertical: SCREEN_HEIGHT * 0.04,
                }}></View>
              <Text
                style={{
                  fontWeight: 'bold',
                  fontSize: 32,
                  alignSelf: 'center',
                }}>
                Age {age}
              </Text>
              <Text
                style={{
                  fontWeight: 'normal',
                  fontSize: 18,
                  alignSelf: 'center',
                  color: theme.colors.grey4,
                  marginTop: 10,
                }}>
                {`This can't be changed later`}
              </Text>
            </View>
          </View>
        )}
      </SignUpTemplate>

      <ProgressBar progress={progress} />
    </>
  )
}

export default SignUpBirthdayScreen
