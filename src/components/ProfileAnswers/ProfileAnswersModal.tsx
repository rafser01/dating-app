import React, { useEffect, useState } from 'react'
import { Modal, Platform, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

import { TProfileAnswersQuote } from '../../fetchers/user_quotes.types'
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
  ProfileAnswersModalButtonEdit,
  ProfileAnswersModalButtonEditIcon,
  ProfileAnswersModalBodyTextArea,
} from './ProfileAnswers.styled'
import EditPenIcon from '../../assets/icons/editPen.png'
import ProfilePromptsModal from './ProfilePromptsModal'
import { TPrompt } from '../../fetchers/prompts.types'
import { IS_IOS } from '../../constants/breakpoint'
import { useNavigation } from '@react-navigation/native'

// console.log({IS_IOS})

type Props = {
  visible: boolean
  onClose: () => void
  onSuccess: (quote: TProfileAnswersQuote) => void
  answer: TProfileAnswersQuote
  isSignUp?: boolean
}

const delay = (ms: number) => new Promise((res) => setTimeout(res, ms))

const ProfileAnswersModal = ({
  visible,
  onClose,
  onSuccess,
  answer,
  isSignUp,
}: Props) => {
  const [showModal, setShowModal] = useState<boolean>(false)
  const [updatedAnswer, setUpdatedAnswer] =
    useState<TProfileAnswersQuote>(answer)

  const navigation = useNavigation()

  useEffect(() => {
    if (IS_IOS) {
      console.log('i got here ooo...')
      isSignUp && setShowModal(!showModal)
    }
  }, [isSignUp])

  // const showPrompts = async () => {
  //   if(isSignUp && !IS_IOS){
  //     setShowModal(false)
  //     console.log('waiting... 1s')
  //     await delay(2000)
  //     console.log('waiting... done')
  //     isSignUp && setShowModal(true)
  //   }
  // }

  return (
    <Modal animationType="slide" transparent={false} visible={visible}>
      <SafeAreaView>
        <View>
          <ProfileAnswersModalHeader>
            <Text align="center" size={20} weight="bold">
              Write Answer
            </Text>
            <ProfileAnswersModalHeaderButton
              style={{ position: 'absolute', top: 15, left: 20 }}
              onPress={() => {
                setUpdatedAnswer(answer)
                onClose()
              }}>
              <Text size={15} weight="bold">
                Cancel
              </Text>
            </ProfileAnswersModalHeaderButton>
            <ProfileAnswersModalHeaderButton
              disabled={!updatedAnswer.quote}
              style={{ position: 'absolute', top: 15, right: 20 }}
              onPress={() => onSuccess(updatedAnswer)}>
              <Text
                size={15}
                weight="bold"
                color={updatedAnswer.quote ? 'font' : 'paragraph'}>
                Done
              </Text>
            </ProfileAnswersModalHeaderButton>
          </ProfileAnswersModalHeader>
          <Divider />

          {!IS_IOS && (
            <Text
              style={{
                textAlign: 'center',
                alignSelf: 'center',
                color: 'gray',
                marginTop: 10,
              }}>
              Press the pen icon to add your prefered profile prompt
            </Text>
          )}

          <ProfileAnswersModalBody>
            <ProfileAnswersModalBodyGroupInput>
              <ProfileAnswersModalBodyTextInput
                multiline
                editable={false}
                numberOfLines={1}
                defaultValue={
                  updatedAnswer.prompt ? updatedAnswer.prompt.text : ''
                }
              />
              <ProfileAnswersModalButtonEdit onPress={() => setShowModal(true)}>
                <ProfileAnswersModalButtonEditIcon source={EditPenIcon} />
              </ProfileAnswersModalButtonEdit>
            </ProfileAnswersModalBodyGroupInput>
            <ProfileAnswersModalBodyTextArea
              style={{ minHeight: 150 }}
              multiline
              numberOfLines={4}
              onChangeText={(text: string) => {
                setUpdatedAnswer({ ...updatedAnswer, quote: text })
              }}
              maxLength={160}
              defaultValue={updatedAnswer.quote}
            />
            <Text style={{ position: 'absolute', bottom: 30, right: 25 }}>
              {ANSWER_MAX_LENGTH - updatedAnswer.quote.length}
            </Text>
          </ProfileAnswersModalBody>
        </View>
      </SafeAreaView>
      <ProfilePromptsModal
        visible={showModal}
        onClose={() => setShowModal(false)}
        onSuccess={(prompt: TPrompt) => {
          setUpdatedAnswer({ ...updatedAnswer, prompt })
          setShowModal(false)
        }}
      />
    </Modal>
  )
}

export default ProfileAnswersModal
