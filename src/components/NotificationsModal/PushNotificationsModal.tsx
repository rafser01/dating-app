import React, { useEffect, useState } from 'react'
import { StyleSheet } from 'react-native'
import Modal from 'react-native-modal'

import { Box } from '../Box'
import { palette } from '../../theme'
import HeaderTitle from './components/HeaderTitle'
import AllNotificationEmail from './components/AllNotificationEmail'
import NewOption from './components/NewOption'
import { translate } from '../../i18n'
import { SCREEN_HEIGHT } from '../../constants'
import { TUser, TUserUpdateRequest } from '../../fetchers/users.types'
import { useDispatch } from 'react-redux'
import {
  AppDispatch,
  updateSeenEnablePushNotificationPreferences,
} from '../../store'
type PushNotificationsProps = {
  visible: boolean
  onCloseModal: () => void
  user: TUser
  mutateUpdateUserProfile: (v: TUserUpdateRequest) => void
}

const PushNotificationsModal: React.FC<PushNotificationsProps> = ({
  visible,
  onCloseModal,
  user,
  mutateUpdateUserProfile,
}): JSX.Element => {
  const {
    push_enabled_likes_refresh,
    push_enabled_new_likes,
    push_enabled_new_matches,
    push_enabled_new_messages,
  } = user
  useEffect(() => {
    if (
      !push_enabled_likes_refresh &&
      !push_enabled_new_likes &&
      !push_enabled_new_matches &&
      !push_enabled_new_messages
    ) {
      setIsEnableAllNotification(false)
    } else {
      setIsEnableAllNotification(true)
    }
  }, [])
  const [isEnableAllNotification, setIsEnableAllNotification] = useState(false)
  const [isEnableALikes, setIsEnableALikes] = useState(push_enabled_new_likes)
  const dispatch = useDispatch<AppDispatch>()
  const [isEnableMatches, setIsEnableMatches] = useState(
    push_enabled_new_matches
  )
  const [isEnableAMessages, setIsEnableAlMessage] = useState(
    push_enabled_new_messages
  )
  const [hasUpdated, setUpdateFlag] = useState(false)
  const [enablePushPromotions, setEnablePushPromotions] =
    useState<boolean>(false)
  const [enablePushAnnouncements, setEnablePushAnnouncement] =
    useState<boolean>(false)

  const updateAll = (v: boolean) => {
    setIsEnableALikes(v)
    setIsEnableAlMessage(v)
    setIsEnableMatches(v)
  }
  useEffect(() => {
    if (isEnableALikes && isEnableAMessages && isEnableMatches) {
      setIsEnableAllNotification(true)
    } else if (!isEnableALikes && !isEnableAMessages && !isEnableMatches) {
      setIsEnableAllNotification(false)
    }

    if (hasUpdated) {
      mutateUpdateUserProfile({
        push_enabled_new_likes: isEnableALikes,
        push_enabled_new_matches: isEnableMatches,
        push_enabled_new_messages: isEnableAMessages,
      })
      setUpdateFlag(false)
    }
  }, [hasUpdated])
  return (
    <Modal
      isVisible={visible}
      style={styles.modalStyle}
      animationType="slide"
      backdropOpacity={0}
      showContent={false}
      animationInTiming={450}
      animationOutTiming={500}
      useNativeDriver={true}
      coverScreen={true}
      hideModalContentWhileAnimating={true}
      animationIn={'slideInUp'}
      animationOut={'slideOutDown'}>
      <HeaderTitle onCloseModal={onCloseModal} title={'Push Notifications'} />
      <AllNotificationEmail
        isAlertMessageEnabled={
          isEnableALikes || isEnableAMessages || isEnableMatches
        }
        title={translate('accountModal.allNotifications')}
        onChange={(value) => {
          setIsEnableAllNotification(value)
          const reqData: TUserUpdateRequest = {}
          if (value) {
            reqData['push_enabled_likes_refresh'] = true
            reqData['push_enabled_new_likes'] = true
            reqData['push_enabled_new_matches'] = true
            reqData['push_enabled_new_messages'] = true
            updateAll(true)
          } else {
            reqData['push_enabled_likes_refresh'] = false
            reqData['push_enabled_new_likes'] = false
            reqData['push_enabled_new_matches'] = false
            reqData['push_enabled_new_messages'] = false
            updateAll(false)
          }
          mutateUpdateUserProfile(reqData)
          dispatch(updateSeenEnablePushNotificationPreferences(true))
        }}
        isEnabled={isEnableAllNotification}
        type={'notification'}
      />
      <Box>
        <NewOption
          title={translate('accountModal.newLikes')}
          isActive={isEnableALikes}
          onChangeAction={(v) => {
            setIsEnableALikes(v)
            setUpdateFlag(true)
          }}
        />
        <NewOption
          title={translate('accountModal.newMatches')}
          isActive={isEnableMatches}
          onChangeAction={(v) => {
            setIsEnableMatches(v)
            setUpdateFlag(true)
          }}
        />
        <NewOption
          title={translate('accountModal.newMessage')}
          isActive={isEnableAMessages}
          onChangeAction={(v) => {
            setIsEnableAlMessage(v)
            setUpdateFlag(true)
          }}
        />
        <NewOption
          title={translate('accountModal.Promotions')}
          isActive={enablePushPromotions}
          onChangeAction={setEnablePushPromotions}
          desc={translate('accountModal.ExclusiverOffers')}
          disabled={true}
        />
        <NewOption
          disabled={true}
          title={translate('accountModal.Announcements')}
          isActive={enablePushAnnouncements}
          onChangeAction={setEnablePushAnnouncement}
          desc={translate('accountModal.WhatsNewOnGather')}
        />
      </Box>
    </Modal>
  )
}
export default PushNotificationsModal

const styles = StyleSheet.create({
  modalStyle: {
    justifyContent: 'flex-start',
    backgroundColor: palette.white,
    margin: 0,
    paddingVertical: SCREEN_HEIGHT * 0.05,
  },
})
