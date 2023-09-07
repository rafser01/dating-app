import React from 'react'

import { useAuthContext } from '../../contexts/auth'

import {
  DeleteAccountLandingButton,
  DeleteAccountLandingButtonTitle,
  DeleteAccountLandingContainer,
  DeleteAccountLandingImage,
  DeleteAccountLandingSubtitle,
  DeleteAccountLandingTitle,
  ButtonContainer,
} from './DeleteAccountLanding.styled'
import GroupImage from '../../assets/images/groupImg.png'
import { translate } from '../../i18n'
import { palette } from '../../theme'
import { StyleSheet } from 'react-native'

const DeleteAccountLandingScreen = () => {
  const { logout } = useAuthContext()
  const onTaTaPress = async () => {
    logout()
  }

  return (
    <DeleteAccountLandingContainer style={styles.container}>
      <DeleteAccountLandingTitle align="center">
        {translate('deleteAccountLanding.thanksForSpendingTime')}
      </DeleteAccountLandingTitle>
      <DeleteAccountLandingSubtitle align="center">
        {translate('deleteAccountLanding.goodLuck')}
      </DeleteAccountLandingSubtitle>
      <ButtonContainer>
        <DeleteAccountLandingImage source={GroupImage} />
        <DeleteAccountLandingButton onPress={onTaTaPress}>
          <DeleteAccountLandingButtonTitle>
            {translate('deleteAccountLanding.tata')}
          </DeleteAccountLandingButtonTitle>
        </DeleteAccountLandingButton>
      </ButtonContainer>
    </DeleteAccountLandingContainer>
  )
}

export default DeleteAccountLandingScreen

const styles = StyleSheet.create({
  container: { backgroundColor: palette.white },
})
