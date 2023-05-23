import React from 'react'

import { Platform, View } from "react-native"
import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker'
import { SignUpBirthdayAgeContainer, SignUpBirthdayAgeText, SignUpBirthdayButton, SignUpBirthdayCantChangeText } from '../../screens/SignUpBirthday/SignUpBirthday.styled'
import { translate } from '../../i18n'

type Props = {
    birthdate: string | Date;
    handleBirthdayChange: (event : DateTimePickerEvent, data: Date | undefined ) => void
    age: number
    showDatePicker: boolean
    valid: boolean
    setShowDatePicker?: (v: boolean) => void
}

export const AgeComponent: React.FC<Props> = ({birthdate, handleBirthdayChange, age, showDatePicker, valid, setShowDatePicker})=> {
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
            <SignUpBirthdayButton onPress={() =>  setShowDatePicker && setShowDatePicker(true)}>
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
        </>
    )
}