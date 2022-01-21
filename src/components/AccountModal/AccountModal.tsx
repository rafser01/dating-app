import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useQuery, useQueryClient } from 'react-query'

import { getMe } from '../../fetchers/users'
import { TUser } from '../../fetchers/users.types'
import { normalizePhone } from '../../utils/normalize-phone'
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
  AccountModalRemoveContainer,
} from './AccountModal.styled'
import DeleteAccountModal from '../DeleteAccountModal'
import { useNavigation } from '@react-navigation/native'
import { useRouteContext } from '../../contexts/route'
import { useSendbirdContext } from '../../contexts/senbird'

const AccountModal = ({ visible, onRequestClose }: AccountModalProps) => {
  const queryClient = useQueryClient()
  const navigation = useNavigation()
  const { setCurrentUserRoute } = useRouteContext()
  const { logout, clearAuthContext } = useAuthContext()
  const { clearSendbirdContext } = useSendbirdContext()
  const [showDeleteModal, setShowDeleteModal] = useState<boolean>(false)

  const { data: user } = useQuery<TUser, Error>(['Me'], () => getMe())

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
            <Divider />
            <AccountModalSubHeader tall={true}>
              Notifications
            </AccountModalSubHeader>
            <Divider />
            <AccountModalAction
              disabled={true}
              onPress={() => console.log('Push Notifications')}>
              <AccountModalText>Push Notifications</AccountModalText>
              <IconButton icon="chevron-right" color="#B4B4B4" size={20} />
            </AccountModalAction>
            <Divider />
            <AccountModalAction
              disabled={true}
              onPress={() => console.log('Email')}>
              <AccountModalText>Email</AccountModalText>
              <IconButton icon="chevron-right" color="#B4B4B4" size={20} />
            </AccountModalAction>
            <Divider />
          </AccountModalBody>
          <AccountModalLogOut>
            <Divider />
            <AccountModalAction
              center={true}
              onPress={() => {
                logout()
                clearAuthContext()
                clearSendbirdContext()
                setCurrentUserRoute(null)
                queryClient.clear()
              }}>
              <AccountModalText>Log out</AccountModalText>
            </AccountModalAction>
            <Divider />
            <AccountModalRemoveContainer>
              <Divider />
              <AccountModalAction
                center={true}
                onPress={() => setShowDeleteModal(true)}>
                <AccountModalText>Delete account</AccountModalText>
              </AccountModalAction>
              <Divider />
            </AccountModalRemoveContainer>
          </AccountModalLogOut>
        </AccountModalContainer>
      </SafeAreaView>
      <DeleteAccountModal
        visible={showDeleteModal}
        onCloseModal={(redirect) => {
          setShowDeleteModal(false)
          if (redirect && onRequestClose) onRequestClose()
          navigation.navigate('SURVEY_SCREEN')
        }}
      />
    </AccountModalContent>
  )
}

export default AccountModal
