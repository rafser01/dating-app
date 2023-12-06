import React, { useState } from 'react'
import { StyleSheet } from 'react-native'
import Modal from 'react-native-modal'
import { PushNotificationsProps } from './PushNotificationsModal.type'
import { Box } from '../Box'
import { palette } from '../../theme'
import HeaderTitle from './components/HeaderTitle'
import AllNotificationEmail from './components/AllNotificationEmail'
import NewOption from './components/NewOption'
import { translate } from '../../i18n'
import { SCREEN_HEIGHT } from '../../constants'

const PushNotificationsModal: React.FC<PushNotificationsProps> = ({
  visible,
  onCloseModal,
}): JSX.Element => {
  const [isEnableAllNotif, setIsEnableAllNotif] = useState(false)
  const [enablePushNewMessage, setEnablePushNewMessage] =
    useState<boolean>(false)
  const [enablePushNewMatch, setEnablePushNewMatch] = useState<boolean>(false)
  const [enablePushNewLike, setEnablePushNewLike] = useState<boolean>(false)
  const [enablePushPromotions, setEnablePushPromotions] =
    useState<boolean>(false)
  const [enablePushAnnouncements, setEnablePushAnnouncement] =
    useState<boolean>(false)
  return (
    <Modal isVisible={visible} style={styles.modalStyle}>
      <HeaderTitle onCloseModal={onCloseModal} title={'Push Notifications'} />
      <AllNotificationEmail
        title="All Notificatons"
        ParentState={isEnableAllNotif}
        ChangeParentState={setIsEnableAllNotif}
      />
      <Box>
        <NewOption
          title={translate('accountModal.newLikes')}
          ParentState={enablePushNewLike}
          ChangeParentState={setEnablePushNewLike}
        />
        <NewOption
          title={translate('accountModal.newMatches')}
          ParentState={enablePushNewMatch}
          ChangeParentState={setEnablePushNewMatch}
        />
        <NewOption
          title={translate('accountModal.newMessage')}
          ParentState={enablePushNewMessage}
          ChangeParentState={setEnablePushNewMessage}
        />
        <NewOption
          title={translate('accountModal.Promotions')}
          ParentState={enablePushPromotions}
          ChangeParentState={setEnablePushPromotions}
          desc={translate('accountModal.ExclusiverOffers')}
        />
        <NewOption
          title={translate('accountModal.Announcements')}
          ParentState={enablePushAnnouncements}
          ChangeParentState={setEnablePushAnnouncement}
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
