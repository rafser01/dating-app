import React, {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react'
import { SafeAreaView, ScrollView } from 'react-native'

import { TUserQuote } from '../../fetchers/user_quotes.types'

import { AppDispatch } from '../../store'
import { useDispatch } from 'react-redux'

import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated'
import Divider from '../Divider'

import { CategoryButton } from './CategoryButton'
import { useQuery } from 'react-query'
import { TPrompt } from '../../fetchers/prompts.types'
import { getPrompts } from '../../fetchers/prompts'
import { PromptsAlertMessage } from './PromptsAlertMessage'
import { updatePromptCategories } from '../../store/signup/Signup.slice'
type Props = {
  isViewAll: boolean

  answers?: TUserQuote[]
}
export const CategoryButtonGroup: React.FC<Props> = forwardRef(
  ({ answers }, ref) => {
    const [categories, setCategories] = useState<string[]>([])
    const dispatch = useDispatch<AppDispatch>()

    const { data: promptsData } = useQuery<TPrompt[], Error>({
      queryKey: ['Prompts'],
      queryFn: () => getPrompts(),
    })
    useEffect(() => {
      if (promptsData && promptsData?.length) {
        const items = [] as string[]
        promptsData.forEach((item) => {
          if (items?.indexOf(item.category) == -1) {
            items.push(item.category)
          }
        })
        setCategories(items)
        dispatch(updatePromptCategories(items))
      }
    }, [promptsData])
    useImperativeHandle(ref, () => ({
      show: () => {
        categoryViewOpacity.value = withTiming(1, { duration: 500 })
      },
      hide: () => {
        categoryViewOpacity.value = withTiming(0, { duration: 500 })
      },
    }))
    const AnimatedScrollView = Animated.createAnimatedComponent(ScrollView)

    const categoryViewOpacity = useSharedValue(1)

    const categoryViewStyle = useAnimatedStyle(() => ({
      marginHorizontal: 10,
      opacity: categoryViewOpacity.value,
      height: interpolate(categoryViewOpacity.value, [1, 0], [50, 0]),
    }))
    const scrollViewRef = useRef()
    const currentScrollPositionX = useRef(0)
    const getCurrentScrollPositionX = () => currentScrollPositionX?.current

    return (
      <SafeAreaView>
        <AnimatedScrollView
          showsHorizontalScrollIndicator={false}
          horizontal={true}
          scrollEventThrottle={16}
          style={categoryViewStyle}
          ref={scrollViewRef}
          onMomentumScrollEnd={(e) =>
            (currentScrollPositionX.current = e?.nativeEvent?.contentOffset.x)
          }>
          {categories?.map((category, index) => (
            <CategoryButton
              answers={answers}
              getCurrentScrollPositionX={getCurrentScrollPositionX}
              scrollViewRef={scrollViewRef}
              key={index}
              category={category}
            />
          ))}
        </AnimatedScrollView>

        <Divider size={0.6} mt={16} />
        <PromptsAlertMessage answers={answers} />
      </SafeAreaView>
    )
  }
)
