import React from 'react'
import { DeleteAccountModalProps } from './DeleteAccountModal.props'
import {
  DeleteAccountImage,
  DeleteAccountImageContainer,
  DeleteAccountModalButtonContainer,
  DeleteAccountModalContent,
  DeleteAccountModalContentContainer,
  DeleteAccountParagraph,
  DeleteAccountTitle,
} from './DeleteAccountModal.styled'
import RemoveAccount from '../../assets/images/delete-account-image.png'
import Button from '../Button'
import { TouchableOpacity, Text } from 'react-native'
import { theme } from '../../theme'

const DeleteAccountModal = ({
  visible,
  onCloseModal,
  onDelete,
}: DeleteAccountModalProps) => {
  return (
    <DeleteAccountModalContent
      visible={visible}
      onDismiss={() => onCloseModal()}
      contentContainerStyle={{
        shadowColor: theme.colors.transparent,
      }}>
      <DeleteAccountImageContainer>
        <DeleteAccountImage source={RemoveAccount} />
      </DeleteAccountImageContainer>
      <DeleteAccountModalContentContainer>
        <DeleteAccountTitle>Are you sure?</DeleteAccountTitle>
        <DeleteAccountParagraph>
          Deleting your account will permanently erase convos with your matches.
        </DeleteAccountParagraph>
        <DeleteAccountModalButtonContainer>
          <Button onPress={() => onDelete()}>Confirm delete</Button>
        </DeleteAccountModalButtonContainer>
      </DeleteAccountModalContentContainer>
      <TouchableOpacity
        onPress={() => onCloseModal()}
        style={{ alignSelf: 'center', marginTop: 70 }}>
        <Text style={{ fontWeight: 'bold', marginTop: 10 }}>Cancel</Text>
      </TouchableOpacity>
    </DeleteAccountModalContent>
  )
}

export default DeleteAccountModal
