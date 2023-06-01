import React from 'react'

import { Platform, StyleSheet, View } from 'react-native'
import DateTimePicker, {
  DateTimePickerEvent,
} from '@react-native-community/datetimepicker'
import {
  SignUpBirthdayAgeContainer,
  SignUpBirthdayAgeText,
  SignUpBirthdayButton,
  SignUpBirthdayCantChangeText,
} from '../../screens/SignUpBirthday/SignUpBirthday.styled'
import { translate } from '../../i18n'
import { RestyleText } from '../ReStyleText'
import { palette } from '../../theme'

type Props = {
  birthdate: string | Date
  handleBirthdayChange: (
    event: DateTimePickerEvent,
    data: Date | undefined
  ) => void
  age: number
  showDatePicker: boolean
  valid: boolean
  setShowDatePicker?: (v: boolean) => void
  source: 'signup' | 'post_signup'
  hasError?: boolean
}

export const AgeComponent: React.FC<Props> = ({
  birthdate,
  handleBirthdayChange,
  age,
  showDatePicker,
  valid,
  setShowDatePicker,
  source,
  hasError = false,
}) => {
  return (
    <>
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
            <RestyleText
              style={[
                styles.label,
                { color: hasError ? palette.error : palette.grey4 },
              ]}>
              {source == 'signup'
                ? translate('signupBirthday.thisCantBeChangedLater')
                : translate('signupBirthday.ageCanOnlyBeChangedOnce')}
            </RestyleText>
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
          <SignUpBirthdayButton
            onPress={() => setShowDatePicker && setShowDatePicker(true)}>
            {age > 0 ? 'Update' : 'Set'} birthday date
          </SignUpBirthdayButton>

          <View>
            <SignUpBirthdayAgeContainer />
            <SignUpBirthdayAgeText>Age {age}</SignUpBirthdayAgeText>
            <SignUpBirthdayCantChangeText>
              {source == 'signup'
                ? translate('signupBirthday.thisCantBeChangedLater')
                : translate('signupBirthday.ageCanOnlyBeChangedOnce')}
            </SignUpBirthdayCantChangeText>
          </View>
        </View>
      )}
    </>
  )
}

const styles = StyleSheet.create({
  label: {
    fontSize: 18,
    fontWeight: '500',
    alignSelf: 'center',
    marginTop: 10,
  },
})
