import React from 'react'
import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native'
import FastImage from 'react-native-fast-image'

import { useMutation } from 'react-query'
import { useDispatch } from 'react-redux'

import { validateUserProfile } from '../../fetchers/users'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants/layout'
import { IS_BIG_SCREEN } from '../../constants/breakpoint'
import CheckIcon from '../../assets/icons/checkmark_v2.png'
import LandingLogo from '../../assets/icons/gather_logo_v2_deep_purple.png'

import { TUserProfileCompletedResponse } from '../../fetchers/users.types'
import { getUserThunk, updateAwards } from '../../store/user/User.slice'
import { AppDispatch, RootState } from '../../store'
import { Color } from '../../theme/color'
import { theme } from '../../theme'
import { translate } from '../../i18n'
import { ampli } from '../../ampli'
import { useSelector } from 'react-redux'
import { storage } from '../../utils'
import { REFERRAL_LINK, REFERRAL_LINK_PREMIUM_1 } from '../../constants'
import { addAuthBreadCrumbs } from '../../utils/sentry'

const WelcomeScreen = () => {
  const { user } = useSelector((state: RootState) => state.auth)
  const dispatch = useDispatch<AppDispatch>()
  const { mutate: mutateValidateUserProfile } = useMutation(
    () => validateUserProfile(),
    {
      onSuccess: async (response: TUserProfileCompletedResponse) => {
        dispatch(getUserThunk())
        // Will automatically navigate to the primary navigator once the condition becomes true in Root Navigator
        // Based on profile_true , token.
        ampli.identify(undefined, {
          is_profile_completed: response.profile_completed,
        })
        ampli.agreeGuidelines({
          is_profile_completed: response.profile_completed,
        })
        if (
          response.referral_premium1 &&
          typeof response.referral_premium1 == 'string' &&
          response.referral_premium1.toLocaleLowerCase().includes('applied')
        ) {
          dispatch(updateAwards('premium1'))
          const premium_referral_deeplink = await storage.getString(
            REFERRAL_LINK_PREMIUM_1
          )
          let referrer_phone = ''
          if (
            premium_referral_deeplink &&
            premium_referral_deeplink.includes('from')
          ) {
            referrer_phone = premium_referral_deeplink.split('from=')[1]
          }
          ampli.installedViaAReferralLink({
            type: 'one_month_trial',
            phone: user?.mobile_number,
            referrerPhone: referrer_phone || '', // add referrer phone // TODO:
          })
        } else if (
          response.referral_premium1 &&
          typeof response.referral_premium1 == 'string' &&
          response.referral_premium1.toLocaleLowerCase().includes('denied')
        ) {
          const premium1_applied = await storage.getString(
            REFERRAL_LINK_PREMIUM_1
          )
          if (premium1_applied) {
            dispatch(updateAwards('premium1_failed'))
          }
          const premium_referral_link = await storage.getString(
            REFERRAL_LINK_PREMIUM_1
          )
          ampli.awardDenied({
            referral_link: premium_referral_link,
          })
        }
        await storage.remove(REFERRAL_LINK)
        await storage.remove(REFERRAL_LINK_PREMIUM_1)
      },
    }
  )

  const handleLogin = async () => {
    mutateValidateUserProfile()
    addAuthBreadCrumbs('SIGN_UP_WELCOME_SCREEN', 'click', 'Finish Onboarding')
  }

  return (
    <SafeAreaView style={styles.container}>
      <View
        // showsVerticalScrollIndicator={false}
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
            <Text style={styles.title}>{translate('welcome.intentional')}</Text>
          </View>
          <Text style={styles.subTitle}>
            {translate('welcome.intentionalDescription')}
          </Text>
        </View>
        <View>
          <View style={styles.rules}>
            <FastImage
              source={CheckIcon}
              resizeMode="contain"
              style={styles.checkIconStyle}
            />
            <Text style={styles.title}>{translate('welcome.fun')}</Text>
          </View>
          <Text style={styles.subTitle}>
            {translate('welcome.funDescription')}
          </Text>
        </View>

        <TouchableOpacity
          testID="testIAgree"
          onPress={handleLogin}
          style={styles.button}>
          <Text style={styles.buttonText}>{translate('welcome.iAgree')}</Text>
        </TouchableOpacity>
      </View>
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
    marginTop: 30,
  },
  button: {
    backgroundColor: Color.PURPLE,
    width: SCREEN_WIDTH * 0.8,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 25,
    position: 'absolute',
    top: SCREEN_HEIGHT - SCREEN_HEIGHT * 0.15,
  },
  buttonText: {
    color: theme.colors.white,
    fontSize: 18,
  },
  scrollViewStyle: {
    width: '100%',
    height: '100%',
    flexDirection: 'column',
    flex: 1,
  },
  landingLogoContainer: {
    paddingTop: SCREEN_HEIGHT * 0.15,
    height: SCREEN_HEIGHT * 0.2,
    justifyContent: 'center',
    alignSelf: 'center',
  },
  logoStyle: { width: 350, height: 100 },
  welcomeContainer: {
    marginTop: 30,
    flexDirection: 'column',
    alignSelf: 'center',
  },
  welcomeText: {
    fontSize: IS_BIG_SCREEN ? 34 : 30,
    fontWeight: '700',
  },
  reviewText: {
    fontSize: IS_BIG_SCREEN ? 16 : 14,
    color: theme.colors.grey3,
    paddingTop: 10,
  },
  checkIconStyle: { width: 20, height: 20, marginRight: 10 },
})
