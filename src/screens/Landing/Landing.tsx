import React, { useEffect } from 'react'
import {
  LandingContainer,
  LandingSafeArea,
  LandingTitle,
  LandingSubTitle,
  LandingActions,
  LandingPolicy,
} from './Loading.styled'
import LandingBackgroundImage from '../../assets/images/landing.png'
import { LandingProps } from './Landing.props'
import Button from '../../components/Button'
import WebViewModal from '../../components/WebViewModal'
import { useState } from 'react'
import {
  COOKIE_POLICY_URL,
  PRIVACY_POLICY_URL,
  TERMS_OF_SERVICE_URL,
} from '../../constants/urls'
import { useUserContext } from '../../contexts/user'
import { PermissionHandler } from '../../utils/permission-handler'

const LandingScreen = ({ navigation }: LandingProps) => {
  const { updateUserLocation } = useUserContext()
  const [isLocationEnabled, setIsLocationEnabled] = useState<boolean>(false)
  const [termsOfServiceVisible, setTermsOfServiceVisible] = useState(false)
  const [cookiePolicyVisible, setCookiePolicyVisible] = useState(false)
  const [privacyPolicyVisible, setPrivacyPolicyVisible] = useState(false)

  useEffect(() => {
    (async () => {
      const permission = await PermissionHandler.requestLocationPermission()
      setIsLocationEnabled(permission)
    })()
  })

  useEffect(() => {
    if (isLocationEnabled) {
      updateUserLocation()
    }
  }, [isLocationEnabled])

  return (
    <LandingContainer source={LandingBackgroundImage}>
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
        <LandingTitle>gather</LandingTitle>
        <LandingSubTitle>start online, end offline</LandingSubTitle>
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
            onPress={() => navigation.push('SIGN_UP_PHONE_NUMBER_SCREEN')}
            mt={20}>
            Create account
          </Button>
          <Button
            variant="text"
            onPress={() =>
              navigation.push('SIGN_UP_PHONE_NUMBER_SCREEN', { login: true })
            }
            mt={10}>
            Sign in
          </Button>
        </LandingActions>
      </LandingSafeArea>
    </LandingContainer>
  )
}

export default LandingScreen
