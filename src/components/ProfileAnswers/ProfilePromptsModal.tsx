import React from 'react'
import { Modal } from 'react-native'

import { TPrompt } from '../../fetchers/prompts.types'
import { ListOfTitle } from './ListOfTitles'

type Props = {
  visible: boolean
  onClose: () => void
  onSuccess: (prompt: TPrompt) => void
}

const ProfilePromptsModal = ({ visible, onClose, onSuccess }: Props) => {
  return (
    <Modal animationType="slide" transparent={false} visible={visible}>
      <ListOfTitle onClose={onClose} onSuccess={onSuccess} />
    </Modal>
  )
}

export default ProfilePromptsModal
