import React from 'react'
import { Modal, View } from 'react-native'
import { FlatList } from 'react-native-gesture-handler'
import { SafeAreaView } from 'react-native-safe-area-context'
import { IconButton } from 'react-native-paper'

import useOnceCall from '../../hooks/user-one-call/use-one-call'
import { ANSWER_MAX_LENGTH } from '../../constants/answer'
import Divider from '../Divider'
// import RemoveIcon from '../RemoveIcon'
import Text from '../Text'
import {
  ProfileAnswersModalBodyTextInput,
  ProfileAnswersModalBodyGroupInput,
  ProfileAnswersModalBody,
  ProfileAnswersModalHeader,
  ProfileAnswersModalHeaderButton,
  ProfileAnswersModalHeaderRow,
  ProfileAnswersModalButtonEdit,
  ProfileAnswersModalButtonEditIcon,
  ProfileAnswersModalBodyTextArea,
} from './ProfileAnswers.styled'
import EditPenIcon from '../../assets/icons/editPen.png'
import { usePromptContext } from '../../contexts/prompt'
import { Prompt } from '../../models/prompt.model'
import { ProfileAnswersQuote } from './ProfileAnswers.props'

type Props = {
  visible: boolean
  currentAnswer?: ProfileAnswersQuote | null
  onClose: () => void
  onSeletPrompt: (prompt: Prompt) => void
  onDone: (prompt: Prompt) => void
  onAnswerTextChange: (text: string) => void
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  mode: any
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setMode: any
}

const ProfileAnswersModal = ({
  visible,
  currentAnswer,
  onClose,
  onSeletPrompt,
  onDone,
  onAnswerTextChange,
  mode,
  setMode,
}: Props) => {
  const { prompts, getPrompts } = usePromptContext()

  useOnceCall(async () => {
    getPrompts()
  }, prompts.length === 0)

  const handleClose = () => {
    setMode('prompt')
    onClose()
  }

  const handleSelectPrompt = (prompt: Prompt) => {
    setMode('answer')
    onSeletPrompt(prompt)
  }

  const handleDone = (prompt: Prompt) => {
    setMode('prompt')
    onDone(prompt)
  }

  if (!currentAnswer) return null
  return (
    <Modal animationType="slide" transparent={false} visible={visible}>
      <SafeAreaView>
        {mode === 'prompt' ? (
          <FlatList
            stickyHeaderIndices={[0]}
            ListHeaderComponent={
              <ProfileAnswersModalHeader>
                <Text align="center" size={20} weight="bold">
                  Select a Prompt
                </Text>
                <ProfileAnswersModalHeaderButton style={{ right: 10, top: 6 }}>
                  <IconButton
                    icon="close-thick"
                    size={18}
                    onPress={handleClose}
                  />
                </ProfileAnswersModalHeaderButton>
                <Divider mt="15px" />
              </ProfileAnswersModalHeader>
            }
            data={prompts}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <ProfileAnswersModalHeaderRow
                onPress={() => handleSelectPrompt(item)}>
                <Text color="font">{item.text}</Text>
              </ProfileAnswersModalHeaderRow>
            )}
          />
        ) : (
          <View>
            <ProfileAnswersModalHeader>
              <Text align="center" size={20} weight="bold">
                Write Answer
              </Text>
              <ProfileAnswersModalHeaderButton
                style={{ position: 'absolute', top: 15, left: 20 }}
                onPress={handleClose}>
                <Text size={15} weight="bold">
                  Cancel
                </Text>
              </ProfileAnswersModalHeaderButton>
              <ProfileAnswersModalHeaderButton
                disabled={!currentAnswer.quote}
                style={{ position: 'absolute', top: 15, right: 20 }}
                onPress={handleDone}>
                <Text
                  size={15}
                  weight="bold"
                  color={currentAnswer.quote ? 'font' : 'paragraph'}>
                  Done
                </Text>
              </ProfileAnswersModalHeaderButton>
            </ProfileAnswersModalHeader>
            <Divider />

            <ProfileAnswersModalBody>
              <ProfileAnswersModalBodyGroupInput>
                <ProfileAnswersModalBodyTextInput
                  multiline
                  editable={false}
                  numberOfLines={1}
                  defaultValue={
                    currentAnswer.prompt ? currentAnswer.prompt.text : ''
                  }
                />
                <ProfileAnswersModalButtonEdit
                  onPress={() => setMode('prompt')}>
                  <ProfileAnswersModalButtonEditIcon source={EditPenIcon} />
                </ProfileAnswersModalButtonEdit>
              </ProfileAnswersModalBodyGroupInput>
              <ProfileAnswersModalBodyTextArea
                style={{ minHeight: 150 }}
                multiline
                numberOfLines={4}
                onChangeText={onAnswerTextChange}
                maxLength={160}
                defaultValue={currentAnswer.quote}
              />
              <Text style={{ position: 'absolute', bottom: 30, right: 25 }}>
                {ANSWER_MAX_LENGTH - currentAnswer.quote.length}
              </Text>
            </ProfileAnswersModalBody>
          </View>
        )}
      </SafeAreaView>
    </Modal>
  )
}

export default ProfileAnswersModal
