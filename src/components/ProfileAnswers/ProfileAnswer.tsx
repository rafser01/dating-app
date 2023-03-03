import React, { useRef, useState } from 'react'
import { Pressable } from 'react-native'

import {
  ProfileAnswersRow,
  ProfileAnswersRowText,
  ProfileAnswersRowButtonRound,
  ProfileAnswersButton,
  ProfileAnswersButtonContainer,
  ProfileAnswersRowTextPrompt,
  EditButton,
} from './ProfileAnswers.styled'
import { TProfileAnswersQuote } from '../../fetchers/user_quotes.types'
import { theme } from '../../theme'
import XIcon from '../../assets/icons/x-icon.png'

import ProfileAnswersModal from './ProfileAnswersModal'
import { translate } from '../../i18n'
import { testAutomationIds } from '../../constants'

type Props = {
  onRemoveAnswer?: (answer: TProfileAnswersQuote) => void
  onAddOrUpdateAnswer: (answer: TProfileAnswersQuote) => void
  answer: TProfileAnswersQuote
  isSignUp?: boolean
  answersCount: number
}

const ProfileAnswer = ({
  onAddOrUpdateAnswer,
  answer,
  isSignUp,
  answersCount,
}: Props) => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const actionSheet: any = useRef()
  const [showModal, setShowModal] = useState<boolean>(false)

  const showActionSheet = () => {
    actionSheet?.current.show()
  }

  const onQuoteAddOrUpdate = (quote: TProfileAnswersQuote) => {
    onAddOrUpdateAnswer(quote)
    setShowModal(false)
  }

  return (
    <>
      <Pressable
        testID={testAutomationIds.testProfileAnswer}
        onPress={() => setShowModal(true)}>
        <ProfileAnswersRow
          valid={
            !!answer.prompt && answer.prompt.text !== '' && answer.quote !== ''
          }>
          <ProfileAnswersRowText
            font="system"
            isItalic={!!answer.prompt && answer.prompt.text === ''}
            valid={!!answer.prompt && answer.prompt.text !== ''}>
            {answer && answer.prompt && answer.prompt.text !== ''
              ? answer.prompt && answer.prompt.text + '...'
              : translate('profileAnswers.selectAPrompt')}
          </ProfileAnswersRowText>
          <ProfileAnswersRowTextPrompt
            font="system"
            valid={!!answer.prompt && answer.prompt.text !== ''}
            isItalic={
              answer && answer.prompt && answer.prompt.text !== ''
                ? false
                : true
            }>
            {answer && answer.quote !== ''
              ? answer.quote
              : translate('profileAnswers.writeYourOwnAnswer')}
          </ProfileAnswersRowTextPrompt>
          <ProfileAnswersRowButtonRound
            valid={!!answer.prompt && answer.prompt.text !== ''}>
            {answer && answer.prompt && answer.prompt.text !== '' ? (
              <ProfileAnswersButtonContainer style={{}}>
                <Pressable onPress={showActionSheet}>
                  <EditButton source={XIcon} />
                </Pressable>
              </ProfileAnswersButtonContainer>
            ) : (
              <ProfileAnswersButtonContainer>
                <ProfileAnswersButton
                  icon="plus-thick"
                  color={theme.colors.white}
                  size={16}
                  onPress={showActionSheet}
                />
              </ProfileAnswersButtonContainer>
            )}
          </ProfileAnswersRowButtonRound>
        </ProfileAnswersRow>
      </Pressable>

      <ProfileAnswersModal
        isSignUp={isSignUp}
        visible={showModal}
        onClose={() => setShowModal(false)}
        onSuccess={onQuoteAddOrUpdate}
        answer={answer}
        answersCount={answersCount}
      />
    </>
  )
}

export default ProfileAnswer
