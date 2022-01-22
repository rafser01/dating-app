import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useQuery, useQueryClient, useMutation } from 'react-query'
import { Switch } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { useTheme } from 'styled-components'

import useOnceCall from '../../hooks/use-one-call/use-one-call'
import { getMe, updateUserProfile } from '../../fetchers/users'
import { TUser, TUserUpdateRequest } from '../../fetchers/users.types'
import { normalizePhone } from '../../utils/normalize-phone'
import { useAuthContext } from '../../contexts/auth'
import { Divider } from 'react-native-paper'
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
import { useRouteContext } from '../../contexts/route'
import { useSendbirdContext } from '../../contexts/senbird'
import messageHandler from '../../utils/message-handler'

const AccountModal = ({ visible, onRequestClose }: AccountModalProps) => {
  const queryClient = useQueryClient()
  const theme = useTheme()
  const navigation = useNavigation()
  const { setCurrentUserRoute } = useRouteContext()
  const { logout } = useAuthContext()
  const { clearSendbirdContext } = useSendbirdContext()
  const [showDeleteModal, setShowDeleteModal] = useState<boolean>(false)
  const [enablePush, setEnablePush] = useState<boolean>(false)
  const [enableEmail, setEnableEmail] = useState<boolean>(false)

  const { data: user } = useQuery<TUser, Error>(['Me'], () => getMe())

  const { mutate: mutateUpdateUserProfile } = useMutation(
    (body: TUserUpdateRequest) => updateUserProfile(body),
    {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      onError: (err: any) => {
        messageHandler.danger(JSON.stringify(err.response.data), false)
      },
    }
  )

  useOnceCall(async () => {
    setEnablePush(user?.push_enabled || false)
    setEnableEmail(user?.email_enabled || false)
  }, !!user)

  // const { data: user } = useQuery<TUser, Error>(['Me'], () => getMe())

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
            <AccountModalSubHeader>Phone</AccountModalSubHeader>
            <Divider />
            <AccountModalText color="disabled">
              {user &&
                normalizePhone(
                  user.mobile_number.slice(user.mobile_number.length - 10)
                )}
            </AccountModalText>
            <Divider />
            <AccountModalSubHeader>Email</AccountModalSubHeader>
            <Divider />
            <AccountModalText color="disabled">
              {user && user.email}
            </AccountModalText>
            <AccountModalSubHeader tall={true}>
              Notifications
            </AccountModalSubHeader>
            <Divider />
            <AccountModalAction disabled={true}>
              <AccountModalText>Push Notifications</AccountModalText>
              {/* <IconButton icon="chevron-right" color="#B4B4B4" size={20} /> */}
              <Switch
                thumbColor={enablePush ? theme.colors.primary : '#B4B4B4'}
                trackColor={{ true: theme.colors.primary, false: '#B4B4B4' }}
                style={{ marginRight: 20 }}
                onValueChange={async (value: boolean) => {
                  await mutateUpdateUserProfile({ push_enabled: value })
                  setEnablePush(value)
                }}
                value={enablePush}
              />
            </AccountModalAction>
            <Divider />
            <AccountModalAction disabled={true}>
              <AccountModalText>Email</AccountModalText>
              {/* <IconButton icon="chevron-right" color="#B4B4B4" size={20} /> */}
              <Switch
                thumbColor={enableEmail ? theme.colors.primary : '#B4B4B4'}
                trackColor={{ true: theme.colors.primary, false: '#B4B4B4' }}
                style={{ marginRight: 20 }}
                onValueChange={async (value: boolean) => {
                  await mutateUpdateUserProfile({ email_enabled: value })
                  setEnableEmail(value)
                }}
                value={enableEmail}
              />
            </AccountModalAction>
            <Divider />
          </AccountModalBody>
          <AccountModalLogOut>
            <Divider />
            <AccountModalAction
              center={true}
              onPress={() => {
                logout()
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
