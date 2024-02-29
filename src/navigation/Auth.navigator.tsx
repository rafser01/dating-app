import React, { useEffect } from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'

import LandingScreen from '../screens/Landing'
import SignUpBirthdayScreen from '../screens/SignUpBirthday'
import SignUpGenderScreen from '../screens/SignUpGender'
import SignUpLocationScreen from '../screens/SignUpLocation'
import SignUpNameScreen from '../screens/SignUpName'
import SignUpEmailScreen from '../screens/SignUpEmail'
import SignUpNotificationScreen from '../screens/SignUpNotification'
import SignUpWaitListScreen from '../screens/SignUpWaitList'
import SignUpOTPScreen from '../screens/SignUpOTP'
import SignUpPhoneNumberScreen from '../screens/SignUpPhoneNumber'
import SignUpPhotosScreen from '../screens/SignUpPhotos'
import SignUpProfileAnswers from '../screens/SignUpProfileAnswers'
import { palette } from '../theme/palette'
import { GatherAnimationLogo } from '../screens/Splash/GatherAnimationLogo'
import SignUpWelcomeScreen from '../screens/SignUpWelcomeScreen'
import SignUpHeightScreen from '../screens/SignUpHeight/SignUpHeight'
import SignUpSingleAnswerScreen from '../screens/SignUpSingleAnswer'
import { RootState } from '../store'
import { useSelector } from 'react-redux'
import { useNavigation } from '@react-navigation/native'
import { SCREEN_HEIGHT, SCREEN_WIDTH, SIGN_UP_SCREENS } from '../constants'
import SignUpOptionsListScreen from '../screens/SignUpOptionsList/SignUpOptionsList'
import { SignUpOptionsListVersion } from '../screens/SignUpOptionsList'
import { Box } from '../components/Box'
import { SubscriptionPrompt } from '../screens/SubscriptionPrompt/SubscriptionPrompt.screen'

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
  SIGN_UP_NEW_WELCOME_SCREEN: undefined
  SIGN_UP_HEIGHT_SCREEN: undefined
  SIGN_UP_SINGLE_ANSWER_SCREEN: undefined
  SIGN_UP_OPTIONS_LIST_SCREEN: undefined
  AUTH_LOADING: undefined
  SIGN_UP_OPTIONS_LIST_SCREEN_MASS: undefined
  SIGN_UP_OPTIONS_LIST_SCREEN_CHURCH_TEACHING: undefined
  SIGN_UP_OPTIONS_LIST_SCREEN_DATING_INTENTION: undefined
  SIGN_UP_SUBSCRIPTION_PROMPT: undefined
}

const Stack = createNativeStackNavigator<AuthParamList>()

export function AuthNavigator() {
  const navigation = useNavigation()
  const { user } = useSelector((state: RootState) => state.auth)

  useEffect(() => {
    // This logic is to redirect users who tried to register with a phone number
    // Redirect them to their last stopped screen
    // Note: Since Redux Auth state is persisted, users from pending auth screen won't be able to come back to login/sign in screen ever
    if (
      user &&
      Object.keys(user).length !== 0 &&
      user?.pending_signup_step !== SIGN_UP_SCREENS.SIGN_UP_WELCOME_SCREEN
    ) {
      if (user?.pending_signup_step) {
        let source = -1
        switch (user.pending_signup_step) {
          case 'SIGN_UP_OPTIONS_LIST_SCREEN':
            source = SignUpOptionsListVersion.HIGHEST_EDUCATION_LEVEL
            break
          case 'SIGN_UP_OPTIONS_LIST_SCREEN_MASS':
            source = SignUpOptionsListVersion.MASS_ATTENDANCE
            break
          case 'SIGN_UP_OPTIONS_LIST_SCREEN_CHURCH_TEACHING':
            source = SignUpOptionsListVersion.CHURCH_TEACHINGS
            break
          case 'SIGN_UP_OPTIONS_LIST_SCREEN_DATING_INTENTION':
            source = SignUpOptionsListVersion.DATING_INTENTIONS
            break
        }
        if (source > -1) {
          // eslint-disable-next-line @typescript-eslint/ban-ts-comment
          // @ts-ignore
          navigateWithLoading(3500, () => {
            navigation.navigate('AUTH_NAVIGATOR', {
              screen: user?.pending_signup_step,
              params: {
                typeOfEdit: 'sign_up',
                source: source,
              },
            })
          })
        } else {
          // eslint-disable-next-line @typescript-eslint/ban-ts-comment
          // @ts-ignore

          navigateWithLoading(3500, () => {
            navigation.navigate('AUTH_NAVIGATOR', {
              screen: user?.pending_signup_step,
              params: {
                typeOfEdit: 'sign_up',
              },
            })
          })
        }
        return
      }
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore
      navigation.navigate('AUTH_NAVIGATOR', {
        screen: SIGN_UP_SCREENS.SIGN_UP_PHONE_NUMBER_SCREEN,
        params: {
          typeOfEdit: 'sign_up',
        },
      })
    }
  }, [])

  const navigateWithLoading = (duration, callBack) => {
    navigation.navigate('AUTH_LOADING')
    setTimeout(() => {
      callBack()
    }, duration)
  }

  const Loader = () => {
    return (
      <Box
        width={SCREEN_WIDTH}
        height={SCREEN_HEIGHT}
        justifyContent="center"
        alignItems="center">
        <GatherAnimationLogo />
      </Box>
    )
  }

  return (
    <Stack.Navigator
      initialRouteName={'LANDING_SCREEN'}
      screenOptions={{
        gestureEnabled: true,
        headerShown: false,
        contentStyle: {
          backgroundColor: palette.white,
        },
      }}>
      <Stack.Screen name="LANDING_SCREEN" component={LandingScreen} />
      <Stack.Screen
        name="SIGN_UP_PHONE_NUMBER_SCREEN"
        component={SignUpPhoneNumberScreen}
      />
      <Stack.Screen name="SIGN_UP_OTP_SCREEN" component={SignUpOTPScreen} />
      <Stack.Screen
        name="SIGN_UP_NEW_WELCOME_SCREEN"
        component={SignUpWelcomeScreen}
        initialParams={{
          version: 0,
        }}
      />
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
        name="SIGN_UP_ADDING_BASIC_INFO_SCREEN"
        component={SignUpWelcomeScreen}
        initialParams={{
          version: 1,
        }}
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
        name="SIGN_UP_HEIGHT_SCREEN"
        component={SignUpHeightScreen}
      />
      <Stack.Screen
        name="SIGN_UP_PROFILE_WITH_PERSONALITY_INFO_SCREEN"
        component={SignUpWelcomeScreen}
        initialParams={{
          version: 2,
        }}
      />
      <Stack.Screen
        name="SIGN_UP_PHOTOS_SCREEN"
        component={SignUpPhotosScreen}
      />
      <Stack.Screen
        name="SIGN_UP_PROFILE_ANSWERS_SCREEN"
        component={SignUpProfileAnswers}
      />
      <Stack.Screen
        name="SIGN_UP_SINGLE_ANSWER_SCREEN"
        component={SignUpSingleAnswerScreen}
      />
      <Stack.Screen
        name="SIGN_UP_OPTIONS_LIST_SCREEN" // TODO: rename the route to SIGN_UP_OPTIONS_LIST_SCREEN_EDUCATION_LEVEL
        component={SignUpOptionsListScreen}
        initialParams={{
          source: SignUpOptionsListVersion.HIGHEST_EDUCATION_LEVEL,
        }}
      />
      <Stack.Screen
        name="SIGN_UP_OPTIONS_LIST_SCREEN_MASS"
        component={SignUpOptionsListScreen}
        initialParams={{
          source: SignUpOptionsListVersion.MASS_ATTENDANCE,
        }}
      />
      <Stack.Screen
        name="SIGN_UP_OPTIONS_LIST_SCREEN_CHURCH_TEACHING"
        component={SignUpOptionsListScreen}
        initialParams={{
          source: SignUpOptionsListVersion.CHURCH_TEACHINGS,
        }}
      />
      <Stack.Screen
        name="SIGN_UP_OPTIONS_LIST_SCREEN_DATING_INTENTION"
        component={SignUpOptionsListScreen}
        initialParams={{
          source: SignUpOptionsListVersion.DATING_INTENTIONS,
        }}
      />

      <Stack.Screen
        name="SIGN_UP_WELCOME_SCREEN"
        component={SignUpWelcomeScreen}
        initialParams={{
          version: 3,
        }}
      />
      <Stack.Screen
        name="SIGN_UP_SUBSCRIPTION_PROMPT"
        component={SubscriptionPrompt}
        initialParams={{
          type: 'signup',
        }}
      />
      <Stack.Screen name="AUTH_LOADING" component={Loader} />
    </Stack.Navigator>
  )
}
