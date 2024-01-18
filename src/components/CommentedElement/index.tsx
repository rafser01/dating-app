// import React, {
//   forwardRef,
//   useEffect,
//   useImperativeHandle,
//   useRef,
// } from 'react'

// import Animated, {
//   interpolate,
//   interpolateColor,
//   useAnimatedStyle,
//   useSharedValue,
//   withTiming,
// } from 'react-native-reanimated'
// import {
//   TouchableOpacity,
//   Text,
//   Keyboard,
//   Platform,
//   StyleSheet,
// } from 'react-native'
// import KeyboardManager from 'react-native-keyboard-manager'

// import { ReStyleTextInput, RestyleText } from '../ReStyleText'
// import { translate } from '../../i18n'
// import { RecommendedUser } from '../../fetchers/users.types'
// import { useQuery, useQueryClient } from 'react-query'
// import { TUserQuote } from '../../fetchers/user_quotes.types'
// import { getUserQuotes } from '../../fetchers/user_quotes'
// import { useSelector } from 'react-redux'
// import { RootState } from '../../store'
// import { SCREEN_WIDTH } from '../../constants'
// import { palette, typography } from '../../theme'
// import { spacing } from '../../theme/spacing'
// import { TitleBar } from '../../screens/LikesDecision/component/TitleBar'
// import { Action } from '../../screens/LikesDecision/component/Action'
// import { getImageUrl } from '../../utils/media'
// import FastImage from 'react-native-fast-image'
// import { TUpsertGradeRequest } from '../../fetchers/grades.types'
// import { ampli } from '../../ampli'
// import { dynamicCSS } from '../../utils/styleUtils'

// type Props = {
//   comment: string | null
//   recommend_user: RecommendedUser
//   onExtend: () => void
//   onMinimize: () => void
//   mutateUpsertGrade: (v: TUpsertGradeRequest) => void
//   onMatch: () => void
//   onKeyboardOpen: () => void
//   onKeyboardClose: () => void
// }
// let inputValue = ''
// export const CommentedElement: React.FC<Props> = forwardRef(
//   (
//     {
//       comment,
//       recommend_user,
//       onExtend,
//       onMinimize,
//       mutateUpsertGrade,
//       onMatch,
//       onKeyboardOpen,
//       onKeyboardClose,
//     },
//     ref
//   ) => {
//     const type = recommend_user?.liked_image_id ? 'image' : 'quote'
//     const isExpandedRef = useRef(0)
//     const actionViewRef = useRef()
//     const { user } = useSelector((state: RootState) => state.auth)
//     const width_height_of_element = Math.round(SCREEN_WIDTH * 0.8)
//     const queryClient = useQueryClient()
//     const prompts: TUserQuote = queryClient
//       .getQueryData([`UserQuotes${user?.id}`])
//       ?.find((prompt: TUserQuote) => prompt.id == recommend_user.liked_quote_id)
//     const { data: userQuotesData } = useQuery<TUserQuote[], Error>({
//       queryKey: [`UserQuotes${user?.id}`],
//       queryFn: () => getUserQuotes(user?.id),
//       enabled: !prompts,
//     })
//     const commentMarginTopForShortView = useSharedValue(0)
//     const containerShortViewOpacity = useSharedValue(0)
//     const commentShortViewOpacity = useSharedValue(0)
//     const commentShortView = useAnimatedStyle(() => ({
//       marginTop: -commentMarginTopForShortView.value,
//       paddingTop: 10,
//       borderRadius: 10,
//       backgroundColor: palette.yellow1,
//       paddingLeft: 10,
//       paddingRight: 30,
//       maxWidth: SCREEN_WIDTH * 0.83,
//       opacity: commentShortViewOpacity.value,
//     }))
//     const commentViewTriAngle = useAnimatedStyle(() => ({
//       width: 0,
//       marginTop: -10,
//       marginLeft: -5,
//       height: 0,
//       backgroundColor: 'transparent',
//       borderStyle: 'solid',
//       borderLeftWidth: 5,
//       borderRightWidth: 10,
//       borderBottomWidth: 15,
//       borderLeftColor: 'transparent',
//       borderRightColor: 'transparent',
//       borderBottomColor: palette.yellow1,
//       transform: [
//         {
//           rotate: '213deg',
//         },
//       ],
//       opacity: commentShortViewOpacity.value,
//     }))

//     const containerHeight = useSharedValue(0)
//     const containerStyle = useAnimatedStyle(() => ({
//       maxWidth: SCREEN_WIDTH * 0.9,
//       // marginTop: containerHeight.value + 40,
//       height: containerHeight.value,
//       opacity: containerShortViewOpacity.value,
//       marginBottom: 10,
//     }))

//     const prompt =
//       prompts ||
//       userQuotesData?.find(
//         (prompt: TUserQuote) => prompt.id == recommend_user.liked_quote_id
//       )
//     useEffect(() => {
//       setTimeout(() => {
//         containerHeight.value = withTiming(150, { duration: 500 }, () => {
//           commentShortViewOpacity.value = withTiming(1, { duration: 800 })
//         })
//         containerShortViewOpacity.value = withTiming(1, { duration: 500 })
//       }, 1000)
//     }, [prompt])
//     useEffect(() => {
//       Keyboard.addListener('keyboardDidShow', () => {
//         onKeyboardOpen && onKeyboardOpen()
//       })

//       Keyboard.addListener('keyboardDidHide', () => {
//         onKeyboardClose && onKeyboardClose()
//       })
//     }, [])
//     useEffect(() => {
//       KeyboardManager && KeyboardManager.setEnableAutoToolbar(false)
//       return () => {
//         KeyboardManager && KeyboardManager.setEnableAutoToolbar(true)
//       }
//     }, [])
//     useImperativeHandle(ref, () => ({
//       onExtend: () => {
//         isExpanding.value = withTiming(1, { duration: 500 })
//       },
//       onClose: () => {
//         isExpanding.value = withTiming(0, { duration: 500 })
//         isExpandedRef.current = 1
//       },
//     }))
//     const isExpanding = useSharedValue(0)
//     const promptContainerStyle = useAnimatedStyle(() => ({
//       borderRadius: interpolate(isExpanding.value, [0, 1], [10, 20]),
//       backgroundColor: interpolateColor(
//         isExpanding.value,
//         [0, 1],
//         [palette.grey6, palette.white]
//       ),
//       paddingLeft: spacing.large,
//       paddingRight: spacing.xxl,
//       paddingTop: spacing.medium,
//       paddingBottom: spacing.xxxl,
//       height: interpolate(
//         isExpanding.value,
//         [0, 1],
//         [150, width_height_of_element]
//       ),
//       alignSelf: 'center',
//       justifyContent: 'center',
//       width: SCREEN_WIDTH * 0.9,
//       borderWidth: interpolate(isExpanding.value, [0, 1], [0, 1]),
//       borderColor: palette.paragraph,
//       // position: 'absolute'
//     }))
//     const questionTextStyle = useAnimatedStyle(() => ({
//       // position: 'absolute',
//       opacity: interpolate(isExpanding.value, [0, 1], [0, 1]),
//       // paddingLeft: spacing.large,
//       fontSize: interpolate(isExpanding.value, [0, 1], [0, 24]),
//       fontFamily: typography.nats,
//       fontWeight: '700',
//       maxHeight: interpolate(isExpanding.value, [0, 1], [0, 50]),
//     }))
//     const questionAnswer = useAnimatedStyle(() => ({
//       fontSize: 22,
//       lineHeight: 35,
//       fontWeight: '700',
//       fontFamily: typography.sourceSerif4,
//       // numberOfLines: interpolate(isExpanding.value, [0, 1], [2, 4]),
//       marginTop: interpolate(isExpanding.value, [0, 1], [0, 20]),
//     }))

//     const titleStyle = useAnimatedStyle(() => ({
//       opacity: interpolate(isExpanding.value, [0, 1], [0, 1]),
//       height: interpolate(isExpanding.value, [0, 1], [0, 40]),
//       transform: [
//         {
//           translateY: interpolate(isExpanding.value, [0, 1], [0, -10]),
//         },
//       ],
//     }))

//     const actionContainerTranslateY = useSharedValue(0)
//     const actionStyle = useAnimatedStyle(() => ({
//       opacity: interpolate(isExpanding.value, [0, 1], [0, 1]),
//       marginTop: interpolate(isExpanding.value, [0, 1], [-50, 20]),
//       transform: [
//         {
//           translateY: actionContainerTranslateY.value,
//         },
//         {
//           scale: interpolate(isExpanding.value, [0, 1], [0, 1]),
//         },
//       ],
//     }))
//     const imageCardStyle = useAnimatedStyle(() => ({
//       height: interpolate(
//         isExpanding.value,
//         [0, 1],
//         [150, width_height_of_element]
//       ),
//       borderRadius: interpolate(isExpanding.value, [0, 1], [10, 20]),
//     }))
//     const imageStyle = useAnimatedStyle(() => ({
//       width: SCREEN_WIDTH * 0.9,
//       height: interpolate(
//         isExpanding.value,
//         [0, 1],
//         [150, width_height_of_element]
//       ),
//       borderRadius: interpolate(isExpanding.value, [0, 1], [10, 20]),
//     }))
//     const isKeyboardOpen = useSharedValue(0)
//     const inputGroupStyle = useAnimatedStyle(() => ({
//       width: '100%',
//       height: 60,
//       borderWidth: 2,
//       borderColor: palette.grey5,
//       borderRadius: 10,
//       justifyContent: 'center',
//       paddingHorizontal: 10,
//       marginBottom: 15,
//       flexDirection: 'row',
//       alignItems: 'center',
//       backgroundColor: interpolateColor(
//         isKeyboardOpen.value,
//         [0, 1],
//         ['transparent', palette.white]
//       ),
//     }))

//     if (type == 'quote' && (!prompts || !userQuotesData)) {
//       return null
//     }

//     const TouchableAnimatedView =
//       Animated.createAnimatedComponent(TouchableOpacity)
//     const AnimatedText = Animated.createAnimatedComponent(Text)
//     const renderQuoteView = () => {
//       return (
//         <Animated.View style={[promptContainerStyle, styles.marginTopForQoute]}>
//           <Animated.Text style={questionTextStyle}>
//             {prompt.prompt.text}
//           </Animated.Text>
//           <AnimatedText
//             numberOfLines={isExpandedRef.current == 1 ? 4 : 2}
//             ellipsizeMode={'tail'}
//             style={questionAnswer}>
//             {prompt.quote}
//           </AnimatedText>
//         </Animated.View>
//       )
//     }

//     const AnimatedImage = Animated.createAnimatedComponent(FastImage)
//     const renderImageView = () => {
//       return (
//         <Animated.View style={imageCardStyle}>
//           <AnimatedImage
//             style={imageStyle}
//             source={{
//               uri:
//                 getImageUrl(
//                   user?.images?.filter(
//                     (image) => image.id == recommend_user?.liked_image_id
//                   )[0]
//                 ) || null,
//             }}
//           />
//           {/* <PhotoCard imageStyle={dynamicCSS('height', 150)} imageUrl={getImageUrl(user?.images?.filter(image => image.id == recommend_user?.liked_image_id)[0]) || null}  /> */}
//         </Animated.View>
//       )
//     }
//     return (
//       <TouchableAnimatedView
//         activeOpacity={0.9}
//         onPress={() => {
//           onExtend()
//           isExpandedRef.current = 1
//           // isExpanding.value = withTiming(1, { duration: 500 })
//         }}
//         style={containerStyle}>
//         {/** Title */}
//         <Animated.View style={titleStyle}>
//           <TitleBar friend={recommend_user} hasStar={false} />
//         </Animated.View>
//         {/** Prompt */}
//         {type == 'quote' ? renderQuoteView() : renderImageView()}

//         <>
//           {/** Comment */}
//           <Animated.View
//             onLayout={(event) => {
//               if (event?.nativeEvent?.layout?.height) {
//                 // commentMarginTopForShortView.value= event?.nativeEvent?.layout?.height

//                 commentMarginTopForShortView.value =
//                   event?.nativeEvent?.layout?.height * 0.6
//               }
//             }}
//             style={commentShortView}>
//             <RestyleText
//               lineHeight={comment?.length > 60 ? 28 : 40}
//               fontWeight="700"
//               fontSize={Platform.OS == 'ios' ? 22 : 16}
//               fontFamily={typography.nats}
//               numberOfLines={2}
//               ellipsizeMode="tail"
//               style={dynamicCSS('marginTop', Platform.OS == 'ios' ? 0 : -10)}>
//               {comment
//                 ? comment
//                 : recommend_user?.liked_quote_id
//                 ? translate('likesDecision.liked_your_prompt', {
//                     name: recommend_user.first_name,
//                   })
//                 : translate('likesDecision.liked_your_photo', {
//                     name: recommend_user.first_name,
//                   })}
//             </RestyleText>
//           </Animated.View>
//           <Animated.View style={commentViewTriAngle}></Animated.View>
//         </>
//         <Animated.View ref={actionViewRef} style={actionStyle}>
//           <Animated.View style={inputGroupStyle}>
//             <ReStyleTextInput
//               returnKeyType="next"
//               maxLength={180}
//               multiline={true}
//               placeholder={translate('likesDecision.writeAMessage')}
//               placeholderTextColor={palette.grey4}
//               onChangeText={(text) => (inputValue = text)}
//               style={
//                 Platform.OS == 'ios'
//                   ? styles.inputTextiOS
//                   : styles.inputTextAndroid
//               }
//             />
//           </Animated.View>
//           <Action
//             close={onMinimize}
//             cancelText={translate('common.cancel')}
//             hasSuperLikeFunc={false}
//             likesText={`${translate('likesDecision.matchWith')} ${
//               recommend_user?.first_name
//             }`}
//             sendLike={() => {
//               ampli.clickSendLike()
//               const payload: TUpsertGradeRequest = {
//                 recipient_user_id: recommend_user.id,
//                 liked: true,
//                 source: 'discover',
//                 isMatch: true,
//               }
//               if (inputValue?.length) {
//                 payload.message = inputValue
//               }
//               mutateUpsertGrade(payload)
//               onMatch()
//               onMinimize()
//             }}
//           />
//         </Animated.View>
//       </TouchableAnimatedView>
//     )
//   }
// )

// const styles = StyleSheet.create({
//   inputTextiOS: { flex: 0.9, lineHeight: 13 },
//   inputTextAndroid: { flex: 0.9, paddingVertical: 20, height: 80 },
//   marginTopForQoute: { marginTop: 10 },
// })
