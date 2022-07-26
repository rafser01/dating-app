import React, { useState } from 'react'
import { StyleSheet } from 'react-native'
import {
  LandingContainer,
  LandingSafeArea,
  LandingTitle,
  LandingActions,
  LandingPolicy,
  LandingLogoContainer,
  LandingImage,
} from './Loading.styled'
import LandingLogo from '../../assets/icons/new-logo.png'
import { LandingProps } from './Landing.props'
import Button from '../../components/Button'
import WebViewModal from '../../components/WebViewModal'
import { Color } from '../../theme/color'
import { testAutomationIds, Url } from '../../constants'
import { theme } from '../../theme'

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
          <LandingImage source={LandingLogo} />
          <LandingTitle>Gather</LandingTitle>
        </LandingLogoContainer>
        <LandingActions>
          <LandingPolicy style={styles.landingPolicyTextContainer}>
            By signing up for Gather, you agree to our{' '}
            <LandingPolicy
              underline
              onPress={() => setTermsOfServiceVisible(true)}>
              Terms of Service
            </LandingPolicy>
            . Learn how we process your data in our{' '}
            <LandingPolicy
              underline
              onPress={() => setPrivacyPolicyVisible(true)}>
              Privacy Policy
            </LandingPolicy>{' '}
            and{' '}
            <LandingPolicy
              underline
              onPress={() => setCookiePolicyVisible(true)}>
              Cookie Policy
            </LandingPolicy>
            .
          </LandingPolicy>
          <Button
            color="white"
            testID={testAutomationIds.testCreateAccount}
            textProps={{
              color: Color.PURPLE,
            }}
            onPress={async () => {
              navigation.push('SIGN_UP_PHONE_NUMBER_SCREEN')
            }}
            mt={20}>
            Create account
          </Button>
          <Button
            variant="text"
            testID={testAutomationIds.testSignIn}
            onPress={() =>
              navigation.push('SIGN_UP_PHONE_NUMBER_SCREEN', { login: true })
            }
            style={styles.buttonStyle}
            mt={10}>
            Sign in
          </Button>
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
})
