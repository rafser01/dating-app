import React from 'react'
import { useState } from 'react'
import { useUserContext } from '../../contexts/user/user.context'
import SignUpTemplate from '../../templates/SignUpTemplate'
import messageHandler from '../../utils/message-handler'
import { SignUpGoToMassProps } from './SignUpGoToMass.props'

import {
  // UserGoToMassStepText,
  UserGoToMassStepButton,
  UserGoToMassStepContainerButtons,
  UserGoToMassStepButtonText,
} from './SignUpGoToMass.styled'

const SignUpGoToMassScreen = ({ navigation }: SignUpGoToMassProps) => {
  const [disabled, setDisabled] = useState(false)
  const [selectedGoToMass, setSelectedGoToMass] = useState<
    | 'DAILY'
    | 'WEEKLY'
    | 'MOST WEEKS'
    | 'MAJOR HOLIDAYS'
    | `I'M NOT PRACTICING`
    | `I'M NOT CATHOLIC`
  >()
  const { updateUserProfile, loadingUpdateUser } = useUserContext()

  const handleGender = async () => {
    await updateUserProfile({
      go_to_mass: selectedGoToMass,
    })
      .then(() => {
        navigation.navigate('SIGN_UP_MODE_SCREEN')
      })
      .catch((err: { message: string }) => {
        messageHandler.danger(err.message, false)
      })
  }

  return (
    <SignUpTemplate
      title="What’s your gender?"
      disabled={disabled || !selectedGoToMass}
      loading={loadingUpdateUser}
      onNextPress={handleGender}
      closeIcon={false}>
      <UserGoToMassStepContainerButtons>
        <UserGoToMassStepButton
          onPress={() => setSelectedGoToMass('DAILY')}
          touched={selectedGoToMass === 'DAILY'}>
          <UserGoToMassStepButtonText touched={selectedGoToMass === 'DAILY'}>
            Daily
          </UserGoToMassStepButtonText>
        </UserGoToMassStepButton>

        <UserGoToMassStepButton
          onPress={() => setSelectedGoToMass('WEEKLY')}
          touched={selectedGoToMass === 'WEEKLY'}>
          <UserGoToMassStepButtonText touched={selectedGoToMass === 'WEEKLY'}>
            Weekly
          </UserGoToMassStepButtonText>
        </UserGoToMassStepButton>

        <UserGoToMassStepButton
          onPress={() => setSelectedGoToMass('MOST WEEKS')}
          touched={selectedGoToMass === 'MOST WEEKS'}>
          <UserGoToMassStepButtonText
            touched={selectedGoToMass === 'MOST WEEKS'}>
            Most Weeks
          </UserGoToMassStepButtonText>
        </UserGoToMassStepButton>

        <UserGoToMassStepButton
          onPress={() => setSelectedGoToMass('MAJOR HOLIDAYS')}
          touched={selectedGoToMass === 'MAJOR HOLIDAYS'}>
          <UserGoToMassStepButtonText
            touched={selectedGoToMass === 'MAJOR HOLIDAYS'}>
            Major Holidays
          </UserGoToMassStepButtonText>
        </UserGoToMassStepButton>

        <UserGoToMassStepButton
          onPress={() => setSelectedGoToMass(`I'M NOT PRACTICING`)}
          touched={selectedGoToMass === `I'M NOT PRACTICING`}>
          <UserGoToMassStepButtonText
            touched={selectedGoToMass === `I'M NOT PRACTICING`}>
            I&apos;m not practicing
          </UserGoToMassStepButtonText>
        </UserGoToMassStepButton>

        <UserGoToMassStepButton
          onPress={() => setSelectedGoToMass(`I'M NOT CATHOLIC`)}
          touched={selectedGoToMass === `I'M NOT CATHOLIC`}>
          <UserGoToMassStepButtonText
            touched={selectedGoToMass === `I'M NOT CATHOLIC`}>
            I&apos;m not catholic
          </UserGoToMassStepButtonText>
        </UserGoToMassStepButton>
      </UserGoToMassStepContainerButtons>
      {/* 
      <UserGoToMassStepText color="paragraph" size={16}>
        {"This can't be changed later"}
      </UserGoToMassStepText> */}
    </SignUpTemplate>
  )
}

export default SignUpGoToMassScreen
