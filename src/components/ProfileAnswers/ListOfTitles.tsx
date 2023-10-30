import React, { useEffect, useState } from 'react'
import {
  FlatList,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { IconButton } from 'react-native-paper'
import { useQuery } from 'react-query'

import { getPrompts } from '../../fetchers/prompts'
import { TPrompt } from '../../fetchers/prompts.types'
import Divider from '../Divider'
import { ProfileAnswersModalHeaderRow } from './ProfileAnswers.styled'
import { translate } from '../../i18n'
import { palette, typography } from '../../theme'
import { testAutomationIds } from '../../constants/testConfig'
import { Box } from '../Box'
import { dynamicCSS } from '../../utils/styleUtils'
import { RestyleText } from '../ReStyleText'
import { SCREEN_WIDTH } from '../../constants'
import Animated, {
  interpolate,
  interpolateColor,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated'
import { TUserQuote } from '../../fetchers/user_quotes.types'
import { IS_BIG_SCREEN } from '../../constants/breakpoint'

type Props = {
  onClose: () => void
  onSuccess: (prompt: TPrompt) => void
  answers: TUserQuote[]
}

export const ListOfTitle: React.FC<Props> = ({
  onClose,
  onSuccess,
  answers,
}) => {
  const { data: promptsData, isLoading } = useQuery<TPrompt[], Error>({
    queryKey: ['Prompts'],
    queryFn: () => getPrompts(),
  })

  const [categories, setCategories] = useState([])
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [prompts, setPrompts] = useState([])
  const [isViewAll, setViewAll] = useState<boolean>(false)

  const handleCategoryPress = (category: string) => {
    setSelectedCategory(category)
  }
  const handleViewAllOrBrowse = (isViewAllTrue: boolean) => {
    if (isViewAllTrue) {
      const sortedValue = promptsData?.sort((a, b) => {
        const textA = a.text.toLowerCase()
        const textB = b.text.toLowerCase()

        if (textA < textB) {
          return -1 // a should come before b
        }
        if (textA > textB) {
          return 1 // a should come after b
        }
        return 0
      })
      setPrompts(sortedValue)
      categoryViewOpacity.value = withTiming(0, { duration: 500 }, () => {
        runOnJS(setViewAll)(true)
      })
    } else {
      setViewAll(false)
      setPrompts(
        promptsData?.filter((item) => item.category == selectedCategory)
      )
      categoryViewOpacity.value = withTiming(1, { duration: 500 })
    }
  }
  useEffect(() => {
    if (promptsData && promptsData?.length) {
      const items = []
      promptsData.forEach((item) => {
        if (items?.indexOf(item.category) == -1) {
          items.push(item.category)
        }
      })
      setCategories(items)
      if (!selectedCategory && items?.length) {
        setSelectedCategory(items[0])
      }
    }
  }, [promptsData])
  useEffect(() => {
    if (selectedCategory) {
      const items = promptsData?.filter(
        (item) => item.category == selectedCategory
      )
      setPrompts(items)
    }
  }, [selectedCategory])
  const categoryViewOpacity = useSharedValue(1)
  const categoryViewStyle = useAnimatedStyle(() => ({
    marginTop: 10,
    marginHorizontal: 10,
    opacity: categoryViewOpacity.value,
    height: interpolate(categoryViewOpacity.value, [1, 0], [50, 0]),
  }))
  const alertMessageStyle = useAnimatedStyle(() => ({
    marginHorizontal: 40,
    marginTop: interpolate(categoryViewOpacity.value, [1, 0], [17, 0]),
    paddingVertical: interpolate(categoryViewOpacity.value, [1, 0], [15, 0]),
    paddingHorizontal: 20,
    borderRadius: 10,
    marginBottom: interpolate(categoryViewOpacity.value, [1, 0], [30, 0]),
    height: interpolate(categoryViewOpacity.value, [1, 0], [75, 0]),
    backgroundColor: interpolateColor(
      categoryViewOpacity.value,
      [1, 0],
      [palette.lightPurple, palette.white]
    ),
  }))
  const AnimatedScrollView = Animated.createAnimatedComponent(ScrollView)
  if (isLoading) {
    return (
      <Box>
        <ActivityIndicator
          color={palette.grey6}
          size={'small'}></ActivityIndicator>
      </Box>
    )
  }
  return (
    <SafeAreaView>
      <FlatList
        testID={testAutomationIds.testProfilePromtModalFlatList}
        style={styles.container}
        stickyHeaderIndices={[0]}
        ListHeaderComponent={
          <Box bg="white">
            <Box
              style={styles.categoryGroup}
              flexDirection="row"
              alignItems="center"
              justifyContent="space-between">
              <TouchableOpacity
                style={dynamicCSS('width', '33%')}
                onPress={() => handleViewAllOrBrowse(!isViewAll)}>
                <RestyleText
                  fontSize={14}
                  color={'primary'}
                  fontFamily={typography['poppins-semibold']}>
                  {isViewAll
                    ? translate('profileAnswers.browse')
                    : translate('common.viewAll')}
                </RestyleText>
              </TouchableOpacity>
              <Box
                justifyContent="center"
                alignItems="center"
                style={dynamicCSS('width', '33%')}>
                <RestyleText
                  fontSize={16}
                  fontFamily="poppins-medium"
                  fontWeight="600">
                  {translate('profileAnswers.prompts')}
                </RestyleText>
              </Box>

              <Box
                style={dynamicCSS('width', '33%')}
                alignItems="flex-end"
                justifyContent="flex-end">
                <IconButton
                  icon="close-thick"
                  size={18}
                  onPress={onClose}
                  style={styles.closeIconStyle}
                />
              </Box>
            </Box>

            <AnimatedScrollView
              showsHorizontalScrollIndicator={false}
              horizontal={true}
              style={categoryViewStyle}>
              {categories.map((category, index) => (
                <TouchableOpacity
                  onPress={() => handleCategoryPress(category)}
                  disabled={isViewAll}
                  key={index}
                  style={dynamicCSS('marginHorizontal', 5)}>
                  <Box
                    style={styles.markedQuestionStyle}
                    backgroundColor={
                      selectedCategory === category ? 'primary' : 'white'
                    }>
                    {answers
                      ?.map((item) => item.prompt.category)
                      .indexOf(category) > -1 ? (
                      <IconButton
                        icon={require('../../assets/icons/Tick.png')}
                        size={18}
                        centered={true}
                        color={
                          selectedCategory === category
                            ? palette.white
                            : palette.primary
                        }
                        style={styles.tickIcon}
                      />
                    ) : null}
                    <RestyleText
                      color={
                        selectedCategory === category ? 'white' : 'primary'
                      }
                      fontSize={15}
                      fontFamily="poppins-medium">
                      {category}
                    </RestyleText>
                  </Box>
                </TouchableOpacity>
              ))}
            </AnimatedScrollView>

            <Divider size={0.6} mt={16} />
            {selectedCategory &&
            answers?.length &&
            answers.filter((item) => item.prompt.category == selectedCategory)
              .length ? (
              <Animated.View style={alertMessageStyle}>
                <RestyleText fontSize={IS_BIG_SCREEN ? 16 : 13}>
                  {translate('profileAnswers.youHaveGotCovered', {
                    category: selectedCategory,
                  })}
                </RestyleText>
              </Animated.View>
            ) : null}
          </Box>
        }
        data={prompts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => {
          const hasAlreadyAnswered = answers?.filter(
            (answerItem) => answerItem.prompt.id == item.id
          )
          return (
            <ProfileAnswersModalHeaderRow
              style={styles.questionGroup}
              onPress={() => {
                if (
                  answers?.filter(
                    (answerItem) => answerItem.prompt.id == item.id
                  ).length
                ) {
                  return
                }
                onSuccess(item)
              }}>
              <RestyleText color="font">{item?.text}</RestyleText>
              {hasAlreadyAnswered?.length ? (
                <IconButton
                  icon={require('../../assets/icons/Tick.png')}
                  size={18}
                  centered={true}
                  color={palette.primary}
                  style={styles.tickIcon}
                />
              ) : null}
            </ProfileAnswersModalHeaderRow>
          )
        }}
      />
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  closeIconStyle: { marginRight: -5 },
  container: { marginTop: 60 },
  categoryGroup: { width: SCREEN_WIDTH, paddingHorizontal: 20 },
  markedQuestionStyle: {
    flexDirection: 'row',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderColor: palette.grey6,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 26,
  },
  tickIcon: {
    margin: 0,
    left: -5,
    marginRight: -5,
    marginTop: -5,
    marginBottom: -5,
  },
  questionGroup: { flexDirection: 'row', justifyContent: 'space-between' },
})
