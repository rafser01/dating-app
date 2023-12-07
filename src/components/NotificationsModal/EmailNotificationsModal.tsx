import React, { useState } from 'react'
import { StyleSheet } from 'react-native'
import Modal from 'react-native-modal'
import { EmailNotificationsProps } from './EmailNotificationsModal.type'
import { Box } from '../Box'
import { palette } from '../../theme'
import HeaderTitle from './components/HeaderTitle'
import AllNotificationEmail from './components/AllNotificationEmail'
import NewOption from './components/NewOption'
import { translate } from '../../i18n'
import { SCREEN_HEIGHT } from '../../constants'

const EmailNotificationsModal: React.FC<EmailNotificationsProps> = ({
  visible,
  onCloseModal,
}): JSX.Element => {
  const [isEnableAllEmail, setIsEnableAllEmail] = useState(false)
  const [enableEmailNewMessage, setEnableEmailNewMessage] =
    useState<boolean>(false)
  const [enableEmailNewMatch, setEnableEmailNewMatch] = useState<boolean>(false)
  const [enableEmailNewLikes, setEnableEmailNewLikes] = useState<boolean>(false)
  const [enableEmailPromotions, setEnableEmailPromotions] =
    useState<boolean>(false)
  const [enableEmailAnnouncements, setEnableEmailAnnouncement] =
    useState<boolean>(false)
  return (
    <Modal isVisible={visible} style={styles.modalStyle}>
      <HeaderTitle title="Email" onCloseModal={onCloseModal} />
      <AllNotificationEmail
        title="All Emails"
        isEnabled={isEnableAllEmail}
        onChange={setIsEnableAllEmail}
        type={'email'}
      />
      <Box>
        <NewOption
          title={translate('accountModal.newLikes')}
          ParentState={enableEmailNewLikes}
          ChangeParentState={setEnableEmailNewLikes}
        />
        <NewOption
          title={translate('accountModal.newMatches')}
          ParentState={enableEmailNewMatch}
          ChangeParentState={setEnableEmailNewMatch}
        />
        <NewOption
          title={translate('accountModal.newMessage')}
          ParentState={enableEmailNewMessage}
          ChangeParentState={setEnableEmailNewMessage}
        />
        <NewOption
          title={translate('accountModal.Promotions')}
          ParentState={enableEmailPromotions}
          ChangeParentState={setEnableEmailPromotions}
          desc={translate('accountModal.ExclusiverOffers')}
        />
        <NewOption
          title={translate('accountModal.Announcements')}
          ParentState={enableEmailAnnouncements}
          ChangeParentState={setEnableEmailAnnouncement}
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
