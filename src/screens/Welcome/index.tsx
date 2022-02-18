import React from 'react'
import {
  View,
  Text,
  SafeAreaView,
  Image,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native'
import { useMutation } from 'react-query'

import { validateUserProfile } from '../../fetchers/users'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants/layout'
import { useAuthContext } from '../../contexts/auth/auth.context'
import { IS_BIG_SCREEN } from '../../constants/breakpoint'
import CheckIcon from '../../assets/icons/checkmark.png'
import LandingLogo from '../../assets/icons/new-logo-purple.png'
import * as Amplitude from 'expo-analytics-amplitude'
import { AMPLITUDE_AGREE_GUIDELINES } from '../../constants/amplitude'
import messageHandler from '../../utils/message-handler'
import { TUserProfileCompletedResponse } from '../../fetchers/users.types'

const WelcomeScreen = () => {
  const { setIsLoggedIn, setIsProfileCompleted } = useAuthContext()

  const { mutate: mutateValidateUserProfile } = useMutation(
    () => validateUserProfile(),
    {
      onSuccess: (response: TUserProfileCompletedResponse) => {
        setIsLoggedIn(true)
        setIsProfileCompleted(response.profile_completed)
        Amplitude.setUserPropertiesAsync({
          is_profile_completed: response.profile_completed,
        })
        Amplitude.logEventWithPropertiesAsync(AMPLITUDE_AGREE_GUIDELINES, {
          is_profile_completed: response.profile_completed,
        })
      },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      onError: (err: any) => {
        messageHandler.danger(JSON.stringify(err.response.data), false)
      },
    }
  )

  const handleLogin = async () => {
    await mutateValidateUserProfile()
  }

  return (
    <SafeAreaView
      style={{
        width: SCREEN_WIDTH * 0.8,
        height: SCREEN_HEIGHT,
        flexDirection: 'column',
        marginHorizontal: SCREEN_WIDTH * 0.1,
      }}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{
          width: '100%',
          height: '100%',
          flexDirection: 'column',
        }}>
        <View style={{ marginTop: '30%', marginBottom: 10 }}>
          <Image
            source={LandingLogo}
            resizeMode="contain"
            style={{ width: 70, height: 70 }}
          />
        </View>
        <View style={{ marginVertical: 10, flexDirection: 'column' }}>
          <Text
            style={{
              fontSize: IS_BIG_SCREEN ? 34 : 28,
              fontWeight: '700',
            }}>
            Welcome to Gather
          </Text>
          <Text
            style={{
              fontSize: IS_BIG_SCREEN ? 16 : 14,
              color: 'gray',
              paddingTop: 10,
            }}>
            Please review and follow our guidelines
          </Text>
        </View>
        <View>
          <View style={styles.rules}>
            <Image
              source={CheckIcon}
              resizeMode="contain"
              style={{ width: 20, height: 20, marginRight: 10 }}
            />
            <Text style={styles.title}>Meaningful</Text>
          </View>
          <Text style={styles.subTitle}>
            Real, meaningful relationships happen in real life. Meet and chat
            here, but don&apos;t let it stay here.
          </Text>
        </View>
        <View>
          <View style={styles.rules}>
            <Image
              source={CheckIcon}
              resizeMode="contain"
              style={{ width: 20, height: 20, marginRight: 10 }}
            />
            <Text style={styles.title}>Catholic</Text>
          </View>
          <Text style={styles.subTitle}>
            Be kind and respectful and keep with Church teachings. Talk and
            listen as Christ would.
          </Text>
        </View>
        <View>
          <View style={styles.rules}>
            <Image
              source={CheckIcon}
              resizeMode="contain"
              style={{ width: 20, height: 20, marginRight: 10 }}
            />
            <Text style={styles.title}>Safe</Text>
          </View>
          <Text style={styles.subTitle}>
            Be careful about sharing info. We all want to make real
            relationships in person but safety comes first.
          </Text>
        </View>

        <TouchableOpacity onPress={handleLogin} style={styles.button}>
          <Text style={styles.buttonText}>I Agree</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  )
}

export default WelcomeScreen

const styles = StyleSheet.create({
  title: {
    fontSize: IS_BIG_SCREEN ? 22 : 16,
    fontWeight: '600',
  },
  subTitle: {
    fontSize: IS_BIG_SCREEN ? 15 : 13,
    color: 'gray',
    lineHeight: 24,
  },
  rules: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 5,
    marginTop: 20,
  },
  button: {
    backgroundColor: '#842BD7',
    width: SCREEN_WIDTH * 0.8,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 25,
    marginVertical: '20%',
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
  },
})
