import React from 'react'

import { Platform, View } from 'react-native'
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
import Divider from '../Divider'
import { Box } from '../Box'
import { RestyleText } from '../ReStyleText'
import { typography } from '../../theme'
import { dynamicCSS } from '../../utils/styleUtils'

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
}

export const AgeComponent: React.FC<Props> = ({
  birthdate,
  handleBirthdayChange,
  age,
  showDatePicker,
  valid,
  setShowDatePicker,
  source,
}) => {
  return (
    <Box style={dynamicCSS('marginTop', '3%')}>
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
            <Box
              style={dynamicCSS('paddingVertical', '12%')}
              paddingHorizontal={'ten'}>
              <Divider size={1} />
            </Box>
            <Box alignItems="center">
              <RestyleText
                fontFamily={typography['poppins-semibold']}
                fontSize={30}>
                Age {age}
              </RestyleText>
            </Box>
            <SignUpBirthdayCantChangeText>
              {source == 'signup'
                ? translate('signupBirthday.thisCantBeChangedLater')
                : translate('signupBirthday.ageCanOnlyBeChangedOnce')}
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
          <SignUpBirthdayButton
            onPress={() => setShowDatePicker && setShowDatePicker(true)}>
            <RestyleText
              fontSize={16}
              style={dynamicCSS('fontFamily', typography['poppins-medium'])}>
              {age > 0 ? 'Update' : 'Set'} birthday date
            </RestyleText>
          </SignUpBirthdayButton>

          <View>
            <SignUpBirthdayAgeContainer />
            <SignUpBirthdayAgeText
              style={dynamicCSS('fontFamily', typography['poppins-semibold'])}>
              Age {age}
            </SignUpBirthdayAgeText>
            <SignUpBirthdayCantChangeText>
              {source == 'signup'
                ? translate('signupBirthday.thisCantBeChangedLater')
                : translate('signupBirthday.ageCanOnlyBeChangedOnce')}
            </SignUpBirthdayCantChangeText>
          </View>
        </View>
      )}
    </Box>
  )
}
