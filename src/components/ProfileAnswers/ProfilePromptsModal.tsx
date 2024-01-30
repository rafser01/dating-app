import React from 'react'
import { Modal } from 'react-native'

import { TPrompt } from '../../fetchers/prompts.types'
import { ListOfTitle } from './ListOfTitles'
import { TUserQuote } from '../../fetchers/user_quotes.types'

type Props = {
  visible: boolean
  onClose: () => void
  onSuccess: (prompt: TPrompt) => void
  answers: TUserQuote[]
}

const ProfilePromptsModal = ({
  visible,
  onClose,
  onSuccess,
  answers,
}: Props) => {
  return (
    <Modal animationType="slide" transparent={false} visible={visible}>
      <ListOfTitle onClose={onClose} onSuccess={onSuccess} answers={answers} />
    </Modal>
  )
}

export default ProfilePromptsModal
