import React from 'react'
import { translate } from '../../i18n'
// import { ampli } from '../../ampli'
import { StyleSheet, View, Text, Image, TouchableOpacity } from 'react-native'
import GrapeFadedImage from '../../assets/images/grapes-faded-bg.png'
import { theme, typography } from '../../theme'
import { scale } from '../../utils/media'
import { SignUpWelcomeVersion } from './SignUpWelcomeScreen.props'
import { TxKeyPath } from '../../i18n/i18n'
import { Color } from '../../theme/color'
import { ampli } from '../../ampli'
import { addAuthBreadCrumbs } from '../../utils/sentry'
import { Box } from '../../components/Box'

const styles = StyleSheet.create({
  welcomeContainer: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
  },
  welcomeInnerContainer: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 5,
    paddingHorizontal: 10,
  },
  welcomeText: {
    fontWeight: '700',
    color: Color.BLACK,
    letterSpacing: -1.57,
    fontSize: 38,
    marginBottom: 42,
    marginLeft: 8,
    marginRight: 8,
    fontFamily: typography.sourceSerif4,
    lineHeight: 40,
  },
  welcomeGrapeImage: {
    height: 200,
    width: 200,
    resizeMode: 'contain',
  },
  welcomeButton: {
    height: scale(100),
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.colors.primary,
  },
  welcomeButtonText: {
    fontStyle: 'normal',
    fontWeight: 'bold',
    color: Color.WHITE,
    fontSize: 16,
  },
})

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const SignUpWelcomeScreen = ({ navigation, route }: any) => {
  let version = 0
  if (route?.params?.version) {
    version = route.params.version
  }

  let titleText: TxKeyPath = 'signupWelcomeScreen.title_1'
  let continueText: TxKeyPath = 'signupWelcomeScreen.continue_1'
  let nextScreen = 'SIGN_UP_NAME_SCREEN'
  if (version == SignUpWelcomeVersion.WELCOME) {
    titleText = 'signupWelcomeScreen.title_1'
    continueText = 'signupWelcomeScreen.continue_1'
    nextScreen = 'SIGN_UP_NAME_SCREEN'
  } else if (version == SignUpWelcomeVersion.ADDING_BASIC_INFO) {
    titleText = 'signupWelcomeScreen.title_2'
    continueText = 'signupWelcomeScreen.continue_2'
    nextScreen = 'SIGN_UP_LOCATION_SCREEN'
  } else if (version == SignUpWelcomeVersion.PROFILES_WITH_PERSONALITY) {
    titleText = 'signupWelcomeScreen.profilesWithPersonalityLeadToBetterConvos'
    continueText = 'signupWelcomeScreen.continue_3'
    nextScreen = 'SIGN_UP_PHOTOS_SCREEN'
  }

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
    }
    navigation.navigate(nextScreen)
  }

  return (
    <>
      <View style={styles.welcomeContainer}>
        <View style={styles.welcomeInnerContainer}>
          <Text style={styles.welcomeText}>{translate(titleText)}</Text>
          <Box justifyContent="center" alignItems="center" marginTop={'xxl'}>
            <Image style={styles.welcomeGrapeImage} source={GrapeFadedImage} />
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
