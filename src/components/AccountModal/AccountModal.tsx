import React, { useState, useEffect } from 'react'
import { useQueryClient, useMutation } from 'react-query'
import { Linking, Platform, Switch, TouchableOpacity, View } from 'react-native'
import { CommonActions, useNavigation } from '@react-navigation/native'
import { useTheme } from 'styled-components'
import FastImage from 'react-native-fast-image'
import { MaterialIndicator as Indicator } from 'react-native-indicators'

import useOnceCall from '../../hooks/use-one-call/use-one-call'
import { deleteUserAccount, updateUserProfile } from '../../fetchers/users'
import { TUserUpdateRequest } from '../../fetchers/users.types'
import { normalizePhone } from '../../utils/normalize-phone'
import { useAuthContext } from '../../contexts/auth'
import { AccountModalProps } from './AccountModal.props'
import ArrowRightIcon from '../../assets/icons/arrow-right.png'
import { setConversations as setConversationsAtStore } from '../../store/matches'
import {
  AccountModalContent,
  AccountModalAction,
  ActivityIndicator,
  MembershipText,
  MembershipDetailText,
  styles,
  LegalItem,
} from './AccountModal.styled'
// import DeleteAccountModal from '../DeleteAccountModal'
import { useRouteContext } from '../../contexts/route'
import { useSendbirdContext } from '../../contexts/senbird'
import { ScrollView } from 'react-native-gesture-handler'
import { SafeAreaView } from 'react-native-safe-area-context'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants/layout'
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
import { palette, typography } from '../../theme'
import { Box } from '../Box'
import { dynamicCSS } from '../../utils/styleUtils'
import { DynamicDivider } from '../Divider'
import XIcon from '../../assets/icons/CloseOrX.png'
import PauseAccountModal from '../PauseAccountModal'
import DeleteReasons from '../PauseAccountModal/DeleteResonsModal/DeleteReasons'
import { DeleteOrPauseDecision } from '../PauseAccountModal/DeleteResonsModal/DeleteOrPauseDecision'
import InARelationship from '../PauseAccountModal/InARelationshipModal/InARelationship'
import { DeleteConfirmation } from '../PauseAccountModal/DeleteConformation'
import { CongratsExcitedModal } from '../PauseAccountModal/CongratsExcitedModal/CongratsExcitedModal'
import {
  PushNotificationsModal,
  EmailNotificationsModal,
} from '../NotificationsModal'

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
  const [showDeleteConfirmModal, setShowDeleteConfirmModal] =
    useState<boolean>(false)
  const [showLoader, setShowLoader] = useState<boolean>(false)
  const [showDeleteOrPauseDecision, setVisibleOfDelteOrPauseDecision] =
    useState<boolean>(false)
  const dispatch = useDispatch<AppDispatch>()
  const { conversations } = useSelector((state: RootState) => state.matches)
  /* --- remove after add functionality --- */
  /* eslint-disable @typescript-eslint/no-unused-vars */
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
  /* --- remove after add functionality --- */

  const [isSubscribed, setProduct] = useState<SubscriptionProduct | undefined>()

  const { user } = useSelector((state: RootState) => state.auth)
  const [isPauseModalVisible, setIPauseModalVisible] = useState<boolean>(false)
  const [isPaused, togglePause] = useState<boolean>(user?.paused)
  const [showInARelationshipModal, setShowInARelationshipModal] =
    useState<boolean>(false)
  const [showCongratsExcitedModal, setShowCongratsExcitedModal] =
    useState<boolean>(false)
  const [showPushNotifModal, setShowPushNotifModal] = useState<boolean>(false)
  const [showEmailNotificationModal, setShowEmailNotificationModal] =
    useState<boolean>(false)

  const [isGenericLoading, setGenericLoader] = useState<boolean>(false)
  const { mutate: mutateUpdateUserProfile, isLoading } = useMutation(
    (body: TUserUpdateRequest) => updateUserProfile(body),
    {
      onSuccess: (response) => {
        dispatch(getUserThunk())
        if (response?.paused) {
          setIPauseModalVisible(true)
        }
      },
    }
  )

  useEffect(() => {
    if (user?.paused != isPaused) {
      togglePause(user?.paused)
    }
  }, [user?.paused])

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

  const { mutate: mutateDeleteAccount, isLoading: isLoadingForDeletion } =
    useMutation(() => deleteUserAccount(), {
      onSuccess: async () => {
        // navigation.navigate('SURVEY_SCREEN' as never)
        clearMessagesFromRedux()
        setCurrentUserRoute(null)

        dispatch(setConversationsAtStore(null))
        dispatch(setNumberOfLikesSentIncrementThunk(0))
        dispatch(updateLikes([]))

        sendbird.disconnect()
        queryClient.clear()
        const resetAction = CommonActions.reset({
          index: 0,
          routes: [{ name: 'AUTH_NAVIGATOR' }],
        })
        navigation.dispatch(resetAction)
        logout()

        await storage.setString('isDeleted', 'true')
        setTimeout(() => {
          setGenericLoader(false)
          navigation.navigate('AUTH_NAVIGATOR', {
            screen: 'LANDING_SCREEN',
            isDeleted: true,
          })
        }, 1000)
      },
      onError: () => {
        setGenericLoader(false)
      },
    })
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
                fontSize={23}
                paddingVertical={'large'}>
                {translate('accountModal.settings')}
              </RestyleText>
              {/* <AccountModalCloseIcon onPress={onRequestClose} />
               */}
              <TouchableOpacity
                onPress={onRequestClose}
                hitSlop={{ bottom: 20, left: 20, right: 10, top: 20 }}
                style={styles.closeIcon}>
                <FastImage source={XIcon} style={styles.closeImage} />
              </TouchableOpacity>
            </Box>
            {/* ::: modal container ::: */}
            <Box
              paddingTop={'xl'}
              paddingHorizontal={'twenty'}
              justifyContent="center">
              {/* =-=-= Profile =-=-= */}
              <RestyleText
                fontFamily={typography['poppins-medium']}
                color="grey8"
                paddingVertical={'ten'}
                fontSize={15}>
                {translate('accountModal.Profile')}
              </RestyleText>
              <DynamicDivider expandRight={true} />
              <Box
                flexDirection="row"
                style={{ width: SCREEN_WIDTH * 0.9 }}
                marginBottom={'ten'}>
                <Box flex={0.85}>
                  <RestyleText
                    fontFamily={typography['poppins-medium']}
                    color="black"
                    paddingTop={'ten'}
                    fontSize={15}>
                    {translate('accountModal.Pause')}
                  </RestyleText>
                  <RestyleText
                    fontFamily={typography['poppins-medium']}
                    color="grey8"
                    fontSize={13}>
                    {translate('accountModal.PausingPrevent')}
                  </RestyleText>
                </Box>
                <Box flex={0.15}>
                  <Switch
                    thumbColor={palette.white}
                    trackColor={{
                      true: palette.primary,
                      false: palette.grey12,
                    }}
                    style={dynamicCSS('marginTop', 10)}
                    onValueChange={(value) => {
                      mutateUpdateUserProfile({
                        paused: value,
                      })
                      togglePause(value)
                    }}
                    value={isPaused}
                  />
                </Box>
              </Box>
              <DynamicDivider />
              {/* =-=-= Phone & Email =-=-= */}
              <RestyleText
                fontFamily={typography['poppins-medium']}
                color="grey8"
                marginTop={'thirty'}
                paddingVertical={'ten'}
                fontSize={15}>
                {translate('accountModal.phoneAndEmails')}
              </RestyleText>
              <DynamicDivider expandRight={true} />
              <RestyleText
                fontFamily={typography['poppins-medium']}
                paddingVertical={'large'}
                fontSize={15}
                color="font">
                +1{' '}
                {user &&
                  normalizePhone(
                    user.mobile_number.slice(user.mobile_number.length - 10)
                  )}
              </RestyleText>
              <DynamicDivider expandRight={true} />
              <EmailInput defaultEmail={user?.email as string | ''} />
              {/* =-=-= Notification =-=-= */}
              <RestyleText
                fontFamily={typography['poppins-medium']}
                color="grey8"
                paddingTop={'thirty'}
                paddingVertical={'ten'}
                fontSize={15}>
                {translate('accountModal.notifications')}
              </RestyleText>
              <DynamicDivider expandRight={true} />
              <TouchableOpacity
                style={styles.buttonStyle}
                onPress={() => {
                  setShowPushNotifModal(true)
                }}>
                <RestyleText
                  fontFamily={typography['poppins-medium']}
                  fontSize={14}
                  color="black"
                  paddingVertical={'large'}>
                  {translate('accountModal.pushNotification')}
                </RestyleText>
                <SettingsContainerItemIcon
                  source={ArrowRightIcon}
                  style={styles.arrowIcon}
                />
              </TouchableOpacity>
              <DynamicDivider />
              <TouchableOpacity
                style={styles.buttonStyle}
                onPress={() => {
                  setShowEmailNotificationModal(true)
                }}>
                <RestyleText
                  fontFamily={typography['poppins-medium']}
                  fontSize={14}
                  color="black"
                  paddingVertical={'large'}>
                  {translate('accountModal.email')}
                </RestyleText>
                <SettingsContainerItemIcon
                  source={ArrowRightIcon}
                  style={styles.arrowIcon}
                />
              </TouchableOpacity>
              {/* <List.Section style={styles.marginLeft}>
                <List.Accordion
                  title={translate('accountModal.pushNotification')}
                  titleStyle={styles.listItemHeaderStyle}
                  expanded={expandedPush}
                  onPress={() => setExpandedPush(!expandedPush)}
                  style={styles.accordianContainer}>
                  <List.Item
                    title={translate('accountModal.newMessage')}
                    titleStyle={styles.listItemTextStyle}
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
                        titleStyle={{ fontFamily: typography['poppins-bold'] }}
                      />
                    )}
                  />
                  <List.Item
                    title={translate('accountModal.newMatches')}
                    titleStyle={styles.listItemTextStyle}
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
                    titleStyle={styles.listItemTextStyle}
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
                    titleStyle={styles.listItemTextStyle}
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
                <DynamicDivider />
                {user?.email && (
                  <>
                    <List.Accordion
                      title={translate('accountModal.email')}
                      expanded={expandedMail}
                      onPress={() => setExpandedMail(!expandedMail)}
                      style={styles.accordianContainer}
                      titleStyle={styles.listItemHeaderStyle}>
                      <List.Item
                        title={translate('accountModal.newMessage')}
                        titleStyle={styles.listItemTextStyle}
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
                              12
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
                        titleStyle={styles.listItemTextStyle}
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
                        titleStyle={styles.listItemTextStyle}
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
                        titleStyle={styles.listItemTextStyle}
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
                    <DynamicDivider />
                  </>
                )}
              </List.Section> */}
              {/* =-=-= Subscription =-=-= */}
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
                    fontFamily={typography['poppins-medium']}
                    color="grey8"
                    paddingTop={'thirty'}
                    paddingVertical={'ten'}
                    fontSize={15}>
                    {translate('accountModal.subscription')}
                  </RestyleText>
                  <DynamicDivider expandRight={true} />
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
                  <DynamicDivider />
                </TouchableOpacity>
              ) : (
                <RestorePurchase />
              )}
              {/* =-=-= Legal =-=-= */}
              <RestyleText
                fontFamily={typography['poppins-medium']}
                color="grey8"
                paddingTop={'thirty'}
                paddingVertical={'ten'}
                fontSize={15}>
                {translate('accountModal.legal')}
              </RestyleText>
              <DynamicDivider expandRight={true} />
              <LegalItem
                onPress={() => {
                  Linking.openURL(Url.PRIVACY_POLICY)
                }}>
                <RestyleText
                  fontFamily={typography['poppins-medium']}
                  fontSize={14}
                  color="black"
                  paddingVertical={'large'}>
                  {translate('accountModal.privacyPolicy')}
                </RestyleText>
                <SettingsContainerItemIcon
                  source={ArrowRightIcon}
                  style={styles.arrowIcon}
                />
              </LegalItem>
              <DynamicDivider />
              <LegalItem
                onPress={() => {
                  Linking.openURL(Url.TERMS_OF_SERVICE)
                }}>
                <RestyleText
                  fontFamily={typography['poppins-medium']}
                  fontSize={14}
                  color="black"
                  paddingVertical={'large'}>
                  {translate('accountModal.termsOfService')}
                </RestyleText>
                <SettingsContainerItemIcon
                  source={ArrowRightIcon}
                  style={styles.arrowIcon}
                />
              </LegalItem>
              <DynamicDivider />
            </Box>
            {/* =-=-= Log out =-=-= */}
            <Box style={dynamicCSS('marginVertical', SCREEN_HEIGHT * 0.1)}>
              <Box
                height={0.6}
                backgroundColor="divider"
                width={SCREEN_WIDTH}
                style={dynamicCSS('marginLeft', 20)}
              />
              <AccountModalAction center={true} onPress={logoutHandler}>
                <RestyleText
                  fontFamily={typography['poppins-medium']}
                  fontSize={14}
                  paddingVertical={'medium'}
                  color="font">
                  {translate('accountModal.logout')}
                </RestyleText>
              </AccountModalAction>
              <Box
                height={0.6}
                backgroundColor="divider"
                alignSelf="center"
                width={SCREEN_WIDTH * 0.9}
              />
              <Box>
                <AccountModalAction
                  center={true}
                  onPress={() => {
                    if (user?.paused) {
                      setShowDeleteConfirmModal(true)
                      return
                    }
                    setShowDeleteModal(true)
                  }}>
                  <RestyleText
                    fontFamily={typography['poppins-medium']}
                    fontSize={14}
                    paddingVertical={'medium'}
                    color="font">
                    {user?.paused
                      ? translate('accountModal.deleteAccount')
                      : translate('accountModal.deleteOrPauseAccount')}
                  </RestyleText>
                </AccountModalAction>
                <Box
                  height={0.6}
                  backgroundColor="divider"
                  alignSelf="center"
                  width={SCREEN_WIDTH * 0.9}
                />
              </Box>
            </Box>
          </Box>
        </ScrollView>
        {isLoading || isLoadingForDeletion || isGenericLoading ? (
          <Box style={styles.loader}>
            <Indicator color={palette.grey5} size={40} />
          </Box>
        ) : null}

        <PauseAccountModal
          visible={isPauseModalVisible}
          onCloseModal={() => setIPauseModalVisible(false)}
        />
        {/* =-=-= just test  =-=-= */}
        {showDeleteModal ? (
          <DeleteReasons
            setVisibleOfDelteOrPauseDecision={setVisibleOfDelteOrPauseDecision}
            visible={showDeleteModal}
            onCloseModal={() => setShowDeleteModal(false)}
            setShowInARelationshipModal={setShowInARelationshipModal}
          />
        ) : null}
        {showDeleteOrPauseDecision ? (
          <DeleteOrPauseDecision
            onPauseAction={() => {
              mutateUpdateUserProfile({
                paused: true,
              })
              setIPauseModalVisible(true)
              setVisibleOfDelteOrPauseDecision(false)
            }}
            onDeleteAction={() => {
              setShowDeleteConfirmModal(true)
              setVisibleOfDelteOrPauseDecision(false)
            }}
            onCloseModal={() => {
              setVisibleOfDelteOrPauseDecision(false)
            }}
            visible={showDeleteOrPauseDecision}
          />
        ) : null}
        {showInARelationshipModal ? (
          <InARelationship
            visible={showInARelationshipModal}
            onCloseModal={() => setShowInARelationshipModal(false)}
            onDelete={() => {
              setShowCongratsExcitedModal(true)
            }}
          />
        ) : null}
        {showDeleteConfirmModal ? (
          <DeleteConfirmation
            visible={showDeleteConfirmModal}
            onCloseModal={() => {
              setShowDeleteConfirmModal(false)
            }}
            onDeleteConfirm={() => {
              setGenericLoader(true)
              mutateDeleteAccount()
              // navigation.navigate('AUTH_NAVIGATOR', {screen: 'LANDING_SCREEN', isDeleted: true})
              // navigation.navigate('AUTH_NAVIGATOR')
              setShowDeleteConfirmModal(false)
            }}
          />
        ) : null}
        {showCongratsExcitedModal ? (
          <CongratsExcitedModal
            visible={showCongratsExcitedModal}
            onCloseModal={() => setShowCongratsExcitedModal(false)}
            onDelete={() => {
              mutateDeleteAccount()
              setShowCongratsExcitedModal(false)
            }}
          />
        ) : null}
        {showPushNotifModal ? (
          <PushNotificationsModal
            visible={showPushNotifModal}
            onCloseModal={() => setShowPushNotifModal(false)}
            user={user}
            mutateUpdateUserProfile={mutateUpdateUserProfile}
          />
        ) : null}
        {showEmailNotificationModal ? (
          <EmailNotificationsModal
            user={user}
            visible={showEmailNotificationModal}
            onCloseModal={() => setShowEmailNotificationModal(false)}
            mutateUpdateUserProfile={mutateUpdateUserProfile}
          />
        ) : null}
      </AccountModalContent>
    </SafeAreaView>
  )
}

export default AccountModal
