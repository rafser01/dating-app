import React from 'react'
import { useState } from 'react'
import SignUpTemplate from '../../templates/SignUpTemplate'
import { SignUpBirthdayProps } from './SignUpBirthday.props'
import DateTimePicker from '@react-native-community/datetimepicker'
import getAge from '../../utils/get-age'
import { useUserContext } from '../../contexts/user/user.context'
import messageHandler from '../../utils/message-handler'
import { useAuthContext } from '../../contexts/auth'
import { Platform, View } from 'react-native'
import { Text } from '../../components'
import { SignUpBirthdayButton } from './SignUpBirthday.styled'

const SignUpBirthdayScreen = ({ navigation }: SignUpBirthdayProps) => {
  const { updateUserProfile, loadingUpdateUser } = useUserContext()
  const { setInCompletedSession } = useAuthContext()
  const [showDatePicker, setShowDatePicker] = useState<boolean>(true)
  const [birthdate, setBirthdate] = useState(new Date())
  const [age, setAge] = useState(0)

  const handleBirthdayChange = (_: unknown, date?: Date) => {
    if (date) {
      setShowDatePicker(false)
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
      pending_signup_step: 'SIGN_UP_LOCATION_SCREEN',
    })
      .then(async () => {
        setInCompletedSession('SIGN_UP_LOCATION_SCREEN')
        navigation.navigate('SIGN_UP_LOCATION_SCREEN', { from: 'auth' })
      })
      .catch(err => {
        messageHandler.danger(err.message, false)
      })
  }

  return (
    <SignUpTemplate
      title="What's your date of birth?"
      disabled={age < 18}
      loading={loadingUpdateUser}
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
  )
}

export default SignUpBirthdayScreen
