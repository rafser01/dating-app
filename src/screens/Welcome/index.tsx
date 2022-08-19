import React from 'react'
import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native'
import FastImage from 'react-native-fast-image'

import { useMutation, useQueryClient } from 'react-query'
import { useDispatch } from 'react-redux'

import { validateUserProfile } from '../../fetchers/users'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants/layout'
import { IS_BIG_SCREEN } from '../../constants/breakpoint'
import CheckIcon from '../../assets/icons/checkmark.png'
import LandingLogo from '../../assets/icons/new-logo-purple.png'
import * as Amplitude from 'expo-analytics-amplitude'
import { AMPLITUDE_AGREE_GUIDELINES } from '../../constants/amplitude'
import { TUserProfileCompletedResponse } from '../../fetchers/users.types'
import { getUserThunk } from '../../store/user/User.slice'
import { AppDispatch } from '../../store'
import { Color } from '../../theme/color'
import { theme } from '../../theme'
import { translate } from '../../i18n'

const WelcomeScreen = () => {
  const queryClient = useQueryClient()
  const dispatch = useDispatch<AppDispatch>()
  const { mutate: mutateValidateUserProfile } = useMutation(
    () => validateUserProfile(),
    {
      onSuccess: async (response: TUserProfileCompletedResponse) => {
        await queryClient.invalidateQueries(['Me'])
        dispatch(getUserThunk())
        // Will automatically navigate to the primary navigator once the condition becomes true in Root Navigator
        // Based on profile_true , token.
        Amplitude.setUserPropertiesAsync({
          is_profile_completed: response.profile_completed,
        })
        Amplitude.logEventWithPropertiesAsync(AMPLITUDE_AGREE_GUIDELINES, {
          is_profile_completed: response.profile_completed,
        })
      },
    }
  )

  const handleLogin = async () => {
    await mutateValidateUserProfile()
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={styles.scrollViewStyle}>
        <View style={styles.landingLogoContainer}>
          <FastImage
            source={LandingLogo}
            resizeMode="contain"
            style={styles.logoStyle}
          />
        </View>
        <View style={styles.welcomeContainer}>
          <Text style={styles.welcomeText}>
            {translate('welcome.welcomeToGather')}
          </Text>
          <Text style={styles.reviewText}>
            {translate('welcome.reviewGuideLines')}
          </Text>
        </View>
        <View>
          <View style={styles.rules}>
            <FastImage
              source={CheckIcon}
              resizeMode="contain"
              style={styles.checkIconStyle}
            />
            <Text style={styles.title}>{translate('welcome.meaningful')}</Text>
          </View>
          <Text style={styles.subTitle}>
            {translate('welcome.description')}
          </Text>
        </View>
        <View>
          <View style={styles.rules}>
            <FastImage
              source={CheckIcon}
              resizeMode="contain"
              style={styles.checkIconStyle}
            />
            <Text style={styles.title}>{translate('common.catholic')}</Text>
          </View>
          <Text style={styles.subTitle}>{translate('welcome.beKind')}</Text>
        </View>
        <View>
          <View style={styles.rules}>
            <FastImage
              source={CheckIcon}
              resizeMode="contain"
              style={styles.checkIconStyle}
            />
            <Text style={styles.title}>{translate('common.safe')}</Text>
          </View>
          <Text style={styles.subTitle}>{translate('welcome.beCareful')}</Text>
        </View>

        <TouchableOpacity
          testID="testIAgree"
          onPress={handleLogin}
          style={styles.button}>
          <Text style={styles.buttonText}>{translate('welcome.iAgree')}</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  )
}

export default WelcomeScreen

const styles = StyleSheet.create({
  container: {
    width: SCREEN_WIDTH * 0.8,
    height: SCREEN_HEIGHT,
    flexDirection: 'column',
    marginHorizontal: SCREEN_WIDTH * 0.1,
  },
  title: {
    fontSize: IS_BIG_SCREEN ? 22 : 16,
    fontWeight: '600',
  },
  subTitle: {
    fontSize: IS_BIG_SCREEN ? 15 : 13,
    color: theme.colors.grey3,
    lineHeight: 24,
  },
  rules: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 5,
    marginTop: 20,
  },
  button: {
    backgroundColor: Color.PURPLE,
    width: SCREEN_WIDTH * 0.8,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 25,
    marginVertical: '20%',
  },
  buttonText: {
    color: theme.colors.white,
    fontSize: 18,
  },
  scrollViewStyle: {
    width: '100%',
    height: '100%',
    flexDirection: 'column',
  },
  landingLogoContainer: { marginTop: '30%', marginBottom: 10 },
  logoStyle: { width: 70, height: 70 },
  welcomeContainer: { marginVertical: 10, flexDirection: 'column' },
  welcomeText: {
    fontSize: IS_BIG_SCREEN ? 34 : 28,
    fontWeight: '700',
  },
  reviewText: {
    fontSize: IS_BIG_SCREEN ? 16 : 14,
    color: theme.colors.grey3,
    paddingTop: 10,
  },
  checkIconStyle: { width: 20, height: 20, marginRight: 10 },
})
