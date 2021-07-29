import React from 'react'
import { normalizePhone } from '../../utils/normalize-phone'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Divider, IconButton } from 'react-native-paper'
import { AccountModalProps } from './AccountModal.props'
import {
  AccountModalContainer,
  AccountModalContent,
  AccountModalHeader,
  AccountModalBody,
  AccountModalTitle,
  AccountModalCloseIcon,
  AccountModalSubHeader,
  AccountModalText,
  AccountModalAction,
  AccountModalLogOut,
} from './AccountModal.styled'

const AccountModal = ({
  userNumber,
  visible,
  onRequestClose,
}: AccountModalProps) => {
  return (
    <AccountModalContent
      animationType="slide"
      visible={visible}
      onDismiss={onRequestClose}
      transparent={false}>
      <SafeAreaView>
        <AccountModalContainer>
          <AccountModalHeader>
            <AccountModalTitle>Account</AccountModalTitle>
            <AccountModalCloseIcon onPress={onRequestClose} />
          </AccountModalHeader>
          <AccountModalBody>
            <AccountModalSubHeader>Phone & Email</AccountModalSubHeader>
            <Divider />
            <AccountModalText>
              {normalizePhone(userNumber.slice(userNumber.length - 10))}
            </AccountModalText>
            <Divider />
            <AccountModalText>ericsniehaus@gmail.com</AccountModalText>
            <Divider />
            <AccountModalSubHeader tall={true}>
              Notifications
            </AccountModalSubHeader>
            <Divider />
            <AccountModalAction
              onPress={() => console.log('Push Notifications')}>
              <AccountModalText>Push Notifications</AccountModalText>
              <IconButton icon="chevron-right" color="black" size={20} />
            </AccountModalAction>
            <Divider />
            <AccountModalAction onPress={() => console.log('Email')}>
              <AccountModalText>Email</AccountModalText>
              <IconButton icon="chevron-right" color="black" size={20} />
            </AccountModalAction>
            <Divider />
          </AccountModalBody>
          <AccountModalLogOut>
            <Divider />
            <AccountModalAction
              center={true}
              onPress={() => console.log('Log out')}>
              <AccountModalText>Log out</AccountModalText>
            </AccountModalAction>
            <Divider />
          </AccountModalLogOut>
        </AccountModalContainer>
      </SafeAreaView>
    </AccountModalContent>
  )
}

export default AccountModal
