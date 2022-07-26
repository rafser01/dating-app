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
  DeleteAccountModalCloseText,
  DeleteAccountModalCloseModal,
} from './DeleteAccountModal.styled'
import RemoveAccount from '../../assets/images/delete-account-image.png'
import Button from '../Button'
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
      <DeleteAccountModalCloseModal onPress={() => onCloseModal()}>
        <DeleteAccountModalCloseText>Cancel</DeleteAccountModalCloseText>
      </DeleteAccountModalCloseModal>
    </DeleteAccountModalContent>
  )
}

export default DeleteAccountModal
