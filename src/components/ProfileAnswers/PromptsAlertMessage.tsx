import React, { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { RootState } from '../../store'
import { TUserQuote } from '../../fetchers/user_quotes.types'
import Animated, {
  interpolate,
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated'
import { IS_BIG_SCREEN } from '../../constants/breakpoint'
import { translate } from '../../i18n'
import { RestyleText } from '../ReStyleText'
import { palette } from '../../theme'

type Props = {
  answers: TUserQuote[]
}

export const PromptsAlertMessage: React.FC<Props> = ({ answers }) => {
  const { selectedCategoryButton, isViewAllEnabled } = useSelector(
    (state: RootState) => state.commonStore
  )

  const categoryViewOpacity = useSharedValue(1)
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
  useEffect(() => {
    categoryViewOpacity.value = withTiming(isViewAllEnabled ? 0 : 1, {
      duration: 500,
    })
  }, [isViewAllEnabled])
  return (
    <>
      {selectedCategoryButton &&
      answers?.length &&
      answers.filter((item) => item.prompt.category == selectedCategoryButton)
        .length ? (
        <Animated.View style={alertMessageStyle}>
          <RestyleText numberOfLines={2} fontSize={IS_BIG_SCREEN ? 16 : 13}>
            {translate('profileAnswers.youHaveGotCovered', {
              category: selectedCategoryButton,
            })}
          </RestyleText>
        </Animated.View>
      ) : null}
    </>
  )
}
