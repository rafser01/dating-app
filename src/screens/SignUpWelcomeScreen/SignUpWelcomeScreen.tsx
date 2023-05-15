import React from 'react'
import { SignUpWelcomeScreenProps } from './SignUpWelcomeScreen.props'
import { translate } from '../../i18n'
// import { ampli } from '../../ampli'
import {
  WelcomeButton,
  WelcomeButtonText,
  WelcomeContainer,
  WelcomeGrapeImage,
  WelcomeInnerContainer,
  WelcomeText,
} from './SignUpWelcomeScreen.styled'
import GrapeFadedImage from '../../assets/images/grapes-faded-bg.png'

const SignUpWelcomeScreen = ({ navigation }: SignUpWelcomeScreenProps) => {
  const onPressContinue = () => {
    navigation.navigate('SIGN_UP_NAME_SCREEN')
  }

  return (
    <>
      <WelcomeContainer>
        <WelcomeInnerContainer>
          <WelcomeText>{translate('signupWelcomeScreen.title')}</WelcomeText>
          <WelcomeGrapeImage source={GrapeFadedImage} />
        </WelcomeInnerContainer>

        <WelcomeButton onPress={onPressContinue}>
          <WelcomeButtonText>
            {translate('signupWelcomeScreen.continue')}
          </WelcomeButtonText>
        </WelcomeButton>
      </WelcomeContainer>
    </>
  )
}

export default SignUpWelcomeScreen
