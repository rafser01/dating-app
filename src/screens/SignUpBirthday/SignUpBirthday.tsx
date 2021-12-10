import React from 'react'
import { useState, useEffect } from 'react'
import SignUpTemplate from '../../templates/SignUpTemplate'
import { SignUpBirthdayProps } from './SignUpBirthday.props'
import DateTimePicker from '@react-native-community/datetimepicker'
import getAge from '../../utils/get-age'
import { useUserContext } from '../../contexts/user/user.context'
import messageHandler from '../../utils/message-handler'
import { View } from 'react-native'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants/layout'
import { useAuthContext } from '../../contexts/auth'

const SignUpBirthdayScreen = ({ navigation }: SignUpBirthdayProps) => {
  const { updateUserProfile, loadingUpdateUser } = useUserContext()
  const { setInCompletedSession } = useAuthContext()
  const [birthdate, setBirthdate] = useState(new Date())
  const [age, setAge] = useState(0)
  const [progress, setProgress] = useState(1)

  useEffect(() => {
    if (age && progress < 2) {
      setProgress(progress + 1)
    }
  }, [age])

  const handleBirthdayChange = (_: unknown, date?: Date) => {
    if (date) {
      setBirthdate(date)
      setAge(getAge(date))
    }
  }

  const handleNext = () => {
    const iso8601 = `${birthdate.getFullYear()}-${
      birthdate.getMonth() + 1
    }-${birthdate.getDate()}`
    updateUserProfile({
      birth_date: iso8601,
    })
      .then(async () => {
        setInCompletedSession('SIGN_UP_GENDER_SCREEN')
        navigation.navigate('SIGN_UP_GENDER_SCREEN')
      })
      .catch(err => {
        messageHandler.danger(err.message, false)
      })
  }

  return (
    <>
      <SignUpTemplate
        title="What's your date of birth?"
        disabled={age < 18}
        loading={loadingUpdateUser}
        onNextPress={handleNext}>
        <DateTimePicker
          testID="dateTimePicker"
          value={birthdate}
          display="spinner"
          onChange={handleBirthdayChange}
        />
      </SignUpTemplate>
      <View
        style={{
          width: SCREEN_WIDTH,
          height: 5,
          backgroundColor: '#ddd',
          position: 'absolute',
          top: SCREEN_HEIGHT * 0.08,
        }}>
        <View
          style={{
            width: SCREEN_WIDTH * (progress / 8),
            height: 5,
            backgroundColor: '#842BD7',
          }}></View>
      </View>
    </>
  )
}

export default SignUpBirthdayScreen
