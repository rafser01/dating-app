import React from 'react'
import { normalizePhone } from '../../utils/normalize-phone'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useAuthContext } from '../../contexts/auth'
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

const AccountModal = ({ visible, onRequestClose }: AccountModalProps) => {
  const { user, logout } = useAuthContext()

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
            <AccountModalSubHeader>Phone {/* & Email */}</AccountModalSubHeader>
            <Divider />
            <AccountModalText color="disabled">
              {user &&
                normalizePhone(
                  user.mobile_number.slice(user.mobile_number.length - 10)
                )}
            </AccountModalText>
            {/* <Divider /> */}
            {/* <AccountModalText>ericsniehaus@gmail.com</AccountModalText> */}
            <Divider />
            <AccountModalSubHeader tall={true}>
              Notifications
            </AccountModalSubHeader>
            <Divider />
            <AccountModalAction
              disabled={true}
              onPress={() => console.log('Push Notifications')}>
              <AccountModalText color="disabled">
                Push Notifications
              </AccountModalText>
              <IconButton icon="chevron-right" color="#B4B4B4" size={20} />
            </AccountModalAction>
            <Divider />
            <AccountModalAction
              disabled={true}
              onPress={() => console.log('Email')}>
              <AccountModalText color="disabled">Email</AccountModalText>
              <IconButton icon="chevron-right" color="#B4B4B4" size={20} />
            </AccountModalAction>
            <Divider />
          </AccountModalBody>
          <AccountModalLogOut>
            <Divider />
            <AccountModalAction center={true} onPress={logout}>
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
