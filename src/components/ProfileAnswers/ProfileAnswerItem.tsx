import React, { useState } from 'react'
import { Pressable, View } from 'react-native'
import Entypo from 'react-native-vector-icons/Entypo'
import {
  ProfileAnswersRow,
  ProfileAnswersRowButtonRound,
  ProfileAnswersButton,
} from './ProfileAnswers.styled'
import {
  TProfileAnswersQuote,
  TUserQuote,
} from '../../fetchers/user_quotes.types'
import { theme } from '../../theme'

import ProfileAnswersModal from './ProfileAnswersModal'
import { translate } from '../../i18n'
import { testAutomationIds } from '../../constants'

import { profileAnswerStyle } from './ProfileAnswers.style'
import { dynamicCSS } from '../../utils/styleUtils'
import { Box } from '../Box'
import { RestyleText } from '../ReStyleText'

type Props = {
  onRemoveAnswer?: (answer: TProfileAnswersQuote) => void
  onAddOrUpdateAnswer: (answer: TProfileAnswersQuote) => void
  answer: TProfileAnswersQuote
  isSignUp?: boolean
  answersCount: number
  answers: TUserQuote[]
}

const ProfileAnswer = ({
  onAddOrUpdateAnswer,
  answer,
  isSignUp,
  answersCount,
  answers,
}: Props) => {
  const [showModal, setShowModal] = useState<boolean>(false)

  const showActionSheet = () => {
    setShowModal(true)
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
          <RestyleText
            fontSize={14}
            numberOfLines={1}
            ellipsizeMode="tail"
            style={
              !!answer.prompt && answer.prompt.text !== ''
                ? profileAnswerStyle.validPromptTitle
                : profileAnswerStyle.defaultPromptTitle
            }>
            {answer && answer.prompt && answer.prompt.text !== ''
              ? (answer?.prompt && answer?.prompt?.text) || ''
              : translate('profileAnswers.selectAPrompt')}
          </RestyleText>
          <RestyleText
            style={[
              profileAnswerStyle.promptAnswer,
              answer &&
                answer.quote === '' &&
                dynamicCSS('fontStyle', 'italic'),
            ]}
            numberOfLines={2}>
            {answer && answer.quote !== ''
              ? answer?.quote || ''
              : translate('profileAnswers.writeYourOwnAnswer')}
          </RestyleText>
          <ProfileAnswersRowButtonRound
            valid={!!answer.prompt && answer.prompt.text !== ''}>
            {answer && answer.prompt && answer.prompt.text !== '' ? (
              <View style={profileAnswerStyle.crossIconContainer}>
                <Pressable onPress={showActionSheet}>
                  <Entypo name="cross" size={18} />
                </Pressable>
              </View>
            ) : (
              <Box>
                <ProfileAnswersButton
                  icon="plus"
                  color={theme.colors.white}
                  size={17}
                  onPress={showActionSheet}
                />
              </Box>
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
        answers={answers}
      />
    </>
  )
}

export default ProfileAnswer
