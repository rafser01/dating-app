import React, { useState } from 'react'
import { useQuery, useQueryClient, useMutation } from 'react-query'
import { Switch } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { useTheme } from 'styled-components'
import { List } from 'react-native-paper'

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
import { ScrollView } from 'react-native-gesture-handler'
import { SafeAreaView } from 'react-native-safe-area-context'
import { SCREEN_HEIGHT } from '../../constants/layout'

const AccountModal = ({ visible, onRequestClose }: AccountModalProps) => {
  const queryClient = useQueryClient()
  const theme = useTheme()
  const navigation = useNavigation()
  const { setCurrentUserRoute } = useRouteContext()
  const { logout } = useAuthContext()
  const { clearSendbirdContext } = useSendbirdContext()
  const [showDeleteModal, setShowDeleteModal] = useState<boolean>(false)

  const [enablePushNewMessage, setEnablePushNewMessage] =
    useState<boolean>(false)
  const [enablePushNewMatch, setEnablePushNewMatch] = useState<boolean>(false)
  const [enablePushNewLike, setEnablePushNewLike] = useState<boolean>(false)
  const [enableEmailNewMessage, setEnableEmailNewMessage] =
    useState<boolean>(false)
  const [enableEmailNewMatch, setEnableEmailNewMatch] = useState<boolean>(false)
  const [enableEmailNewLike, setEnableEmailNewLike] = useState<boolean>(false)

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
    setEnablePushNewMessage(user?.push_enabled_new_messages || false)
    setEnablePushNewMatch(user?.push_enabled_new_matches || false)
    setEnablePushNewLike(user?.push_enabled_new_likes || false)
    setEnableEmailNewMessage(user?.email_enabled_new_messages || false)
    setEnableEmailNewMatch(user?.email_enabled_new_matches || false)
    setEnableEmailNewLike(user?.email_enabled_new_likes || false)
  }, !!user)

  return (
    <SafeAreaView>
      <AccountModalContent
        animationType="slide"
        visible={visible}
        onDismiss={onRequestClose}
        transparent={false}>
        <ScrollView>
          <AccountModalContainer style={{ marginTop: SCREEN_HEIGHT * 0.05 }}>
            <AccountModalHeader>
              <AccountModalTitle>Account</AccountModalTitle>
              <AccountModalCloseIcon onPress={onRequestClose} />
            </AccountModalHeader>
            <AccountModalBody style={{ justifyContent: 'center' }}>
              <AccountModalSubHeader>Phone & Email</AccountModalSubHeader>
              <Divider />
              <AccountModalText>
                {user &&
                  normalizePhone(
                    user.mobile_number.slice(user.mobile_number.length - 10)
                  )}
              </AccountModalText>
              <Divider />
              <AccountModalText>{user && user.email}</AccountModalText>
              <Divider />
              <AccountModalSubHeader tall={true}>
                Notifications
              </AccountModalSubHeader>
              <Divider />
              <List.Section style={{ marginLeft: -5 }}>
                <List.Accordion
                  title="Push Notifications"
                  style={{ paddingHorizontal: 0, backgroundColor: 'white' }}>
                  <List.Item
                    title="New messages"
                    right={() => (
                      <Switch
                        thumbColor={
                          enablePushNewMessage
                            ? theme.colors.primary
                            : '#B4B4B4'
                        }
                        trackColor={{ true: '#D3D3D3', false: '#D3D3D3' }}
                        style={{ marginRight: 20 }}
                        onValueChange={async (value: boolean) => {
                          await mutateUpdateUserProfile({
                            push_enabled_new_messages: value,
                          })
                          setEnablePushNewMessage(value)
                        }}
                        value={enablePushNewMessage}
                      />
                    )}
                  />
                  <List.Item
                    title="New matches"
                    right={() => (
                      <Switch
                        thumbColor={
                          enablePushNewMatch ? theme.colors.primary : '#B4B4B4'
                        }
                        trackColor={{ true: '#D3D3D3', false: '#D3D3D3' }}
                        style={{ marginRight: 20 }}
                        onValueChange={async (value: boolean) => {
                          await mutateUpdateUserProfile({
                            push_enabled_new_matches: value,
                          })
                          setEnablePushNewMatch(value)
                        }}
                        value={enablePushNewMatch}
                      />
                    )}
                  />
                  <List.Item
                    title="New likes"
                    right={() => (
                      <Switch
                        thumbColor={
                          enablePushNewLike ? theme.colors.primary : '#B4B4B4'
                        }
                        trackColor={{ true: '#D3D3D3', false: '#D3D3D3' }}
                        style={{ marginRight: 20 }}
                        onValueChange={async (value: boolean) => {
                          await mutateUpdateUserProfile({
                            push_enabled_new_likes: value,
                          })
                          setEnablePushNewLike(value)
                        }}
                        value={enablePushNewLike}
                      />
                    )}
                  />
                </List.Accordion>

                <List.Accordion
                  title="Email"
                  style={{ paddingHorizontal: 0, backgroundColor: 'white' }}>
                  <List.Item
                    title="New messages"
                    right={() => (
                      <Switch
                        thumbColor={
                          enableEmailNewMessage
                            ? theme.colors.primary
                            : '#B4B4B4'
                        }
                        trackColor={{ true: '#D3D3D3', false: '#D3D3D3' }}
                        style={{ marginRight: 20 }}
                        onValueChange={async (value: boolean) => {
                          await mutateUpdateUserProfile({
                            email_enabled_new_messages: value,
                          })
                          setEnableEmailNewMessage(value)
                        }}
                        value={enableEmailNewMessage}
                      />
                    )}
                  />
                  <List.Item
                    title="New matches"
                    right={() => (
                      <Switch
                        thumbColor={
                          enableEmailNewMatch ? theme.colors.primary : '#B4B4B4'
                        }
                        trackColor={{ true: '#D3D3D3', false: '#D3D3D3' }}
                        style={{ marginRight: 20 }}
                        onValueChange={async (value: boolean) => {
                          await mutateUpdateUserProfile({
                            email_enabled_new_matches: value,
                          })
                          setEnableEmailNewMatch(value)
                        }}
                        value={enableEmailNewMatch}
                      />
                    )}
                  />
                  <List.Item
                    title="New likes"
                    right={() => (
                      <Switch
                        thumbColor={
                          enableEmailNewLike ? theme.colors.primary : '#B4B4B4'
                        }
                        trackColor={{ true: '#D3D3D3', false: '#D3D3D3' }}
                        style={{ marginRight: 20 }}
                        onValueChange={async (value: boolean) => {
                          await mutateUpdateUserProfile({
                            email_enabled_new_likes: value,
                          })
                          setEnableEmailNewLike(value)
                        }}
                        value={enableEmailNewLike}
                      />
                    )}
                  />
                </List.Accordion>
              </List.Section>
            </AccountModalBody>

            <AccountModalLogOut style={{ marginTop: SCREEN_HEIGHT * 0.1 }}>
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
        </ScrollView>
        <DeleteAccountModal
          visible={showDeleteModal}
          onCloseModal={() => setShowDeleteModal(false)}
          onDelete={() => {
            setShowDeleteModal(false)
            if (onRequestClose) onRequestClose()
            navigation.navigate('SURVEY_SCREEN')
          }}
        />
      </AccountModalContent>
    </SafeAreaView>
  )
}

export default AccountModal
