import React, { useState, useEffect } from 'react'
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
  ActivityIndicator,
  MembershipText,
  MembershipWrapper,
  MembershipDetailText,
} from './AccountModal.styled'
import DeleteAccountModal from '../DeleteAccountModal'
import { useRouteContext } from '../../contexts/route'
import { useSendbirdContext } from '../../contexts/senbird'
import { ScrollView } from 'react-native-gesture-handler'
import { SafeAreaView } from 'react-native-safe-area-context'
import { SCREEN_HEIGHT } from '../../constants/layout'
import { useSelector } from 'react-redux'
import { RootState } from '../../store'

const AccountModal = ({
  visible,
  onRequestClose,
  expandEmailSettings,
}: AccountModalProps) => {
  const queryClient = useQueryClient()
  const theme = useTheme()
  const navigation = useNavigation()
  const { setCurrentUserRoute } = useRouteContext()
  const { logout } = useAuthContext()
  const { clearSendbirdContext, setUser, setConversations } =
    useSendbirdContext()
  const [showDeleteModal, setShowDeleteModal] = useState<boolean>(false)
  const [showLoader, setShowLoader] = useState<boolean>(false)

  const { conversations } = useSelector((state: RootState) => state.matches)

  const [expandedPush, setExpandedPush] = useState<boolean>(false)
  const [expandedMail, setExpandedMail] = useState<boolean>(false)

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
    (body: TUserUpdateRequest) => updateUserProfile(body)
  )

  useEffect(() => {
    if (!conversations) return
    setConversations(conversations)
  }, [conversations])

  useEffect(() => {
    if (user) {
      setEnablePushNewMessage(user.push_enabled_new_messages || false)
      setEnablePushNewMatch(user.push_enabled_new_matches || false)
      setEnablePushNewLike(user.push_enabled_new_likes || false)
      setEnableEmailNewMessage(user.email_enabled_new_messages || false)
      setEnableEmailNewMatch(user.email_enabled_new_matches || false)
      setEnableEmailNewLike(user.email_enabled_new_likes || false)
      setUser(user)
    }
  }, [user])

  const logoutHandler = () => {
    setShowLoader(!showLoader)
    clearSendbirdContext()
    logout()
    setCurrentUserRoute(null)
    queryClient.clear()
    setShowLoader(!showLoader)
    navigation.navigate(
      'AUTH_NAVIGATOR' as never,
      { screen: 'LANDING_SCREEN' } as never
    )
  }

  useOnceCall(async () => {
    if (expandEmailSettings) {
      setExpandedMail(true)
    }
  }, !!expandEmailSettings)

  return (
    <SafeAreaView>
      <AccountModalContent
        animationType="slide"
        visible={visible}
        onDismiss={onRequestClose}
        transparent={false}>
        {showLoader ? (
          <ActivityIndicator size="large" color={theme.colors.primary} />
        ) : null}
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
                  expanded={expandedPush}
                  onPress={() => setExpandedPush(!expandedPush)}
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
                  expanded={expandedMail}
                  onPress={() => setExpandedMail(!expandedMail)}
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
            <MembershipWrapper onPress={() => alert('In Progress')}>
              <MembershipText>Membership</MembershipText>
              <Divider />
              <MembershipDetailText>
                Manage my subscription
              </MembershipDetailText>

              <MembershipText>
                1 Month Gather Membership. Subscription{'\n'} ends on May 30,
                2022.
              </MembershipText>
            </MembershipWrapper>

            <AccountModalLogOut style={{ marginTop: SCREEN_HEIGHT * 0.1 }}>
              <Divider />
              <AccountModalAction center={true} onPress={logoutHandler}>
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
            navigation.navigate('SURVEY_SCREEN' as never)
          }}
        />
      </AccountModalContent>
    </SafeAreaView>
  )
}

export default AccountModal
