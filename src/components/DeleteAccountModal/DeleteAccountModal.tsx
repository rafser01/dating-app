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
import { translate } from '../../i18n'
import { ampli } from '../../ampli'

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
        <DeleteAccountTitle>
          {translate('deleteAccountModal.areYouSure')}
        </DeleteAccountTitle>
        <DeleteAccountParagraph>
          {translate('deleteAccountModal.description')}
        </DeleteAccountParagraph>
        <DeleteAccountModalButtonContainer>
          <Button
            onPress={() => {
              onDelete()
              ampli.clickConfirmDelete()
            }}>
            {translate('deleteAccountModal.confirmDelete')}
          </Button>
        </DeleteAccountModalButtonContainer>
      </DeleteAccountModalContentContainer>
      <DeleteAccountModalCloseModal onPress={() => onCloseModal()}>
        <DeleteAccountModalCloseText>
          {translate('common.cancel')}
        </DeleteAccountModalCloseText>
      </DeleteAccountModalCloseModal>
    </DeleteAccountModalContent>
  )
}

export default DeleteAccountModal
