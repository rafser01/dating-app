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
type EmailNotificationsProps = {
  visible: boolean
  onCloseModal: () => void
  user: TUser
  mutateUpdateUserProfile: (v: TUserUpdateRequest) => void
}

const EmailNotificationsModal: React.FC<EmailNotificationsProps> = ({
  visible,
  onCloseModal,
  user,
  mutateUpdateUserProfile,
}): JSX.Element => {
  const {
    email_enabled_likes_refresh,
    email_enabled_marketing,
    email_enabled_new_likes,
    email_enabled_new_matches,
    email_enabled_new_messages,
  } = user

  useEffect(() => {
    if (
      !email_enabled_marketing &&
      !email_enabled_new_likes &&
      !email_enabled_new_matches &&
      !email_enabled_new_messages &&
      !email_enabled_likes_refresh
    ) {
      setIsEnableAllEmail(false)
    } else {
      setIsEnableAllEmail(true)
    }
  }, [])
  const [isEnableALikes, setIsEnableALikes] = useState(email_enabled_new_likes)
  const [isEnableMatches, setIsEnableMatches] = useState(
    email_enabled_new_matches
  )
  const [isEnableAMessages, setIsEnableAlMessage] = useState(
    email_enabled_new_messages
  )
  const [isEnableForAnnouncements, setIsEnableForAnnouncements] =
    useState(false)
  const [isEnableForLikesRefresh, setIsEnableForLikesRefresh] = useState(false)

  const [isEnableAllEmail, setIsEnableAllEmail] = useState(false)

  const [hasUpdated, setUpdateFlag] = useState(false)

  useEffect(() => {
    if (
      isEnableALikes &&
      isEnableAMessages &&
      isEnableMatches &&
      isEnableForAnnouncements &&
      isEnableForLikesRefresh
    ) {
      setIsEnableAllEmail(true)
    } else {
      setIsEnableAllEmail(false)
    }
    if (hasUpdated) {
      mutateUpdateUserProfile({
        email_enabled_likes_refresh: isEnableForLikesRefresh,
        email_enabled_marketing: isEnableForAnnouncements,
        email_enabled_new_likes: isEnableALikes,
        email_enabled_new_matches: isEnableMatches,
        email_enabled_new_messages: isEnableAMessages,
      })
      setUpdateFlag(false)
    }
  }, [hasUpdated])

  const updateAll = (v: boolean) => {
    setIsEnableALikes(v)
    setIsEnableMatches(v)
    setIsEnableAlMessage(v)
    setIsEnableForAnnouncements(v)
    setIsEnableForLikesRefresh(v)
  }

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
      <HeaderTitle title="Email" onCloseModal={onCloseModal} />
      <AllNotificationEmail
        title={translate('accountModal.allEmails')}
        isEnabled={isEnableAllEmail}
        isAlertMessageEnabled={
          isEnableALikes ||
          isEnableAMessages ||
          isEnableForAnnouncements ||
          isEnableForLikesRefresh ||
          isEnableMatches
        }
        onChange={(value) => {
          setIsEnableAllEmail(value)
          const reqData: TUserUpdateRequest = {}
          if (value) {
            reqData['email_enabled_likes_refresh'] = true
            reqData['email_enabled_marketing'] = true
            reqData['email_enabled_new_likes'] = true
            reqData['email_enabled_new_matches'] = true
            reqData['email_enabled_new_messages'] = true
            updateAll(true)
          } else {
            reqData['email_enabled_likes_refresh'] = false
            reqData['email_enabled_marketing'] = false
            reqData['email_enabled_new_likes'] = false
            reqData['email_enabled_new_matches'] = false
            reqData['email_enabled_new_messages'] = false
            updateAll(false)
          }
          mutateUpdateUserProfile(reqData)
        }}
        type={'email'}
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
          title={translate('accountModal.likesRefresh')}
          isActive={isEnableForLikesRefresh}
          onChangeAction={(v) => {
            setIsEnableForLikesRefresh(v)
            setUpdateFlag(true)
          }}
          // desc={translate('accountModal.ExclusiverOffers')}
        />
        <NewOption
          title={translate('accountModal.Announcements')}
          isActive={isEnableForAnnouncements}
          onChangeAction={(v) => {
            setIsEnableForAnnouncements(v)
            setUpdateFlag(true)
          }}
          desc={translate('accountModal.WhatsNewOnGather')}
        />
      </Box>
    </Modal>
  )
}

export default EmailNotificationsModal

const styles = StyleSheet.create({
  modalStyle: {
    justifyContent: 'flex-start',
    backgroundColor: palette.white,
    margin: 0,
    paddingVertical: SCREEN_HEIGHT * 0.05,
  },
})
