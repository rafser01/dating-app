import React from 'react'
import { translate } from '../../i18n'
// import { ampli } from '../../ampli'
import {
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  Platform,
} from 'react-native'
import { palette, typography } from '../../theme'
import { scale } from '../../utils/media'
import { SignUpWelcomeVersion } from './SignUpWelcomeScreen.props'
import { TxKeyPath } from '../../i18n/i18n'
import { ampli } from '../../ampli'
import { addAuthBreadCrumbs } from '../../utils/sentry'
import { Box } from '../../components/Box'
import {
  REFERRAL_LINK,
  REFERRAL_LINK_PREMIUM_1,
  SCREEN_WIDTH,
} from '../../constants'
import { useMutation } from 'react-query'
import { validateUserProfile } from '../../fetchers/users'
import { TUserProfileCompletedResponse } from '../../fetchers/users.types'
import { useDispatch } from 'react-redux'
import { AppDispatch, RootState, getUserThunk, updateAwards } from '../../store'
import { storage } from '../../utils'
import { useSelector } from 'react-redux'
/*
 * Import all dynamic images here.
 * To enhance readability, ensure image names are similar to the screen title.
 * All images are rendered based on the value of route.params.version.
 */
import MakeYourProfileBg from '../../assets/images/WelcomeSignUp/MakeYourProfileBg.png'
import MoreYouShareBg from '../../assets/images/WelcomeSignUp/MoreYouShareBg.png'
import ShowOffThePersonsBg from '../../assets/images/WelcomeSignUp/ShowOffThePersonBg.png'
import AllDoneBg from '../../assets/images/WelcomeSignUp/AllDoneBg.png'
import { IS_BIG_SCREEN } from '../../constants/breakpoint'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const SignUpWelcomeScreen = ({ navigation, route }: any) => {
  let version = 0
  if (route?.params?.version) {
    version = route.params.version
  }
  const { user } = useSelector((state: RootState) => state.auth)
  let titleText: TxKeyPath = 'signupWelcomeScreen.title_1'
  let continueText: TxKeyPath = 'signupWelcomeScreen.continue_1'
  let nextScreen = 'SIGN_UP_NAME_SCREEN'
  let dynamicImage = MakeYourProfileBg
  if (version == SignUpWelcomeVersion.WELCOME) {
    titleText = 'signupWelcomeScreen.title_1'
    continueText = 'signupWelcomeScreen.continue_1'
    nextScreen = 'SIGN_UP_NAME_SCREEN'
    dynamicImage = MakeYourProfileBg
  } else if (version == SignUpWelcomeVersion.ADDING_BASIC_INFO) {
    titleText = 'signupWelcomeScreen.title_2'
    continueText = 'signupWelcomeScreen.continue_2'
    nextScreen = 'SIGN_UP_LOCATION_SCREEN'
    dynamicImage = MoreYouShareBg
  } else if (version == SignUpWelcomeVersion.PROFILES_WITH_PERSONALITY) {
    titleText =
      'signupWelcomeScreen.show_off_the_person_behind_the_profile_with_pics'
    continueText = 'signupWelcomeScreen.fillOutYourProfile'
    nextScreen = 'SIGN_UP_PHOTOS_SCREEN'
    dynamicImage = ShowOffThePersonsBg
  } else if (version == SignUpWelcomeVersion.START_SENDING_LIKES) {
    titleText = 'welcome.title3'
    continueText = 'welcome.startSendingLikes'
    nextScreen = 'DONE'
    dynamicImage = AllDoneBg
  }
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

  const onPressContinue = () => {
    if (nextScreen == 'SIGN_UP_NAME_SCREEN') {
      ampli.fillWelcome()
      addAuthBreadCrumbs('SIGN_UP_NEW_WELCOME_SCREEN', 'click', 'Fill  Welcome')
    } else if (nextScreen == 'SIGN_UP_LOCATION_SCREEN') {
      ampli.fillBasicInfoIntro()
      addAuthBreadCrumbs(
        'SIGN_UP_NEW_WELCOME_SCREEN',
        'click',
        'Fill Basic Info Intro'
      )
    } else if (nextScreen == 'SIGN_UP_PHOTOS_SCREEN') {
      ampli.fillPersonalityLeadIntro()
      addAuthBreadCrumbs(
        'SIGN_UP_NEW_WELCOME_SCREEN',
        'click',
        'Fill Personality Lead Intro'
      )
    } else if (nextScreen == 'DONE') {
      mutateValidateUserProfile()
      addAuthBreadCrumbs('SIGN_UP_WELCOME_SCREEN', 'click', 'Finish Onboarding')
    }
    if (nextScreen != 'DONE') {
      navigation.navigate(nextScreen)
    }
  }

  return (
    <>
      <View style={styles.welcomeContainer}>
        <View style={styles.welcomeInnerContainer}>
          <Text style={styles.welcomeText}>{translate(titleText)}</Text>
          <Box justifyContent="center" alignItems="center" marginTop={'xxl'}>
            <Image style={styles.welcomeImageStyle} source={dynamicImage} />
          </Box>
        </View>

        <TouchableOpacity
          style={styles.welcomeButton}
          onPress={onPressContinue}>
          <Text style={styles.welcomeButtonText}>
            {translate(continueText)}
          </Text>
        </TouchableOpacity>
      </View>
    </>
  )
}

export default SignUpWelcomeScreen

const styles = StyleSheet.create({
  welcomeContainer: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: SCREEN_WIDTH * 0.085,
    paddingLeft: 5,
  },
  welcomeInnerContainer: {
    flex: 1,
    width: '100%',
    flexDirection: 'column',
    justifyContent: 'center',
  },
  welcomeText: {
    fontWeight: Platform.OS == 'ios' ? '700' : '100',
    color: palette.black,
    letterSpacing: -0.05,
    fontSize: SCREEN_WIDTH * 0.0675 * 1.1675,
    marginBottom: 42,
    fontFamily:
      Platform.OS == 'ios' ? typography.sourceSerif4 : 'SourceSerif4_36pt-Bold',
    lineHeight: IS_BIG_SCREEN ? 41 : 38,
    textAlign: 'left',
  },
  welcomeImageStyle: {
    height: SCREEN_WIDTH * 0.73,
    width: SCREEN_WIDTH * 0.73,
    resizeMode: 'contain',
  },
  welcomeButton: {
    height: scale(100),
    width: SCREEN_WIDTH,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: palette.primary,
    position: 'absolute',
    bottom: 0,
  },
  welcomeButtonText: {
    fontStyle: 'normal',
    fontWeight: 'bold',
    color: palette.white,
    fontSize: 16,
  },
})
