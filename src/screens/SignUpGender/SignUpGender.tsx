import React from 'react'
import { useState } from 'react'
import SignUpTemplate from '../../templates/SignUpTemplate'
import { SignUpGenderProps } from './SignUpGender.props'

import {
  UserGenderStepText,
  UserGenderStepButton,
  UserGenderStepContainerButtons,
  UserGenderStepButtonText,
} from './SignUpGender.styled'

const SignUpGenderScreen = ({ navigation }: SignUpGenderProps) => {
  const [disabled, setDisabled] = useState(false)
  const [seletedGender, setSelectedGender] = useState<'MAN' | 'WOMAN'>()

  return (
    <SignUpTemplate
      title="What's your gender?"
      disabled={disabled || !seletedGender}
      onNextPress={() => navigation.navigate('SIGN_UP_PHOTOS_SCREEN')}>
      <UserGenderStepContainerButtons>
        <UserGenderStepButton
          onPress={() => setSelectedGender('MAN')}
          touched={seletedGender === 'MAN'}>
          <UserGenderStepButtonText touched={seletedGender === 'MAN'}>
            Man
          </UserGenderStepButtonText>
        </UserGenderStepButton>

        <UserGenderStepButton
          onPress={() => setSelectedGender('WOMAN')}
          touched={seletedGender === 'WOMAN'}>
          <UserGenderStepButtonText touched={seletedGender === 'WOMAN'}>
            Woman
          </UserGenderStepButtonText>
        </UserGenderStepButton>
      </UserGenderStepContainerButtons>

      <UserGenderStepText>{"This can't be changed later"}</UserGenderStepText>
    </SignUpTemplate>
  )
}

export default SignUpGenderScreen
