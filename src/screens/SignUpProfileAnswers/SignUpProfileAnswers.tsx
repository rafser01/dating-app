import React, { useEffect } from 'react'
import { useState } from 'react'
// import { Answer } from '../../models/answer.model'
import ProfileAnswers from '../../components/ProfileAnswers'
import SignUpTemplate from '../../templates/SignUpTemplate'
import { SignUpProfileAnswersProps } from './SignUpProfileAnswers.props'
import { SignUpProfileAnswersContainer } from './SignUpProfileAnswers.styled'
import { REQUIRED_ANSWERS_QUANTITY } from '../../constants/answer'

// const initialAnswers: Answer[] = [
//   {
//     id: 1,
//     title: '',
//     text: '',
//     required: true,
//   },
//   {
//     id: 2,
//     title: '',
//     text: '',
//     required: true,
//   },
//   {
//     id: 3,
//     title: '',
//     text: '',
//     required: true,
//   },
// ]

const SignUpProfileAnswersScreen = ({
  navigation,
}: SignUpProfileAnswersProps) => {
  // const [answers, setAnswers] = useState<Answer[]>([])
  const [disabled, setDisabled] = useState<boolean>(false)

  // useEffect(() => {
  //   const completedAnswer = answers.filter(
  //     (answer: Answer) =>
  //       answer.required && answer.title !== '' && answer.text !== ''
  //   )
  //   setDisabled(!(completedAnswer.length === REQUIRED_ANSWERS_QUANTITY))
  // }, [answers])

  return (
    <SignUpTemplate
      title="Write your profile answers"
      disabled={disabled}
      onNextPress={() => navigation.navigate('SIGN_UP_MODE_SCREEN')}>
      <SignUpProfileAnswersContainer>
        <ProfileAnswers
        // onChangeAnswers={setAnswers}
        // initialAnswers={initialAnswers}
        />
      </SignUpProfileAnswersContainer>
    </SignUpTemplate>
  )
}

export default SignUpProfileAnswersScreen
