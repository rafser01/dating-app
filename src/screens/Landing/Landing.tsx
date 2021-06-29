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
import { Button } from 'react-native-paper'
import { LandingProps } from './Landing.props'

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
            mode="contained"
            uppercase={false}
            style={{ marginTop: 20 }}
            onPress={() => navigation.push('SIGN_UP_PHONE_NUMBER_SCREEN')}>
            Create account
          </Button>
          <Button
            mode="text"
            uppercase={false}
            color="white"
            style={{ marginTop: 10 }}
            onPress={() => navigation.push('SIGN_IN_SCREEN')}>
            Sign in
          </Button>
        </LandingActions>
      </LandingSafeArea>
    </LandingContainer>
  )
}

export default LandingScreen
