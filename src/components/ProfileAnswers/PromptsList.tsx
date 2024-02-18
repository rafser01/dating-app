import React from 'react'
import { FlatList } from 'react-native'
import { testAutomationIds } from '../../constants'
import { profileAnswerStyle } from './ProfileAnswers.style'
import { TUserQuote } from '../../fetchers/user_quotes.types'
import { useQuery } from 'react-query'
import { getUserQuotes } from '../../fetchers/user_quotes'
import { useSelector } from 'react-redux'
import { RootState } from '../../store'
import { TPrompt } from '../../fetchers/prompts.types'
import { getPrompts } from '../../fetchers/prompts'
import { ProfileAnswersModalHeaderRow } from './ProfileAnswers.styled'
import { RestyleText } from '../ReStyleText'
import { IconButton } from 'react-native-paper'
import { palette, typography } from '../../theme'
import { dynamicCSS } from '../../utils/styleUtils'

type Props = {
  onSuccess: (v: TPrompt) => void
}

export const PromptsList: React.FC<Props> = ({ onSuccess }) => {
  const { user } = useSelector((state: RootState) => state.auth)
  const { selectedCategoryButton, isViewAllEnabled } = useSelector(
    (state: RootState) => state.signupStore
  )
  const { data: userQuotesData } = useQuery<TUserQuote[], Error>(
    [`UserQuotes${user?.id}`],
    () => getUserQuotes(user?.id),
    { initialData: [] }
  )
  const { data: promptsData } = useQuery<TPrompt[], Error>({
    queryKey: ['Prompts'],
    queryFn: () => getPrompts(),
  })
  const getPromptsData = () => {
    if (isViewAllEnabled) {
      const sortedData = promptsData?.sort((a, b) => {
        const textA = a?.text?.toLowerCase()
        const textB = b?.text?.toLowerCase()

        if (textA < textB) {
          return -1 // a should come before b
        }
        if (textA > textB) {
          return 1 // a should come after b
        }
        return 0
      })
      return sortedData
    } else {
      const selectedCategoryPrompts = promptsData?.filter(
        (item) => item.category == selectedCategoryButton
      )
      return selectedCategoryPrompts
    }
    return []
  }

  return (
    <FlatList
      testID={testAutomationIds.testProfilePromtModalFlatList}
      style={profileAnswerStyle.container}
      // stickyHeaderIndices={[0]}
      data={getPromptsData() || []}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => {
        const hasAlreadyAnswered = userQuotesData?.filter(
          (answerItem: TUserQuote) => answerItem.prompt.id == item.id
        )
        return (
          <ProfileAnswersModalHeaderRow
            style={profileAnswerStyle.questionGroup}
            onPress={() => {
              if (
                userQuotesData?.filter(
                  (answerItem) => answerItem.prompt.id == item.id
                ).length
              ) {
                return
              }
              onSuccess(item)
            }}>
            <RestyleText
              style={dynamicCSS('fontFamily', typography['poppins-medium'])}
              color="font">
              {item?.text || ''}
            </RestyleText>
            {hasAlreadyAnswered?.length ? (
              <IconButton
                icon={require('../../assets/icons/Tick.png')}
                size={18}
                centered={true}
                color={palette.primary}
                style={profileAnswerStyle.tickIcon}
              />
            ) : null}
          </ProfileAnswersModalHeaderRow>
        )
      }}
    />
  )
}
