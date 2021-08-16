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

const DeleteAccountModal = ({
  visible,
  onCloseModal,
}: DeleteAccountModalProps) => {
  return (
    <DeleteAccountModalContent
      visible={visible}
      onDismiss={() => onCloseModal(false)}
      contentContainerStyle={{
        shadowColor: 'transparent',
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
          <Button onPress={() => onCloseModal(true)}>Confirm delete</Button>
        </DeleteAccountModalButtonContainer>
      </DeleteAccountModalContentContainer>
    </DeleteAccountModalContent>
  )
}

export default DeleteAccountModal
