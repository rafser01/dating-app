import React, { useEffect, useRef, useState } from 'react'
import { Modal, TextInput, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

import {
  TProfileAnswersQuote,
  TUserQuote,
} from '../../fetchers/user_quotes.types'
import { ANSWER_MAX_LENGTH } from '../../constants/answer'
import Divider from '../Divider'
import Text from '../Text'
import {
  ProfileAnswersModalBodyTextInput,
  ProfileAnswersModalBodyGroupInput,
  ProfileAnswersModalBody,
  ProfileAnswersModalHeader,
  ProfileAnswersModalHeaderButton,
  ProfileAnswersModalButtonEdit,
  ProfileAnswersModalButtonEditIcon,
  ProfileAnswersModalBodyTextArea,
  styles,
} from './ProfileAnswers.styled'
import EditPenIcon from '../../assets/icons/editPen.png'
import ProfilePromptsModal from './ProfilePromptsModal'
import { TPrompt } from '../../fetchers/prompts.types'
import { IS_IOS } from '../../constants/breakpoint'
import { translate } from '../../i18n'
import { testAutomationIds } from '../../constants'
import { ListOfTitle } from './ListOfTitles'
import { RestyleText } from '../ReStyleText'
import { typography } from '../../theme'

type Props = {
  visible: boolean
  onClose: () => void
  onSuccess: (quote: TProfileAnswersQuote) => void
  answer: TProfileAnswersQuote
  isSignUp?: boolean
  answers: TUserQuote[]
}

const ProfileAnswersModal = ({
  visible,
  onClose,
  onSuccess,
  answer,
  isSignUp,
  answers,
}: Props) => {
  const [showModal, setShowModal] = useState<boolean>(false)
  const [updatedAnswer, setUpdatedAnswer] =
    useState<TProfileAnswersQuote>(answer)

  useEffect(() => {
    if (IS_IOS) {
      isSignUp && setShowModal(!showModal)
    }
  }, [isSignUp])

  const textInput = useRef<TextInput>()

  const numCharsRemaining = ANSWER_MAX_LENGTH - updatedAnswer.quote.length
  useEffect(() => {
    if (!showModal) {
      textInput?.current?.focus()
    }
  }, [showModal])

  return (
    <Modal animationType="slide" transparent={false} visible={visible}>
      {!updatedAnswer?.prompt?.text ? (
        <ListOfTitle
          onClose={onClose}
          onSuccess={(prompt) => {
            setUpdatedAnswer({ ...updatedAnswer, prompt })
          }}
          answers={answers}
        />
      ) : (
        <SafeAreaView style={styles.safeView}>
          <View style={styles.innerContainer}>
            <ProfileAnswersModalHeader>
              <RestyleText
                fontFamily="poppins-semibold"
                textAlign="center"
                fontSize={20}
                fontWeight={IS_IOS ? '700' : '100'}>
                {translate('profileAnswers.writeAnswer')}
              </RestyleText>
              <ProfileAnswersModalHeaderButton
                style={styles.headerButton}
                onPress={() => {
                  setUpdatedAnswer(answer)
                  onClose()
                }}>
                <RestyleText
                  color="primary"
                  fontFamily="poppins-medium"
                  fontSize={15}>
                  {translate('common.cancel')}
                </RestyleText>
              </ProfileAnswersModalHeaderButton>
              <ProfileAnswersModalHeaderButton
                ref={textInput}
                testID={testAutomationIds.testProfileAnswersModalSaveButton}
                disabled={!updatedAnswer.quote}
                style={styles.doneButtonStyle}
                onPress={() => onSuccess(updatedAnswer)}>
                <RestyleText
                  fontSize={15}
                  fontFamily="poppins-medium"
                  color={updatedAnswer.quote ? 'primary' : 'grey'}>
                  {translate('profileAnswers.done')}
                </RestyleText>
              </ProfileAnswersModalHeaderButton>
            </ProfileAnswersModalHeader>
            <Divider />

            {!IS_IOS && (
              <Text style={styles.promptTextStyle}>
                {translate('profileAnswers.pressPenIcon')}
              </Text>
            )}

            <ProfileAnswersModalBody>
              <ProfileAnswersModalBodyGroupInput>
                <ProfileAnswersModalBodyTextInput
                  style={{ fontFamily: typography['poppins'] }}
                  onTouchEnd={() =>
                    updatedAnswer?.prompt?.text && setShowModal(true)
                  }
                  multiline
                  editable={false}
                  numberOfLines={1}
                  defaultValue={
                    updatedAnswer.prompt ? updatedAnswer.prompt.text : ''
                  }
                />
                <ProfileAnswersModalButtonEdit
                  testID={testAutomationIds.testProfileAnswerModalEditButton}
                  onPress={() => setShowModal(true)}>
                  <ProfileAnswersModalButtonEditIcon source={EditPenIcon} />
                </ProfileAnswersModalButtonEdit>
              </ProfileAnswersModalBodyGroupInput>
              <ProfileAnswersModalBodyTextArea
                placeholder={updatedAnswer?.prompt?.preview || ''}
                testID={testAutomationIds.testProfileAnswerModalTextArea}
                style={styles.bodyTextArea}
                autoFocus
                multiline
                numberOfLines={4}
                onChangeText={(text: string) => {
                  setUpdatedAnswer({
                    ...updatedAnswer,
                    quote: text,
                  })
                }}
                maxLength={ANSWER_MAX_LENGTH}
                defaultValue={updatedAnswer.quote}
              />
              <Text
                style={
                  numCharsRemaining > 0
                    ? styles.answerLengthStyle
                    : { ...styles.answerLengthStyle, ...styles.red }
                }>
                {numCharsRemaining}
              </Text>
            </ProfileAnswersModalBody>
          </View>
        </SafeAreaView>
      )}

      <ProfilePromptsModal
        visible={showModal}
        onClose={() => setShowModal(false)}
        onSuccess={(prompt: TPrompt) => {
          setUpdatedAnswer({ ...updatedAnswer, prompt })
          setShowModal(false)
        }}
        selectedPrompt={updatedAnswer?.prompt || null}
        answers={answers}
      />
    </Modal>
  )
}

export default ProfileAnswersModal
