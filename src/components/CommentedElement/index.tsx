import React, {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
} from 'react'

import Animated, {
  interpolate,
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated'
import { TouchableOpacity, StyleSheet } from 'react-native'
import KeyboardManager from 'react-native-keyboard-manager'

import { RestyleText } from '../ReStyleText'
import { translate } from '../../i18n'
import { RecommendedUser } from '../../fetchers/users.types'

import { TUserQuote } from '../../fetchers/user_quotes.types'

import { useSelector } from 'react-redux'
import { RootState } from '../../store'
import {
  ELEMENT_INITIAL_HEIGHT,
  SCREEN_WIDTH,
  WIDTH_HEIGHT_ELEMENT,
} from '../../constants'
import { palette, typography } from '../../theme'
import { spacing } from '../../theme/spacing'

import { getImageUrl } from '../../utils/media'
import FastImage from 'react-native-fast-image'

import { Box } from '../Box'

type Props = {
  comment: string | null
  recommend_user: RecommendedUser
  onExtend: (callback: () => void) => void
  // setLoading: (v: boolean) => void
}

export const CommentedElement: React.FC<Props> = forwardRef(
  (
    {
      comment,
      recommend_user: recommendedUser,
      onExtend,
      // setLoading,
      // onKeyboardOpen,
      // onKeyboardClose,
    },
    ref
  ) => {
    const { user, userQuotes: userQuotesData } = useSelector(
      (state: RootState) => state.auth
    )

    const recommend_user =
      !recommendedUser?.liked_image_id && !recommendedUser?.liked_quote_id
        ? { ...recommendedUser, liked_image_id: user?.images[0]?.id || '' }
        : recommendedUser
    const isExpanding = useSharedValue(0)
    // If liked image id is wrong
    if (
      recommend_user?.liked_image_id &&
      user?.images?.filter((item) => item.id == recommend_user.liked_image_id)
        .length == 0
    ) {
      recommend_user.liked_image_id = user.images[0].id
    }
    const type =
      !recommend_user?.liked_image_id && !recommend_user?.liked_quote_id
        ? 'image'
        : recommend_user?.liked_image_id
        ? 'image'
        : 'quote'
    const isExpandedRef = useRef(0)
    // const queryClient = useQueryClient()
    // const prompts: TUserQuote = queryClient
    //   .getQueryData([`UserQuotes${user?.id}`])
    //   ?.find((prompt: TUserQuote) => prompt.id == recommend_user.liked_quote_id)
    // const { data: userQuotesData, isLoading } = useQuery<TUserQuote[], Error>({
    //   queryKey: [`UserQuotes${user?.id}`],
    //   queryFn: () => getUserQuotes(user?.id),
    //   enabled: !prompts,
    // })

    // useEffect(() => {
    //   if (isLoading) {
    //     setLoading(true)
    //   } else {
    //     setLoading(false)
    //   }
    // }, [isLoading])
    const containerShortViewOpacity = useSharedValue(1)
    const commentShortViewOpacity = useSharedValue(1)
    const commentShortViewStyle = useAnimatedStyle(() => ({
      paddingTop: 10,
      borderRadius: 10,
      backgroundColor: palette.yellow1,
      paddingLeft: 10,
      paddingRight: 15,
      maxWidth: SCREEN_WIDTH * 0.83,
      opacity: interpolate(commentShortViewOpacity.value, [0, 1], [0, 1]),
    }))
    const commentViewTriAngle = {
      width: 0,
      marginTop: -10,
      marginLeft: -5,
      height: 0,
      backgroundColor: 'transparent',
      borderStyle: 'solid',
      borderLeftWidth: 5,
      borderRightWidth: 10,
      borderBottomWidth: 15,
      borderLeftColor: 'transparent',
      borderRightColor: 'transparent',
      borderBottomColor: palette.yellow1,
      transform: [
        {
          rotate: '213deg',
        },
      ],
      opacity: 1,
    }
    const containerStyle = useAnimatedStyle(() => ({
      maxWidth: SCREEN_WIDTH * 0.9,
      // marginTop: containerHeight.value + 40,
      // height: containerHeight.value,
      opacity: containerShortViewOpacity.value,
      marginBottom: 15,
      alignItems: 'flex-start',
    }))

    const prompt =
      userQuotesData?.find(
        (prompt: TUserQuote) => prompt.id == recommend_user.liked_quote_id
      ) || userQuotesData?.length
        ? userQuotesData[0]
        : null

    useEffect(() => {
      KeyboardManager && KeyboardManager.setEnableAutoToolbar(false)
      return () => {
        KeyboardManager && KeyboardManager.setEnableAutoToolbar(true)
      }
    }, [])
    useImperativeHandle(ref, () => ({
      onClose: () => {
        isExpanding.value = withTiming(0, { duration: 500 })
        isExpandedRef.current = 1
      },
    }))
    const promptContainerStyle = useAnimatedStyle(() => ({
      borderRadius: interpolate(isExpanding.value, [0, 1], [10, 20]),
      backgroundColor: interpolateColor(
        isExpanding.value,
        [0, 1],
        ['#eeeeee', palette.white]
      ),
      paddingLeft: spacing.twenty,
      paddingRight: spacing.thirty,
      paddingTop: spacing.small,
      paddingBottom: spacing.xxl,
      // marginBottom: spacing.xl,
      height: interpolate(
        isExpanding.value,
        [0, 1],
        [ELEMENT_INITIAL_HEIGHT, WIDTH_HEIGHT_ELEMENT]
      ),
      alignSelf: 'center',
      justifyContent: 'center',
      width: SCREEN_WIDTH * 0.9,
      borderWidth: interpolate(isExpanding.value, [0, 1], [0, 1]),
      borderColor: palette.paragraph,
      // position: 'absolute'
    }))
    const questionTextStyle = useAnimatedStyle(() => ({
      // position: 'absolute',
      opacity: interpolate(isExpanding.value, [0, 1], [0, 1]),
      // paddingLeft: spacing.large,
      fontSize: interpolate(isExpanding.value, [0, 1], [0, 18]),
      fontFamily: typography['TiemposHeadline-Regular'],
      // maxHeight: interpolate(isExpanding.value, [0, 1], [0, 50]),
      paddingTop: interpolate(isExpanding.value, [0, 1], [0, 5]),
    }))
    const questionAnswer = useAnimatedStyle(() => {
      return {
        fontSize: 20,
        lineHeight: 35,
        fontFamily: typography['TiemposHeadline-Medium'],
        marginTop: interpolate(isExpanding.value, [0, 1], [0, 10]),
      }
    }, [isExpanding.value])

    const imageCardStyle = useAnimatedStyle(() => {
      return {
        height: interpolate(
          isExpanding.value,
          [0, 1],
          [ELEMENT_INITIAL_HEIGHT, WIDTH_HEIGHT_ELEMENT]
        ),
        borderRadius: interpolate(isExpanding.value, [0, 1], [10, 20]),
      }
    })
    const imageStyle = useAnimatedStyle(() => ({
      width: SCREEN_WIDTH * 0.9,
      height: interpolate(
        isExpanding.value,
        [0, 1],
        [ELEMENT_INITIAL_HEIGHT, WIDTH_HEIGHT_ELEMENT]
      ),
      borderRadius: interpolate(isExpanding.value, [0, 1], [10, 20]),
    }))
    if (type == 'quote' && !userQuotesData) {
      return null
    }

    const TouchableAnimatedView =
      Animated.createAnimatedComponent(TouchableOpacity)

    const AnimatedImage = Animated.createAnimatedComponent(FastImage)
    return (
      <TouchableAnimatedView
        activeOpacity={1}
        onPress={() => {
          onExtend(() => {
            isExpanding.value = withTiming(1, { duration: 300 })
            isExpandedRef.current = 1
          })
        }}
        style={containerStyle}>
        {type == 'quote' ? (
          <Animated.View style={promptContainerStyle}>
            <Animated.Text
              style={[questionTextStyle, styles.questionTextStyleRN]}>
              {prompt?.prompt?.text || ''}
            </Animated.Text>
            <Animated.Text
              ellipsizeMode={'tail'}
              style={[questionAnswer, styles.questionAnswareTextStyle]}>
              {prompt?.quote || ''}
            </Animated.Text>
          </Animated.View>
        ) : (
          <Animated.View style={imageCardStyle}>
            <AnimatedImage
              style={imageStyle}
              source={{
                uri:
                  getImageUrl(
                    user?.images?.filter(
                      (image) => image.id == recommend_user?.liked_image_id
                    )[0]
                  ) || null,
              }}
            />
          </Animated.View>
        )}

        <>
          {/** Comment */}
          <Animated.View
            style={[
              commentShortViewStyle,
              styles.shortViewStyle(
                comment
                  ? comment?.trim()
                  : recommend_user?.liked_quote_id
                  ? translate('likesDecision.liked_your_prompt', {
                      name: recommend_user.first_name,
                    })
                  : translate('likesDecision.liked_your_photo', {
                      name: recommend_user.first_name,
                    })
              ),
            ]}>
            <RestyleText
              numberOfLines={2}
              ellipsizeMode="tail"
              style={comment ? styles.commentedStyle : styles.unCommentedStyle}>
              {comment
                ? comment?.trim()
                : recommend_user?.liked_quote_id
                ? translate('likesDecision.liked_your_prompt', {
                    name: recommend_user?.first_name,
                  })
                : translate('likesDecision.liked_your_photo', {
                    name: recommend_user?.first_name,
                  })}
            </RestyleText>
          </Animated.View>
          <Box style={commentViewTriAngle}></Box>
        </>
      </TouchableAnimatedView>
    )
  }
)

const styles = StyleSheet.create({
  shortViewStyle: (comment: string) => {
    return {
      marginTop: comment?.length > 30 ? -40 : -22,
      borderRadius: 10,
      backgroundColor: palette.yellow1,
      alignItems: 'center',
      justifyContent: 'center',
    }
  },
  commentedStyle: {
    paddingBottom: 10,
    paddingLeft: 5,
    fontSize: 20,
    fontFamily: typography.Goulong,
    fontStyle: 'normal',
  },
  unCommentedStyle: {
    paddingBottom: 10,
    paddingLeft: 5,
    fontSize: 19,
    fontFamily: typography.poppins,
    fontStyle: 'italic',
  },
  questionAnswareTextStyle: {
    fontSize: 20,
    fontFamily: typography['TiemposHeadline-Medium'],
    marginTop: 0,
    height: '60%',
  },
  questionTextStyleRN: {
    fontSize: 18,
    fontFamily: typography['TiemposHeadline-Regular'],
    height: '30%',
  },
})
