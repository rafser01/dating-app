import React, { useState } from 'react'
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
  AccountModalRemoveContainer,
} from './AccountModal.styled'
import DeleteAccountModal from '../DeleteAccountModal'
import { useNavigation } from '@react-navigation/native'
import { useRouteContext } from '../../contexts/route'
import { useConversationContext } from '../../contexts/conversation'
import { useRecommendationContext } from '../../contexts/recommendation'
import { useSendbirdContext } from '../../contexts/senbird'
import { useUserContext } from '../../contexts/user'

const AccountModal = ({ visible, onRequestClose }: AccountModalProps) => {
  const navigation = useNavigation()
  const { setCurrentUserRoute } = useRouteContext()
  const { user, logout, clearAuthContext } = useAuthContext()
  const { clearConversationContext } = useConversationContext()
  const { clearRecommendationContext } = useRecommendationContext()
  const { clearSendbirdContext } = useSendbirdContext()
  const { clearUserContext } = useUserContext()
  const [showDeleteModal, setShowDeleteModal] = useState<boolean>(false)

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
            <AccountModalAction
              center={true}
              onPress={() => {
                logout()
                clearAuthContext()
                clearConversationContext()
                clearRecommendationContext()
                clearSendbirdContext()
                clearUserContext()
                setCurrentUserRoute(null)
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
