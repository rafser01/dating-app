import React, { useState } from 'react'
import { Image, StyleSheet, Switch, Text } from 'react-native'
import Modal from 'react-native-modal'
import { PushNotifProps } from './PushNotificationsModal.type'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Box } from '../Box'
import { RestyleText } from '../ReStyleText'
import { palette, typography } from '../../theme'
import { SCREEN_WIDTH } from '../../constants'
import HeaderTitle from './components/HeaderTitle'
import AllNotificationEmail from './components/AllNotificationEmail'
import NewOption from './components/NewOption'
import { translate } from '../../i18n'

const PushNotificationsModal: React.FC<PushNotifProps> = ({
  visible,
  onClose,
}): JSX.Element => {
  const [isEnableAllEmail, setIsEnableAllEmail] = useState(false)
  const [enablePushNewMessage, setEnablePushNewMessage] =
    useState<boolean>(false)
  const [enablePushNewMatch, setEnablePushNewMatch] = useState<boolean>(false)
  const [enablePushNewLike, setEnablePushNewLike] = useState<boolean>(false)
  const [enablePushPromotions, setEnablePushPromotions] = useState<boolean>(false)
  const [enablePushAnnouncements, setEnablePushAnnouncement] = useState<boolean>(false)
  return (
    <Modal isVisible={visible} style={styles.modalStyle}>
      <HeaderTitle title={'Push Notifications'} />
      <AllNotificationEmail ParentState={isEnableAllEmail} ChangeParentState={setIsEnableAllEmail} />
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
    paddingVertical: 40,
  },
})
