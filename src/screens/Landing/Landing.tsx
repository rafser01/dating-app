import React, { useState } from 'react'
import { StyleSheet } from 'react-native'

import {
  LandingContainer,
  LandingSafeArea,
  LandingActions,
  LandingPolicy,
  LandingLogoContainer,
} from './Loading.styled'
import LandingLogo from '../../assets/icons/gather_logo_v2.png'
import { LandingProps } from './Landing.props'
import Button from '../../components/Button'
import WebViewModal from '../../components/WebViewModal'
import { Color } from '../../theme/color'
import { testAutomationIds, Url } from '../../constants'
import { theme } from '../../theme'
import { translate } from '../../i18n'
import { ampli } from '../../ampli'
import FastImage from 'react-native-fast-image'
import { addAuthBreadCrumbs } from '../../utils/sentry'

const LandingScreen = ({ navigation }: LandingProps) => {
  const [termsOfServiceVisible, setTermsOfServiceVisible] = useState(false)
  const [cookiePolicyVisible, setCookiePolicyVisible] = useState(false)
  const [privacyPolicyVisible, setPrivacyPolicyVisible] = useState(false)

  return (
    <LandingContainer>
      <WebViewModal
        uri={Url.TERMS_OF_SERVICE}
        visible={termsOfServiceVisible}
        onRequestClose={() => {
          setTermsOfServiceVisible(false)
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
            color="white"
            testID={testAutomationIds.testCreateAccount}
            textProps={{
              color: Color.PURPLE,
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
          />

          <Button
            variant="text"
            testID={testAutomationIds.testSignIn}
            onPress={() => {
              addAuthBreadCrumbs('LANDING_SCREEN', 'click', 'Click Sign In')
              ampli.clickSignIn()
              navigation.push('SIGN_UP_PHONE_NUMBER_SCREEN', { login: true })
            }}
            style={styles.buttonStyle}
            mt={10}
            tx="landing.signIn"
          />
        </LandingActions>
      </LandingSafeArea>
    </LandingContainer>
  )
}

export default LandingScreen

const styles = StyleSheet.create({
  landingPolicyTextContainer: {
    color: theme.colors.white,
    textAlign: 'center',
  },
  buttonStyle: { borderWidth: 2, borderColor: theme.colors.white },
  logoImage: { alignSelf: 'center', height: 100, width: 500 },
})
