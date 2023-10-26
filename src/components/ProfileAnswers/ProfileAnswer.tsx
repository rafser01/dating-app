import React, { useState } from 'react'
import { Pressable, View } from 'react-native'
import Entypo from 'react-native-vector-icons/Entypo'
import {
  ProfileAnswersRow,
  ProfileAnswersRowButtonRound,
  ProfileAnswersButton,
} from './ProfileAnswers.styled'
import { TProfileAnswersQuote } from '../../fetchers/user_quotes.types'
import { theme } from '../../theme'

import ProfileAnswersModal from './ProfileAnswersModal'
import { translate } from '../../i18n'
import { testAutomationIds } from '../../constants'
import Text from '../Text/Text'
import { profileAnswerStyle } from './ProfileAnswers.style'
import { dynamicCSS } from '../../utils/styleUtils'
import { Box } from '../Box'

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
          <Text
            font="poppins-semibold"
            size={13}
            style={
              (!!answer.prompt && answer.prompt.text !== '')
                ? profileAnswerStyle.validPromptTitle
                : profileAnswerStyle.defaultPromptTitle
            }>
            {(answer && answer.prompt && answer.prompt.text !== '')
              ? (answer.prompt && answer.prompt.text)
              : translate('profileAnswers.selectAPrompt')}
          </Text>
          <Text
            style={[
              profileAnswerStyle.promptAnswer,
              answer && answer.quote === '' && dynamicCSS('fontStyle', 'italic'),
            ]}
            font="poppins-medium">
            {(answer && answer.quote !== '')
              ? answer.quote
              : translate('profileAnswers.writeYourOwnAnswer')}
          </Text>
          <ProfileAnswersRowButtonRound
            valid={(!!answer.prompt && answer.prompt.text !== '')}>
            {(answer && answer.prompt && answer.prompt.text !== '') ? (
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
                  size={16}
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
      />
    </>
  )
}

export default ProfileAnswer
