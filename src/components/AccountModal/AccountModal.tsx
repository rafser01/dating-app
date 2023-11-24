import React, { useState, useEffect } from 'react'
import { useQueryClient, useMutation } from 'react-query'
import { Linking, Platform, Switch, TouchableOpacity, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { useTheme } from 'styled-components'
import { List } from 'react-native-paper'

import useOnceCall from '../../hooks/use-one-call/use-one-call'
import { deleteUserAccount, updateUserProfile } from '../../fetchers/users'
import { TUserUpdateRequest } from '../../fetchers/users.types'
import { normalizePhone } from '../../utils/normalize-phone'
import { useAuthContext } from '../../contexts/auth'
import { Divider } from 'react-native-paper'
import { AccountModalProps } from './AccountModal.props'
import ArrowRightIcon from '../../assets/icons/arrow-right.png'
import { setConversations as setConversationsAtStore } from '../../store/matches'
import {
  AccountModalContent,
  AccountModalBody,
  AccountModalCloseIcon,
  AccountModalSubHeader,
  AccountModalText,
  AccountModalAction,
  AccountModalLogOut,
  AccountModalRemoveContainer,
  ActivityIndicator,
  MembershipText,
  MembershipDetailText,
  styles,
  LegalItem,
  LegalText,
} from './AccountModal.styled'
import DeleteAccountModal from '../DeleteAccountModal'
import { useRouteContext } from '../../contexts/route'
import { useSendbirdContext } from '../../contexts/senbird'
import { ScrollView } from 'react-native-gesture-handler'
import { SafeAreaView } from 'react-native-safe-area-context'
import { SCREEN_HEIGHT } from '../../constants/layout'
import { useSelector } from 'react-redux'
import { AppDispatch, RootState } from '../../store'
import { SubscriptionProduct } from '../../screens/Settings/SubscriptionModal/Subscription.props'
import { SettingsContainerItemIcon } from '../../screens/Settings/Settings.styled'
import { storage } from '../../utils/storage'
import { useDispatch } from 'react-redux'
import {
  getUserThunk,
  setNumberOfLikesSentIncrementThunk,
} from '../../store/user'
import { RestorePurchase } from './RestorePurchase'
import {
  ANDROID_MANAGE_SUBSCRIPTION_LINK,
  IOS_MANAGE_SUBSCRIPTION_LINK,
  testAutomationIds,
  Url,
} from '../../constants'
import { translate } from '../../i18n'
import { getSubscriptionPackages } from '../../screens/Settings/SubscriptionModal/Subscription.api'
import { captureException } from '../../utils/sentry'
import { sendbird } from '../../../AppWrapper'
import { updateLikes } from '../../store/likes'
import { EmailInput } from '../EmailInput/EmailInput'
import { RestyleText } from '../ReStyleText'
import { typography } from '../../theme'
import { Box } from '../Box'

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
  const { clearMessagesFromRedux, setUser, setConversations } =
    useSendbirdContext()
  const [showDeleteModal, setShowDeleteModal] = useState<boolean>(false)
  const [showLoader, setShowLoader] = useState<boolean>(false)
  const dispatch = useDispatch<AppDispatch>()
  const { conversations } = useSelector((state: RootState) => state.matches)

  const [expandedPush, setExpandedPush] = useState<boolean>(false)
  const [expandedMail, setExpandedMail] = useState<boolean>(false)

  const [enablePushNewMessage, setEnablePushNewMessage] =
    useState<boolean>(false)
  const [enablePushNewMatch, setEnablePushNewMatch] = useState<boolean>(false)
  const [enablePushNewLike, setEnablePushNewLike] = useState<boolean>(false)
  const [enablePushLikesRefresh, setEnablePushLikesRefresh] =
    useState<boolean>(false)
  const [enableEmailNewMessage, setEnableEmailNewMessage] =
    useState<boolean>(false)
  const [enableEmailNewMatch, setEnableEmailNewMatch] = useState<boolean>(false)
  const [enableEmailNewLike, setEnableEmailNewLike] = useState<boolean>(false)
  const [enableEmailLikesRefresh, setEnableEmailLikesRefresh] =
    useState<boolean>(false)
  const [isSubscribed, setProduct] = useState<SubscriptionProduct | undefined>()
  const { user } = useSelector((state: RootState) => state.auth)
  const { mutate: mutateUpdateUserProfile } = useMutation(
    (body: TUserUpdateRequest) => updateUserProfile(body),
    {
      onSuccess: () => {
        dispatch(getUserThunk())
      },
    }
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
      setEnablePushLikesRefresh(user.push_enabled_likes_refresh || false)
      setEnableEmailNewMessage(user.email_enabled_new_messages || false)
      setEnableEmailNewMatch(user.email_enabled_new_matches || false)
      setEnableEmailNewLike(user.email_enabled_new_likes || false)
      setEnableEmailLikesRefresh(user.email_enabled_likes_refresh || false)
      setUser(user)
    }
  }, [
    user,
    user?.push_enabled_likes_refresh,
    user?.push_enabled_new_matches,
    user?.push_enabled_new_likes,
    user?.push_enabled_new_messages,
  ])

  useEffect(() => {
    if (user?.subscription?.is_subscribed && !user?.subscription?.from_award) {
      getSubscriptionPackages(user?.subscription?.platform).then((packages) => {
        if (packages?.length > 0) {
          setProduct(
            packages?.find(
              (item) =>
                item.product_id?.toLowerCase() ==
                user?.subscription?.product_id?.toLowerCase()
            )
          )
        } else {
          captureException(new Error('Package data not found'), '', '')
        }
      })
    } else if (user?.subscription?.from_award && user?.subscription) {
      setProduct(user.subscription)
    }
  }, [user?.subscription])

  const logoutHandler = async () => {
    setShowLoader(!showLoader)
    clearMessagesFromRedux()
    logout()
    setCurrentUserRoute(null)
    queryClient.clear()
    setShowLoader(!showLoader)
    dispatch(setConversationsAtStore(null))
    dispatch(setNumberOfLikesSentIncrementThunk(0))
    sendbird.disconnect()
    dispatch(updateLikes([]))
    await storage.clear()
  }

  useOnceCall(async () => {
    if (expandEmailSettings) {
      setExpandedMail(true)
    }
  }, !!expandEmailSettings)

  const getExpireDate = (v: Date | undefined) => {
    if (v) {
      const d = new Date(v)
      const month = d.toLocaleString('en-us', { month: 'short' })
      const date = d.getDate()
      const Year = d.getFullYear()
      return `\nSubscription ends ${month} ${date}, ${Year}.`
    } else {
      return ''
    }
  }

  const getTitle = () => {
    let title = ''
    if (isSubscribed?.duration == -1) {
      title = 'Lifetime Gather Membership'
    } else if (isSubscribed?.duration == 1) {
      title = '1 Month Gather Membership'
    } else {
      title = `${isSubscribed?.duration} Months Gather Membership`
    }
    return title
  }
  const { mutate: mutateDeleteAccount } = useMutation(
    () => deleteUserAccount(),
    {
      onSuccess: async () => {
        navigation.navigate('SURVEY_SCREEN' as never)
        clearMessagesFromRedux()
        setCurrentUserRoute(null)

        dispatch(setConversationsAtStore(null))
        dispatch(setNumberOfLikesSentIncrementThunk(0))
        dispatch(updateLikes([]))

        sendbird.disconnect()
      },
    }
  )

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
        <ScrollView
          testID={testAutomationIds.testAccountModalScrollBarID}
          showsVerticalScrollIndicator={false}>
          <Box position="relative" style={{ marginTop: SCREEN_HEIGHT * 0.05 }}>
            {/* =-=-= Modal Header :: text = Settings =-=-= */}
            <Box
              flexDirection="row"
              alignItems="center"
              justifyContent="center"
              style={styles.modalHeader}>
              <RestyleText
                fontFamily={typography['poppins-semibold']}
                fontSize={24}
                paddingVertical={'large'}>
                {translate('accountModal.settings')}
              </RestyleText>
              <AccountModalCloseIcon onPress={onRequestClose} />
            </Box>
            {/* ::: modal container ::: */}
            <Box paddingHorizontal={'twenty'} justifyContent="center">
              {/* =-=-= Phone & Email =-=-= */}
              <RestyleText
                fontFamily={typography['poppins-semibold']}
                color="paragraph"
                paddingVertical={'ten'}
                fontSize={15}>{`Phone ${'& Email'}`}</RestyleText>
              <Divider />
              <RestyleText
                fontFamily={typography['poppins-semibold']}
                paddingVertical={'large'}
                fontSize={15}
                color="font">
                {user &&
                  normalizePhone(
                    user.mobile_number.slice(user.mobile_number.length - 10)
                  )}
              </RestyleText>
              <Divider />
              <EmailInput defaultEmail={user?.email as string | ''} />
              {/* =-=-= Notification =-=-= */}
              <RestyleText
                fontFamily={typography['poppins-semibold']}
                color="paragraph"
                paddingTop={'thirty'}
                paddingVertical={'ten'}
                fontSize={15}>
                {translate('accountModal.notifications')}
              </RestyleText>
              <Divider />
              <List.Section style={styles.marginLeft}>
                <List.Accordion
                  title={translate('accountModal.pushNotification')}
                  expanded={expandedPush}
                  onPress={() => setExpandedPush(!expandedPush)}
                  style={styles.accordianContainer}>
                  <List.Item
                    title={translate('accountModal.newMessage')}
                    right={() => (
                      <Switch
                        thumbColor={
                          enablePushNewMessage
                            ? theme.colors.primary
                            : '#B4B4B4'
                        }
                        trackColor={{ true: '#D3D3D3', false: '#D3D3D3' }}
                        style={styles.marginRight}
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
                    title={translate('accountModal.newMatches')}
                    right={() => (
                      <Switch
                        thumbColor={
                          enablePushNewMatch ? theme.colors.primary : '#B4B4B4'
                        }
                        trackColor={{ true: '#D3D3D3', false: '#D3D3D3' }}
                        style={styles.marginRight}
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
                    title={translate('accountModal.newLikes')}
                    right={() => (
                      <Switch
                        thumbColor={
                          enablePushNewLike ? theme.colors.primary : '#B4B4B4'
                        }
                        trackColor={{ true: '#D3D3D3', false: '#D3D3D3' }}
                        style={styles.marginRight}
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
                  <List.Item
                    title={translate('accountModal.likesRefresh')}
                    right={() => (
                      <Switch
                        thumbColor={
                          enablePushLikesRefresh
                            ? theme.colors.primary
                            : '#B4B4B4'
                        }
                        trackColor={{ true: '#D3D3D3', false: '#D3D3D3' }}
                        style={styles.marginRight}
                        onValueChange={async (value: boolean) => {
                          mutateUpdateUserProfile({
                            push_enabled_likes_refresh: value,
                          })
                          setEnablePushLikesRefresh(value)
                        }}
                        value={enablePushLikesRefresh}
                      />
                    )}
                  />
                </List.Accordion>

                {user?.email && (
                  <List.Accordion
                    title={translate('accountModal.email')}
                    expanded={expandedMail}
                    onPress={() => setExpandedMail(!expandedMail)}
                    style={styles.accordianContainer}>
                    <List.Item
                      title={translate('accountModal.newMessage')}
                      right={() => (
                        <Switch
                          thumbColor={
                            enableEmailNewMessage
                              ? theme.colors.primary
                              : '#B4B4B4'
                          }
                          trackColor={{ true: '#D3D3D3', false: '#D3D3D3' }}
                          style={styles.marginRight}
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
                      title={translate('accountModal.newMatches')}
                      right={() => (
                        <Switch
                          thumbColor={
                            enableEmailNewMatch
                              ? theme.colors.primary
                              : '#B4B4B4'
                          }
                          trackColor={{ true: '#D3D3D3', false: '#D3D3D3' }}
                          style={styles.marginRight}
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
                      title={translate('accountModal.newLikes')}
                      right={() => (
                        <Switch
                          thumbColor={
                            enableEmailNewLike
                              ? theme.colors.primary
                              : '#B4B4B4'
                          }
                          trackColor={{ true: '#D3D3D3', false: '#D3D3D3' }}
                          style={styles.marginRight}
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
                    <List.Item
                      title={translate('accountModal.likesRefresh')}
                      right={() => (
                        <Switch
                          thumbColor={
                            enableEmailLikesRefresh
                              ? theme.colors.primary
                              : '#B4B4B4'
                          }
                          trackColor={{ true: '#D3D3D3', false: '#D3D3D3' }}
                          style={styles.marginRight}
                          onValueChange={async (value: boolean) => {
                            mutateUpdateUserProfile({
                              email_enabled_likes_refresh: value,
                            })
                            setEnableEmailLikesRefresh(value)
                          }}
                          value={enableEmailLikesRefresh}
                        />
                      )}
                    />
                  </List.Accordion>
                )}
              </List.Section>
              {/* =-=-= Membership =-=-= */}
              {isSubscribed ? (
                <TouchableOpacity
                  onPress={() => {
                    if (Platform.OS == 'ios') {
                      Linking.openURL(IOS_MANAGE_SUBSCRIPTION_LINK)
                    } else {
                      Linking.openURL(
                        `${ANDROID_MANAGE_SUBSCRIPTION_LINK}=${isSubscribed?.product_id}`
                      )
                    }
                  }}>
                  <RestyleText
                    fontFamily={typography['poppins-semibold']}
                    color="paragraph"
                    paddingTop={'thirty'}
                    paddingVertical={'ten'}
                    fontSize={15}>
                    {translate('accountModal.membership')}
                  </RestyleText>
                  <Divider />
                  <View style={styles.membershipBlockContainer}>
                    <View>
                      <MembershipDetailText>
                        {translate('accountModal.manageMySubscription')}
                      </MembershipDetailText>

                      <MembershipText>
                        {`${getTitle()}.${getExpireDate(
                          user?.subscription?.expiration_date
                        )}`}
                      </MembershipText>
                    </View>
                    <SettingsContainerItemIcon
                      source={ArrowRightIcon}
                      style={styles.arrowIcon}
                    />
                  </View>
                  <Divider style={styles.marginTop} />
                </TouchableOpacity>
              ) : (
                <RestorePurchase />
              )}
              {/* =-=-= Legal =-=-= */}
              <RestyleText
                fontFamily={typography['poppins-semibold']}
                color="paragraph"
                paddingTop={'thirty'}
                paddingVertical={'ten'}
                fontSize={15}>
                {translate('accountModal.legal')}
              </RestyleText>
              <Divider />
              <LegalItem
                onPress={() => {
                  Linking.openURL(Url.PRIVACY_POLICY)
                }}>
                <LegalText>{translate('accountModal.privacyPolicy')}</LegalText>
                <SettingsContainerItemIcon
                  source={ArrowRightIcon}
                  style={styles.arrowIcon}
                />
              </LegalItem>
              <LegalItem
                onPress={() => {
                  Linking.openURL(Url.TERMS_OF_SERVICE)
                }}>
                <LegalText>
                  {translate('accountModal.termsOfService')}
                </LegalText>
                <SettingsContainerItemIcon
                  source={ArrowRightIcon}
                  style={styles.arrowIcon}
                />
              </LegalItem>
            </Box>

            <AccountModalLogOut style={{ marginVertical: SCREEN_HEIGHT * 0.1 }}>
              <Divider />
              <AccountModalAction center={true} onPress={logoutHandler}>
                <AccountModalText>
                  {translate('accountModal.logout')}
                </AccountModalText>
              </AccountModalAction>
              <Divider />
              <AccountModalRemoveContainer>
                <Divider />
                <AccountModalAction
                  center={true}
                  onPress={() => setShowDeleteModal(true)}>
                  <AccountModalText>
                    {translate('accountModal.deleteAccount')}
                  </AccountModalText>
                </AccountModalAction>
                <Divider />
              </AccountModalRemoveContainer>
            </AccountModalLogOut>
          </Box>
        </ScrollView>
        <DeleteAccountModal
          visible={showDeleteModal}
          onCloseModal={() => setShowDeleteModal(false)}
          onDelete={() => {
            mutateDeleteAccount()
            setShowDeleteModal(false)
            if (onRequestClose) onRequestClose()
          }}
        />
      </AccountModalContent>
    </SafeAreaView>
  )
}

export default AccountModal
