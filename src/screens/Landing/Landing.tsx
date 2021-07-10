import React from 'react'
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

const LandingScreen = ({ navigation }: LandingProps) => {
  return (
    <LandingContainer source={LandingBackgroundImage}>
      <LandingSafeArea>
        <LandingTitle>gather</LandingTitle>
        <LandingSubTitle>start online, end offline</LandingSubTitle>
        <LandingActions>
          <LandingPolicy style={{ color: 'white', textAlign: 'center' }}>
            By signing up for Gather, you agree to our{' '}
            <LandingPolicy underline>Terms of Service</LandingPolicy>. Learn how
            we process your data in our{' '}
            <LandingPolicy underline>Privacy Policy</LandingPolicy> and{' '}
            <LandingPolicy underline>Cookie Policy</LandingPolicy>.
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
