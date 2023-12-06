import React, { useEffect, useState } from 'react'
import { ImageBackground, StyleSheet } from 'react-native'

import {
  LandingSafeArea,
  LandingActions,
  LandingPolicy,
  LandingLogoContainer,
} from './Loading.styled'
import LandingBG from '../../assets/images/landing.png'
import LandingLogo from '../../assets/icons/gather_logo_v2.png'
import { LandingProps } from './Landing.props'
import Button from '../../components/Button'
import WebViewModal from '../../components/WebViewModal'
import { testAutomationIds, Url } from '../../constants'
import { palette, theme, typography } from '../../theme'
import { translate } from '../../i18n'
import { ampli } from '../../ampli'
import FastImage from 'react-native-fast-image'
import { addAuthBreadCrumbs } from '../../utils/sentry'
import { Box } from '../../components/Box'
import { RestyleText } from '../../components/ReStyleText'
import { dynamicCSS } from '../../utils/styleUtils'
import { IS_BIG_SCREEN } from '../../constants/breakpoint'
import { storage } from '../../utils'
import { DeleteSuccess } from '../../components/PauseAccountModal/DeleteSuccessFull'

const LandingScreen = ({ navigation }: LandingProps) => {
  const [termsOfServiceVisible, setTermsOfServiceVisible] = useState(false)
  const [cookiePolicyVisible, setCookiePolicyVisible] = useState(false)
  const [privacyPolicyVisible, setPrivacyPolicyVisible] = useState(false)
  const [isDeletedModal, setDeletedConfirmModalVisibility] =
    useState<boolean>(false)
  useEffect(() => {
    storage.getString('isDeleted').then((r) => {
      if (r) {
        setDeletedConfirmModalVisibility(true)
        storage.remove('isDeleted')
      }
    })
  }, [])

  return (
    <ImageBackground style={dynamicCSS('flex', 1)} source={LandingBG}>
      <WebViewModal
        uri={Url.TERMS_OF_SERVICE}
        visible={termsOfServiceVisible}
        onRequestClose={() => {
          setTermsOfServiceVisible(false)
        }}
      />
      <DeleteSuccess
        visible={isDeletedModal}
        onCloseModal={() => {
          setDeletedConfirmModalVisibility(false)
        }}
      />
      <WebViewModal
        uri={Url.COOKIE_POLICY}
        visible={cookiePolicyVisible}
        onRequestClose={() => {
          setCookiePolicyVisible(false)
        }}
      />
      <WebViewModal
        uri={Url.PRIVACY_POLICY}
        visible={privacyPolicyVisible}
        onRequestClose={() => {
          setPrivacyPolicyVisible(false)
        }}
      />
      <LandingSafeArea>
        <LandingLogoContainer>
          <FastImage
            style={styles.logoImage}
            resizeMode="contain"
            source={LandingLogo}
          />
          <Box justifyContent="center" alignItems="center">
            <RestyleText
              fontFamily={typography['poppins-semibold']}
              color="white"
              fontSize={18}>
              {translate('landing.funInternationalCatholic')}
            </RestyleText>
          </Box>
        </LandingLogoContainer>
        <LandingActions>
          <LandingPolicy style={styles.landingPolicyTextContainer}>
            {translate('landing.signupAgree')}
            <LandingPolicy
              underline
              onPress={() => setTermsOfServiceVisible(true)}>
              {translate('landing.terms')}
            </LandingPolicy>
            {translate('landing.learnHowWeProcessYourData')}
            <LandingPolicy
              underline
              onPress={() => setPrivacyPolicyVisible(true)}>
              {translate('landing.privacyPolicy')}
            </LandingPolicy>
            {translate('landing.and')}
            <LandingPolicy
              underline
              onPress={() => setCookiePolicyVisible(true)}>
              {translate('landing.cookiePolicy')}
            </LandingPolicy>
            .
          </LandingPolicy>
          <Button
            color={palette.primary}
            testID={testAutomationIds.testCreateAccount}
            textProps={{
              color: palette.white,
              font: 'poppins-semibold',
              size: IS_BIG_SCREEN ? 15 : 14,
            }}
            onPress={() => {
              addAuthBreadCrumbs(
                'LANDING_SCREEN',
                'click',
                'Click Create account'
              )
              ampli.clickCreateAccount()
              navigation.push('SIGN_UP_PHONE_NUMBER_SCREEN')
            }}
            mt={20}
            tx="landing.createAccount"
            style={styles.createAccountButton}
          />

          <Button
            variant="text"
            testID={testAutomationIds.testSignIn}
            onPress={() => {
              addAuthBreadCrumbs('LANDING_SCREEN', 'click', 'Click Sign In')
              ampli.clickSignIn()
              navigation.push('SIGN_UP_PHONE_NUMBER_SCREEN', { login: true })
            }}
            textProps={{
              color: palette.white,
              font: 'poppins-semibold',
              size: IS_BIG_SCREEN ? 15 : 14,
              weight: '700',
            }}
            style={styles.buttonStyle}
            mt={10}
            tx="landing.signIn"
          />
        </LandingActions>
      </LandingSafeArea>
    </ImageBackground>
    // </LandingContainer>
  )
}

export default LandingScreen

const styles = StyleSheet.create({
  landingPolicyTextContainer: {
    color: theme.colors.white,
    textAlign: 'center',
    fontSize: 13,
    fontFamily: typography.poppins,
  },
  buttonStyle: {},
  logoImage: { alignSelf: 'center', height: 100, width: 500 },
  createAccountButton: { height: 50, marginHorizontal: 20 },
})
