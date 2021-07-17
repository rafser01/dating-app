import React, { useEffect } from 'react'
import { useState } from 'react'
import { Answer } from '../../models/answer.model'
import { ProfileAnswersProps } from './ProfileAnswers.props'
import {
  ProfileAnswersRow,
  ProfileAnswersRowText,
  ProfileAnswersRowButtonRound,
  ProfileAnswersModalHeader,
  ProfileAnswersModalHeaderButton,
  ProfileAnswersModalHeaderButtonIcon,
  ProfileAnswersModalButtonEdit,
  ProfileAnswersModalButtonEditIcon,
  ProfileAnswersModalHeaderRow,
  ProfileAnswersModalBody,
  ProfileAnswersModalBodyTextInput,
  ProfileAnswersModalBodyTextArea,
  ProfileAnswersModalBodyGroupInput,
} from './ProfileAnswers.styled'
import Text from '../../components/Text'
import { SafeAreaView, FlatList, Modal, View } from 'react-native'
import EditPenIcon from '../../assets/icons/editPen.png'
import RemoveIcon from '../../assets/icons/remove.png'
import PlusWhiteIcon from '../../assets/icons/plus-white.png'
import { ANSWER_MAX_LENGTH } from '../../constants/answer'
import { useTheme } from '@react-navigation/native'
import Divider from '../Divider'

const data: Array<string> = [
  'A Shower Thought i recently had',
  'A life goal of mine',
  'A random fact i love is',
  'A social cause i care about',
  'All i ask is that you',
  'An overshare',
  'Believe it or not, I',
  'Best travel story',
  "Biggest risk i've taken",
  'Change my mind about',
  'Dating me is like',
  'Do you agree or disagree that',
  "Don't hate me if i",
  'Fact about me that surprises people',
  'First round is on me if',
  'Give me travel tips for',
]

const ProfileAnswers = ({
  showRequired = true,
  initialAnswers = [],
  onChangeAnswers,
}: ProfileAnswersProps) => {
  const theme = useTheme()
  const [dataPrompt, setDataPrompt] = useState<Array<string>>(data)
  const [showModal, setShowModal] = useState<boolean>(false)
  const [answersRequired, setAnswersRequired] = useState<number | undefined>()
  const [currentAnswer, setCurrentAnswer] = useState<Answer | undefined>()
  const [answers, setAnswers] = useState<Answer[]>(initialAnswers)

  useEffect(() => {
    if (onChangeAnswers) {
      onChangeAnswers(
        answers.filter(
          answer => answer.required && answer.title !== '' && answer.text !== ''
        )
      )
    }
    setAnswersRequired(answers.filter(answer => answer.required).length)
  }, [answers])

  const handleAddAnswer = (id: number) => {
    const _answer: Answer | undefined = answers.find(answer => answer.id === id)
    if (_answer) {
      setCurrentAnswer(_answer)
      setShowModal(true)
    }
  }

  const handleRemoveAnswer = (id: number) => {
    const _answers: Answer[] = answers.map(answer => {
      if (answer.id === id) return { ...answer, title: '', text: '' }
      return answer
    })
    setAnswers(_answers.map(answer => answer))
  }

  const handleSeletedPrompt = (index: number) => {
    if (dataPrompt[index] && currentAnswer) {
      const _answers: Answer[] = answers.map(answer => {
        if (answer.id === currentAnswer.id) {
          answer.title = dataPrompt[index]
          setCurrentAnswer({ ...answer, text: currentAnswer.text })
        }
        return answer
      })
      setAnswers(_answers.map(answer => answer))
    }
  }

  const handleEditPrompt = () => {
    if (currentAnswer) setCurrentAnswer({ ...currentAnswer, title: '' })
  }

  const handleDone = () => {
    if (currentAnswer) {
      const _answers: Answer[] = answers.map(answer => {
        if (answer.id === currentAnswer.id) answer.text = currentAnswer.text
        return answer
      })
      setAnswers(_answers.map(answer => answer))
    }

    setAnswers(answers.map(answer => answer))
    setShowModal(false)
    setCurrentAnswer(undefined)
  }

  const handleCloseModal = () => {
    if (currentAnswer && !(currentAnswer.title && currentAnswer.text)) {
      const _answers: Answer[] = answers.map(answer => {
        if (answer.id === currentAnswer.id)
          return { ...answer, title: '', text: '' }
        return answer
      })
      setAnswers(_answers.map(answer => answer))
    }
    setShowModal(false)
    setCurrentAnswer(undefined)
  }

  return (
    <SafeAreaView>
      {answers.map((item, key) => (
        <ProfileAnswersRow
          key={key}
          valid={item.title !== '' && item.text !== ''}>
          <ProfileAnswersRowText
            font="system"
            isItalic={item.title !== '' ? false : true}
            valid={item.title !== ''}>
            {item.title !== '' ? item.title : 'Select a Prompt'}
          </ProfileAnswersRowText>
          <ProfileAnswersRowText
            font="system"
            isItalic={item.title !== '' ? false : true}>
            {item.text !== '' ? item.text : 'And write your own answer'}
          </ProfileAnswersRowText>
          <ProfileAnswersRowButtonRound
            valid={item.title !== '' && item.text !== ''}
            style={{
              shadowColor: '#000',
              shadowOffset: {
                width: 0,
                height: 2,
              },
              shadowOpacity: 0.25,
              shadowRadius: 3.84,

              elevation: 3,
              zIndex: 3,
            }}
            onPress={() =>
              item.title !== '' && item.text !== ''
                ? handleRemoveAnswer(item.id)
                : handleAddAnswer(item.id)
            }>
            {item.title !== '' && item.text !== '' ? (
              <ProfileAnswersModalHeaderButtonIcon source={RemoveIcon} />
            ) : (
              <ProfileAnswersModalHeaderButtonIcon source={PlusWhiteIcon} />
            )}
          </ProfileAnswersRowButtonRound>
        </ProfileAnswersRow>
      ))}
      {showRequired && answersRequired && (
        <Text
          color="paragraph"
          style={{
            marginLeft: 5,
          }}>{`${answersRequired} required`}</Text>
      )}

      <Modal animationType="slide" transparent={false} visible={showModal}>
        <SafeAreaView>
          {!(currentAnswer && currentAnswer.title) ? (
            <View>
              <ProfileAnswersModalHeader>
                <Text align="center" size={20} weight="bold">
                  Select a Prompt
                </Text>
                <ProfileAnswersModalHeaderButton
                  style={{ top: 18, right: 20 }}
                  onPress={handleCloseModal}>
                  <ProfileAnswersModalHeaderButtonIcon source={RemoveIcon} />
                </ProfileAnswersModalHeaderButton>
              </ProfileAnswersModalHeader>
              <Divider />

              <FlatList
                data={dataPrompt}
                keyExtractor={(item, index) => index.toString()}
                renderItem={({ item, index }) => (
                  <ProfileAnswersModalHeaderRow
                    onPress={() => handleSeletedPrompt(index)}>
                    <Text color="font">{item}</Text>
                  </ProfileAnswersModalHeaderRow>
                )}
              />
            </View>
          ) : (
            <View>
              <ProfileAnswersModalHeader>
                <Text align="center" size={20} weight="bold">
                  Write Answer
                </Text>
                <ProfileAnswersModalHeaderButton
                  style={{ position: 'absolute', top: 15, left: 20 }}
                  onPress={handleCloseModal}>
                  <Text size={15} weight="bold">
                    Cancel
                  </Text>
                </ProfileAnswersModalHeaderButton>
                <ProfileAnswersModalHeaderButton
                  disabled={!currentAnswer.text}
                  style={{ position: 'absolute', top: 15, right: 20 }}
                  onPress={handleDone}>
                  <Text
                    size={15}
                    weight="bold"
                    color={currentAnswer.text ? 'font' : 'paragraph'}>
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
                    defaultValue={currentAnswer.title}
                  />
                  <ProfileAnswersModalButtonEdit onPress={handleEditPrompt}>
                    <ProfileAnswersModalButtonEditIcon source={EditPenIcon} />
                  </ProfileAnswersModalButtonEdit>
                </ProfileAnswersModalBodyGroupInput>
                <ProfileAnswersModalBodyTextArea
                  style={{ minHeight: 150 }}
                  multiline
                  numberOfLines={4}
                  onChangeText={text =>
                    setCurrentAnswer({ ...currentAnswer, text })
                  }
                  maxLength={160}
                  defaultValue={currentAnswer.text}
                />
                <Text style={{ position: 'absolute', bottom: 30, right: 25 }}>
                  {ANSWER_MAX_LENGTH - currentAnswer.text.length}
                </Text>
              </ProfileAnswersModalBody>
            </View>
          )}
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  )
}

export default ProfileAnswers
