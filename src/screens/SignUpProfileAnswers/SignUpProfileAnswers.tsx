import React, { useEffect } from 'react'
import { useState } from 'react'
import SignUpTemplate from '../../templates/SignUpTemplate'
import { SignUpProfileAnswersProps } from './SignUpProfileAnswers.props'
import {
  SignUpProfileAnswersContainer,
  SignUpProfileAnswersRow,
  SignUpProfileAnswersRowText,
  SignUpProfileAnswersRowButtonRound,
  SignUpProfileAnswersRowButtonRoundText,
  SignUpProfileAnswersModalContainer,
  SignUpProfileAnswersModalHeader,
  SignUpProfileAnswersModalHeaderTitle,
  SignUpProfileAnswersModalHeaderButton,
  SignUpProfileAnswersModalHeaderRow,
  SignUpProfileAnswersModalBody,
  SignUpProfileAnswersModalBodyTextInput,
  SignUpProfileAnswersModalBodyGroupInput,
} from './SignUpProfileAnswers.styled'

import { Text, FlatList, Modal } from 'react-native'

type Answer = {
  id: number
  title: string
  text: string
  required: boolean
}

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

const SignUpProfileAnswersScreen = ({
  navigation,
}: SignUpProfileAnswersProps) => {
  const [dataPrompt, setDataPrompt] = useState<Array<string>>(data)
  const [showModal, setShowModal] = useState<boolean>(false)
  const [disabled, setDisabled] = useState<boolean>(false)
  const [answersRequired, setAnswersRequired] = useState<number | undefined>()
  const [currentAnswer, setCurrentAnswer] = useState<Answer | undefined>()
  const [answers, setAnswers] = useState<Answer[]>([
    {
      id: 1,
      title: '',
      text: '',
      required: true,
    },
    {
      id: 2,
      title: '',
      text: '',
      required: true,
    },
    {
      id: 3,
      title: '',
      text: '',
      required: true,
    },
  ])

  useEffect(() => {
    setAnswersRequired(answers.filter(answer => answer.required).length)
  }, [answers])

  const handleAddAnswer = (id: number) => {
    const _answer: Answer | undefined =
      answers.filter(answer => answer.id === id)[0] || undefined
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
    setAnswers([..._answers])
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
      setAnswers([..._answers])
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
      setAnswers([..._answers])
    }

    setAnswers([...answers])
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
      setAnswers([..._answers])
    }
    setShowModal(false)
    setCurrentAnswer(undefined)
  }

  return (
    <SignUpTemplate
      title="Write your profile answers"
      disabled={disabled}
      onNextPress={() => navigation.navigate('SIGN_UP_MODE_SCREEN')}>
      <SignUpProfileAnswersContainer>
        <FlatList
          data={answers}
          keyExtractor={item => item.id.toString()}
          renderItem={({ item }) => (
            <SignUpProfileAnswersRow
              valid={item.title !== '' && item.text !== ''}>
              <SignUpProfileAnswersRowText>
                {item.title !== '' ? item.title : 'Select a Prompt'}
              </SignUpProfileAnswersRowText>
              <SignUpProfileAnswersRowText>
                {item.text !== '' ? item.text : 'And write your own answer'}
              </SignUpProfileAnswersRowText>
              <SignUpProfileAnswersRowButtonRound
                valid={item.title !== '' && item.text !== ''}
                onPress={() =>
                  item.title !== '' && item.text !== ''
                    ? handleRemoveAnswer(item.id)
                    : handleAddAnswer(item.id)
                }>
                <SignUpProfileAnswersRowButtonRoundText
                  valid={item.title !== '' && item.text !== ''}>
                  {item.title !== '' && item.text !== '' ? 'x' : '+'}
                </SignUpProfileAnswersRowButtonRoundText>
              </SignUpProfileAnswersRowButtonRound>
            </SignUpProfileAnswersRow>
          )}
        />
        {answersRequired && (
          <Text
            style={{
              color: '#bbbbbb',
              marginLeft: 5,
            }}>{`${answersRequired} required`}</Text>
        )}

        <Modal animationType="slide" transparent={false} visible={showModal}>
          <SignUpProfileAnswersModalContainer>
            {!(currentAnswer && currentAnswer.title) ? (
              <SignUpProfileAnswersModalContainer>
                <SignUpProfileAnswersModalHeader>
                  <SignUpProfileAnswersModalHeaderTitle>
                    Select a Prompt
                  </SignUpProfileAnswersModalHeaderTitle>
                  <SignUpProfileAnswersModalHeaderButton
                    style={{ top: 10, right: 20 }}
                    onPress={() => handleCloseModal()}>
                    <Text style={{ fontSize: 20, fontWeight: 'bold' }}>X</Text>
                  </SignUpProfileAnswersModalHeaderButton>
                </SignUpProfileAnswersModalHeader>

                <FlatList
                  data={dataPrompt}
                  keyExtractor={(item, index) => index.toString()}
                  renderItem={({ item, index }) => (
                    <SignUpProfileAnswersModalHeaderRow
                      onPress={() => handleSeletedPrompt(index)}>
                      <Text style={{ color: '#000000' }}>{item}</Text>
                    </SignUpProfileAnswersModalHeaderRow>
                  )}
                />
              </SignUpProfileAnswersModalContainer>
            ) : (
              <SignUpProfileAnswersModalContainer>
                <SignUpProfileAnswersModalHeader>
                  <SignUpProfileAnswersModalHeaderTitle>
                    Write Answer
                  </SignUpProfileAnswersModalHeaderTitle>
                  <SignUpProfileAnswersModalHeaderButton
                    style={{ position: 'absolute', top: 15, left: 20 }}
                    onPress={() => handleCloseModal()}>
                    <Text style={{ fontSize: 15, fontWeight: 'bold' }}>
                      Cancel
                    </Text>
                  </SignUpProfileAnswersModalHeaderButton>
                  <SignUpProfileAnswersModalHeaderButton
                    disabled={!currentAnswer.text}
                    style={{ position: 'absolute', top: 15, right: 20 }}
                    onPress={() => handleCloseModal()}>
                    <Text
                      style={{
                        fontSize: 15,
                        fontWeight: 'bold',
                        color: currentAnswer.text ? '#000000' : '#bbbbbb',
                      }}
                      onPress={() => handleDone()}>
                      Done
                    </Text>
                  </SignUpProfileAnswersModalHeaderButton>
                </SignUpProfileAnswersModalHeader>

                <SignUpProfileAnswersModalBody>
                  <SignUpProfileAnswersModalBodyGroupInput>
                    <SignUpProfileAnswersModalBodyTextInput
                      multiline
                      editable={false}
                      numberOfLines={1}
                      defaultValue={currentAnswer.title}
                      style={{
                        textAlignVertical: 'center',
                        paddingRight: 60,
                        color: '#000000',
                      }}
                    />
                    <SignUpProfileAnswersModalHeaderButton
                      style={{
                        padding: 15,
                        right: 10,
                        borderColor: '#ebebeb',
                        justifyContent: 'center',
                        borderLeftWidth: 1,
                        height: 60,
                      }}
                      onPress={() => handleEditPrompt()}>
                      <Text>🖊️</Text>
                    </SignUpProfileAnswersModalHeaderButton>
                  </SignUpProfileAnswersModalBodyGroupInput>
                  <SignUpProfileAnswersModalBodyTextInput
                    multiline
                    numberOfLines={4}
                    onChangeText={text =>
                      setCurrentAnswer({ ...currentAnswer, text })
                    }
                    maxLength={160}
                    defaultValue={currentAnswer.text}
                  />
                  <Text style={{ position: 'absolute', bottom: 30, right: 25 }}>
                    {160 - currentAnswer.text.length}
                  </Text>
                </SignUpProfileAnswersModalBody>
              </SignUpProfileAnswersModalContainer>
            )}
          </SignUpProfileAnswersModalContainer>
        </Modal>
      </SignUpProfileAnswersContainer>
    </SignUpTemplate>
  )
}

export default SignUpProfileAnswersScreen
