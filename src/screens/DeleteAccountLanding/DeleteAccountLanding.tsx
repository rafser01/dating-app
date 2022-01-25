import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useNavigation } from '@react-navigation/native'

import {
  DeleteAccountLandingButton,
  DeleteAccountLandingButtonTitle,
  DeleteAccountLandingContainer,
  DeleteAccountLandingContentContainer,
  DeleteAccountLandingImage,
  DeleteAccountLandingSubtitle,
  DeleteAccountLandingTitle,
  DeleteAccountLandingTitleContainer,
} from './DeleteAccountLanding.styled'
import GroupImage from '../../assets/images/group.png'

const DeleteAccountLandingScreen = () => {
  const navigation = useNavigation()
  return (
    <SafeAreaView>
      <DeleteAccountLandingContainer>
        <DeleteAccountLandingTitleContainer>
          <DeleteAccountLandingTitle align="center">
            Thanks for spending time with us :)
          </DeleteAccountLandingTitle>
          <DeleteAccountLandingSubtitle align="center">
            Good luck out there!
          </DeleteAccountLandingSubtitle>
        </DeleteAccountLandingTitleContainer>
        <DeleteAccountLandingContentContainer>
          <DeleteAccountLandingImage source={GroupImage} />
          <DeleteAccountLandingButton
            onPress={() => {
              navigation.navigate('LANDING_SCREEN')
            }}>
            <DeleteAccountLandingButtonTitle>
              ta ta for now!
            </DeleteAccountLandingButtonTitle>
          </DeleteAccountLandingButton>
        </DeleteAccountLandingContentContainer>
      </DeleteAccountLandingContainer>
    </SafeAreaView>
  )
}

export default DeleteAccountLandingScreen
