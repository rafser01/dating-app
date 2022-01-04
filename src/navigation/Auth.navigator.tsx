import { useNavigation } from '@react-navigation/core'
import React, { useEffect } from 'react'
import { createNativeStackNavigator } from 'react-native-screens/native-stack'
import { useAuthContext } from '../contexts/auth'
import LandingScreen from '../screens/Landing'
import SignInScreen from '../screens/SignIn'
import SignUpBirthdayScreen from '../screens/SignUpBirthday'
import SignUpGenderScreen from '../screens/SignUpGender'
import SignUpGoToMassScreen from '../screens/SignUpGoToMass'
import SignUpLocationScreen from '../screens/SignUpLocation'
import SignUpModeScreen from '../screens/SignUpMode'
import SignUpNameScreen from '../screens/SignUpName'
import SignUpEmailScreen from '../screens/SignUpEmail'
import SignUpNotificationScreen from '../screens/SignUpNotification'
import SignUpWaitListScreen from '../screens/SignUpWaitList'
import SignUpOTPScreen from '../screens/SignUpOTP'
import SignUpPhoneNumberScreen from '../screens/SignUpPhoneNumber'
import SignUpPhotosScreen from '../screens/SignUpPhotos'
import SignUpProfileAnswers from '../screens/SignUpProfileAnswers'
import { palette } from '../theme/palette'
import WelcomeScreen from '../screens/Welcome'

export type AuthParamList = {
  LANDING_SCREEN: undefined
  SIGN_IN_SCREEN: undefined
  SIGN_UP_PHONE_NUMBER_SCREEN?: {
    login: boolean
  }
  SIGN_UP_OTP_SCREEN: {
    phone: string
    requestId: string
    login?: boolean
  }
  SIGN_UP_NAME_SCREEN: undefined
  SIGN_UP_EMAIL_SCREEN: undefined
  SIGN_UP_NOTIFICATION_SCREEN: undefined
  SIGN_UP_WAITLIST_SCREEN: undefined
  SIGN_UP_BIRTHDAY_SCREEN: undefined
  SIGN_UP_LOCATION_SCREEN: {
    from: 'auth' | 'settings'
  }
  SIGN_UP_GENDER_SCREEN: undefined
  SIGN_UP_GO_TO_MASS_SCREEN: undefined
  SIGN_UP_PHOTOS_SCREEN: undefined
  SIGN_UP_PROFILE_ANSWERS_SCREEN: undefined
  SIGN_UP_MODE_SCREEN: undefined
  SIGN_UP_WELCOME_SCREEN: undefined
}

const Stack = createNativeStackNavigator<AuthParamList>()

export function AuthNavigator() {
  const navigator = useNavigation()
  const { isInCompleted } = useAuthContext()

  useEffect(() => {
    if (isInCompleted) {
      navigator.navigate(isInCompleted)
    }
  }, [isInCompleted])

  return (
    <Stack.Navigator
      initialRouteName={'LANDING_SCREEN'}
      screenOptions={{
        gestureEnabled: true,
        headerShown: false,
        contentStyle: {
          backgroundColor: palette.background,
        },
      }}>
      <Stack.Screen name="LANDING_SCREEN" component={LandingScreen} />
      <Stack.Screen name="SIGN_IN_SCREEN" component={SignInScreen} />
      <Stack.Screen
        name="SIGN_UP_PHONE_NUMBER_SCREEN"
        component={SignUpPhoneNumberScreen}
      />
      <Stack.Screen name="SIGN_UP_OTP_SCREEN" component={SignUpOTPScreen} />
      <Stack.Screen name="SIGN_UP_NAME_SCREEN" component={SignUpNameScreen} />
      <Stack.Screen name="SIGN_UP_EMAIL_SCREEN" component={SignUpEmailScreen} />
      <Stack.Screen
        name="SIGN_UP_BIRTHDAY_SCREEN"
        component={SignUpBirthdayScreen}
      />
      <Stack.Screen
        name="SIGN_UP_LOCATION_SCREEN"
        component={SignUpLocationScreen}
      />
      <Stack.Screen
        name="SIGN_UP_NOTIFICATION_SCREEN"
        component={SignUpNotificationScreen}
      />
      <Stack.Screen
        name="SIGN_UP_WAITLIST_SCREEN"
        component={SignUpWaitListScreen}
      />
      <Stack.Screen
        name="SIGN_UP_GENDER_SCREEN"
        component={SignUpGenderScreen}
      />
      <Stack.Screen
        name="SIGN_UP_GO_TO_MASS_SCREEN"
        component={SignUpGoToMassScreen}
      />
      <Stack.Screen
        name="SIGN_UP_PHOTOS_SCREEN"
        component={SignUpPhotosScreen}
      />
      <Stack.Screen
        name="SIGN_UP_PROFILE_ANSWERS_SCREEN"
        component={SignUpProfileAnswers}
      />
      <Stack.Screen name="SIGN_UP_MODE_SCREEN" component={SignUpModeScreen} />
      <Stack.Screen name="SIGN_UP_WELCOME_SCREEN" component={WelcomeScreen} />
    </Stack.Navigator>
  )
}
