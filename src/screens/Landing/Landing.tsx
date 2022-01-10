import React, { useState, useEffect } from 'react'
import { Image } from 'react-native'
import {
  LandingContainer,
  LandingSafeArea,
  LandingTitle,
  LandingActions,
  LandingPolicy,
  LandingLogoContainer,
} from './Loading.styled'
import LandingLogo from '../../assets/images/gather.png'
import { LandingProps } from './Landing.props'
import Button from '../../components/Button'
import WebViewModal from '../../components/WebViewModal'
import {
  COOKIE_POLICY_URL,
  PRIVACY_POLICY_URL,
  TERMS_OF_SERVICE_URL,
} from '../../constants/urls'
import { storage } from '../../utils/storage'
import { SIGN_UP_STEP_STORAGE } from '../../constants/storage'
import { useAuthContext } from '../../contexts/auth'

const LandingScreen = ({ navigation }: LandingProps) => {
  const [termsOfServiceVisible, setTermsOfServiceVisible] = useState(false)
  const [cookiePolicyVisible, setCookiePolicyVisible] = useState(false)
  const [privacyPolicyVisible, setPrivacyPolicyVisible] = useState(false)
  const { logout, clearAuthContext } = useAuthContext()
  useEffect(() => {
    logout()
    clearAuthContext()
  }, [])

  return (
    <LandingContainer>
      <WebViewModal
        uri={TERMS_OF_SERVICE_URL}
        visible={termsOfServiceVisible}
        onRequestClose={() => {
          setTermsOfServiceVisible(false)
        }}
      />
      <WebViewModal
        uri={COOKIE_POLICY_URL}
        visible={cookiePolicyVisible}
        onRequestClose={() => {
          setCookiePolicyVisible(false)
        }}
      />
      <WebViewModal
        uri={PRIVACY_POLICY_URL}
        visible={privacyPolicyVisible}
        onRequestClose={() => {
          setPrivacyPolicyVisible(false)
        }}
      />
      <LandingSafeArea>
        <LandingLogoContainer>
          <Image
            style={{
              width: 100,
              height: 109,
              resizeMode: 'contain',
              alignSelf: 'center',
            }}
            source={LandingLogo}
          />
          <LandingTitle>Gather</LandingTitle>
        </LandingLogoContainer>
        <LandingActions>
          <LandingPolicy style={{ color: 'white', textAlign: 'center' }}>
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
            textProps={{
              color: '#842BD7',
            }}
            onPress={async () => {
              await storage.setString(
                SIGN_UP_STEP_STORAGE,
                'SIGN_UP_PHONE_NUMBER_SCREEN'
              )
              navigation.push('SIGN_UP_PHONE_NUMBER_SCREEN')
            }}
            mt={20}>
            Create account
          </Button>
          <Button
            variant="text"
            onPress={() =>
              navigation.push('SIGN_UP_PHONE_NUMBER_SCREEN', { login: true })
            }
            style={{ borderWidth: 2, borderColor: 'white' }}
            mt={10}>
            Sign in
          </Button>
        </LandingActions>
      </LandingSafeArea>
    </LandingContainer>
  )
}

export default LandingScreen
