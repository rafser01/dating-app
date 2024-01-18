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
  import {
    TouchableOpacity,
    Text,
    Keyboard,
    Platform,
    StyleSheet,
  } from 'react-native'
  import KeyboardManager from 'react-native-keyboard-manager'
  
  import { ReStyleTextInput, RestyleText } from '../ReStyleText'
  import { translate } from '../../i18n'
  import { RecommendedUser } from '../../fetchers/users.types'
  import { useQuery, useQueryClient } from 'react-query'
  import { TUserQuote } from '../../fetchers/user_quotes.types'
  import { getUserQuotes } from '../../fetchers/user_quotes'
  import { useSelector } from 'react-redux'
  import { RootState } from '../../store'
  import { ELEMENT_INITIAL_HEIGHT, SCREEN_WIDTH, WIDTH_HEIGHT_ELEMENT } from '../../constants'
  import { palette, typography } from '../../theme'
  import { spacing } from '../../theme/spacing'
  import { TitleBar } from '../../screens/LikesDecision/component/TitleBar'
  import { Action } from '../../screens/LikesDecision/component/Action'
  import { getImageUrl } from '../../utils/media'
  import FastImage from 'react-native-fast-image'
  import { TUpsertGradeRequest } from '../../fetchers/grades.types'
  import { ampli } from '../../ampli'
  import { dynamicCSS } from '../../utils/styleUtils'
  import { Box } from '../Box'
  import { IS_IOS } from '../../constants/breakpoint'
  
  type Props = {
    comment: string | null
    recommend_user: RecommendedUser
    onExtend: (callback: () => void) => void
    setLoading: (v: boolean) => void
    // onMinimize: () => void
    // mutateUpsertGrade: (v: TUpsertGradeRequest) => void
    // onMatch: () => void
    // onKeyboardOpen: () => void
    // onKeyboardClose: () => void
  }
  let inputValue = ''
  export const CommentedElement: React.FC<Props> = forwardRef(
    (
      {
        comment,
        recommend_user,
        onExtend,
        setLoading
        // onKeyboardOpen,
        // onKeyboardClose,
      },
      ref
    ) => {


      const isExpanding = useSharedValue(0)
      const type = recommend_user?.liked_image_id ? 'image' : 'quote'
      const isExpandedRef = useRef(0)
      
      const { user } = useSelector((state: RootState) => state.auth)
      const queryClient = useQueryClient()
      const prompts: TUserQuote = queryClient
        .getQueryData([`UserQuotes${user?.id}`])
        ?.find((prompt: TUserQuote) => prompt.id == recommend_user.liked_quote_id)
      const { data: userQuotesData, isLoading } = useQuery<TUserQuote[], Error>({
        queryKey: [`UserQuotes${user?.id}`],
        queryFn: () => getUserQuotes(user?.id),
        enabled: !prompts,
      })
      const temp_data_of_loading = useRef(false)

      useEffect(() => {
        if(isLoading){
          temp_data_of_loading.current = true
          setLoading(true)
        } else if(temp_data_of_loading.current && isLoading==false){
          temp_data_of_loading.current = false
          setLoading(false)
        }
      }, [isLoading])
      const containerShortViewOpacity = useSharedValue(1)
      const commentShortViewOpacity = useSharedValue(1)
      const commentShortViewStyle = useAnimatedStyle(() => ({
        paddingTop: 10,
        borderRadius: 10,
        backgroundColor: palette.yellow1,
        paddingLeft: 10,
        paddingRight: 15,
        maxWidth: SCREEN_WIDTH * 0.83,
        opacity: interpolate(commentShortViewOpacity.value, [0,1], [0,1]),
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
        opacity: 1
      }
  
      const containerHeight = useSharedValue(ELEMENT_INITIAL_HEIGHT)
      const containerStyle = useAnimatedStyle(() => ({
        maxWidth: SCREEN_WIDTH * 0.9,
        // marginTop: containerHeight.value + 40,
        // height: containerHeight.value,
        opacity: containerShortViewOpacity.value,
        marginBottom: 15,
        alignItems: 'flex-start'
      }))
  
      const prompt =
        prompts ||
        userQuotesData?.find(
          (prompt: TUserQuote) => prompt.id == recommend_user.liked_quote_id
        )

      useEffect(() => {
        // setTimeout(() => {
        //   commentShortViewOpacity.value = withTiming(1, {duration: 500})
        // }, 1500);
      }, [])
      
      useEffect(() => {
        // setTimeout(() => {
        //   containerHeight.value = withTiming(150, { duration: 500 }, () => {
        //     commentShortViewOpacity.value = withTiming(1, { duration: 800 })
        //   })
        //   containerShortViewOpacity.value = withTiming(1, { duration: 500 })
        // }, 1000)
      }, [prompt])
    //   useEffect(() => {
    //     Keyboard.addListener('keyboardDidShow', () => {
    //       onKeyboardOpen && onKeyboardOpen()
    //     })
  
    //     Keyboard.addListener('keyboardDidHide', () => {
    //       onKeyboardClose && onKeyboardClose()
    //     })
    //   }, [])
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
        fontSize: interpolate(isExpanding.value, [0, 1], [0, 24]),
        fontFamily: typography.nats,
        fontWeight: '700',
        // maxHeight: interpolate(isExpanding.value, [0, 1], [0, 50]),
        paddingTop: interpolate(isExpanding.value,[0,1],[0,5])
      }))
      const questionAnswer = useAnimatedStyle(() => ({
        fontSize: 21,
        lineHeight: 35,
        fontFamily: typography['TiemposHeadline-Medium'],
        // numberOfLines: interpolate(isExpanding.value, [0, 1], [2, 4]),
        marginTop: interpolate(isExpanding.value, [0, 1], [0, 20]),
        numberOfLines: isExpanding.value === 0 ? 1 : 4,
      }),[isExpanding.value])
  
      // const titleStyle = useAnimatedStyle(() => ({
      //   opacity: interpolate(isExpanding.value, [0, 1], [0, 1]),
      //   height: interpolate(isExpanding.value, [0, 1], [0, 40]),
      //   transform: [
      //     {
      //       translateY: interpolate(isExpanding.value, [0, 1], [0, -10]),
      //     },
      //   ],
      // }))
  
    
      useAnimatedStyle(() => {
        console.log('----- ', isExpanding.value)
        return {}
      })
      const imageCardStyle = useAnimatedStyle(() => {
        return({
          height: interpolate(
            isExpanding.value,
            [0, 1],
            [ELEMENT_INITIAL_HEIGHT, WIDTH_HEIGHT_ELEMENT]
          ),
          borderRadius: interpolate(isExpanding.value, [0, 1], [10, 20]),
        })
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
      const isKeyboardOpen = useSharedValue(0)
     
  
      if (type == 'quote' && (!prompts || !userQuotesData)) {
        return null
      }
  
      const TouchableAnimatedView = Animated.createAnimatedComponent(TouchableOpacity)
      const AnimatedText = Animated.createAnimatedComponent(Text)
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
                {prompt.prompt.text}
              </Animated.Text>
              <AnimatedText
                ellipsizeMode={'tail'}
                // numberOfLines={IS_IOS ? (isExpanding.value == 1 ? 4 : 1) : undefined}
                style={[questionAnswer, styles.questionAnswareTextStyle]}>
                {prompt.quote}
              </AnimatedText>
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
              // onLayout={(event) => {
              //   if (event?.nativeEvent?.layout?.height) {
              //     commentMarginTopForShortView.value =
              //       event?.nativeEvent?.layout?.height * 0.625
              //   }
              // }}
              style={[commentShortViewStyle, styles.shortViewStyle]}>
              <RestyleText
                numberOfLines={2}
                ellipsizeMode="tail"
                style={
                  comment ? styles.commentedStyle : styles.unCommentedStyle
                }>
                {comment
                  ? comment
                  : recommend_user?.liked_quote_id
                  ? translate('likesDecision.liked_your_prompt', {
                      name: recommend_user.first_name,
                    })
                  : translate('likesDecision.liked_your_photo', {
                      name: recommend_user.first_name,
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
    shortViewStyle: {
      marginTop: -20,
      borderRadius: 10,
      backgroundColor: palette.yellow1,
      alignItems: 'center',
      justifyContent: 'center',
    },
    commentedStyle: {
      paddingBottom:10,
      paddingLeft: 5,
      fontSize: 20,
      fontFamily: typography.Goulong,
      fontStyle: 'normal'
    },
    unCommentedStyle: {
      paddingBottom:10,
      paddingLeft: 5,
      fontSize: 19,
      fontFamily: typography.poppins,
      fontStyle:'italic'
    },
    questionAnswareTextStyle: {
      fontSize: 21,
      lineHeight: 35,
      fontFamily: typography['TiemposHeadline-Medium'],
      marginTop: 0,
      numberOfLines: 1,
      height: "60%"
    },
    questionTextStyleRN: {
      fontSize: 27,
      fontFamily: typography.nats,
      lineHeight: 28,
      height: Platform.OS=='android' ? '30%' : undefined,
    }
  })
  