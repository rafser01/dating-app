import React, {
  MutableRefObject,
  ReactElement,
  forwardRef,
  useImperativeHandle,
  useRef,
  useState,
} from 'react'
import { useEffect } from 'react'
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Keyboard,
  Platform,
} from 'react-native'
import { useQuery } from 'react-query'

import { getUserQuotes } from '../../fetchers/user_quotes'
import { TUserQuote } from '../../fetchers/user_quotes.types'

import PhotoCard from '../PhotoCard'
import ProfileAnswerCard from '../ProfileAnswerCard'
import ProfileDetailsCard from '../ProfileDetailsCard'
import ProfileAboutCard from '../ProfileAboutCard'
import HeartButton from '../HeartButton'

import { DiscoverProfileProps } from './DiscoverProfile.props'
import {
  DiscoverProfileLikeCard,
  DiscoverProfileLikeContainer,
  DiscoverProfileBottomView,
  styles,
} from './DiscoverProfile.styled'
import { TUserImage } from '../../fetchers/user_images.types'
import { getImageUrl } from '../../utils/media'
import { useSelector } from 'react-redux'
import {
  AppDispatch,
  RootState,
  updateNumberOfProfilesExplored,
  updateReferralShareScreenSeen,
} from '../../store'
import { useDispatch } from 'react-redux'
import { updateFriendQuotes, updateSelectedElement } from '../../store/likes'
import Animated, {
  interpolate,
  interpolateColor,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated'
import { useAnimationUtilities } from '../../hooks/use-animation-utilities/useAnimationUtilities'
import { BlurView as ExpoBlurView } from 'expo-blur'
import { SelectedComponent } from '../../hooks/use-animation-utilities/TAnimationsUtilities'
import { TitleBar } from '../../screens/LikesDecision/component/TitleBar'
import {
  ANDROID_INTENSITY_FOR_BLUR_VIEW,
  DURATION_A,
  DURATION_B,
  DURATION_C,
  DURATION_D,
  SCROLL_VIEW_TOP,
  Z_INDEX_ANIMATED_ELEMENT,
  Z_INDEX_OF_COMMENT,
  Z_INDEX_OF_IMAGE,
  Z_INDEX_OF_TITLE,
  contentScrollY,
} from '../../constants/animation'
import { Comment } from './component/Comment'
import { ReportIcon } from '../../screens/Discover/Discover.styled'
import DotIcon from '../../assets/icons/elipses.png'
import { updateImageLoader } from '../../store/common'
import { SHOW_REFERRAL_SHARE_SCREEN_AT_PROFILE_EXPLORED_OF } from '../../constants/staticValue'
import { useNavigation } from '@react-navigation/native'
import useOnceCall from '../../hooks/use-one-call/use-one-call'
import { palette, typography } from '../../theme'
import { SCREEN_WIDTH } from '../../constants'
import { SCREEN_HEIGHT } from '../../constants'
import { dynamicCSS } from '../../utils/styleUtils'
import { translate } from '../../i18n'

import { RestyleText } from '../ReStyleText'
import { IS_BIG_SCREEN, IS_IOS } from '../../constants/breakpoint'

import { ReStyleButtonContainer } from '../ButtonContainer/ButtonContainer'

const DiscoverProfile = forwardRef(
  (
    {
      user,
      onPressLike,
      hideUserTitle,
      isOutOfLikes,
      hideLikeButton,
      showActionSheet,
      discoveryHeaderRef,
      setShowTab,
      setLikesDecisionVisible,
      mutateUpsertGrade,
      remainingSuperLikes,
      sendLike,
      from,
      id,
      type,
      hideHeartIcon,
      setScrollEnabled,
      setSendSuperLikeAnimation,
      setHeartIconAnimation,
      setAnimationStatus,
      parenScrollViewRef,
      isMatchDecision,
      updateScrollYPosition,
      onAnimateStart,
      onAnimateStop,
      getUpdateData,
      show,
      mutateUpdateUserProfile,
    }: DiscoverProfileProps,
    ref
  ) => {
    const {
      user: authUser,
      numberOfProfilesExplored,
      seen_REFERRAL_SHARE_TO_FRIENDS_at_explored_profile,
    } = useSelector((state: RootState) => state.auth)
    const { feature_dc_chicago_campaign } = useSelector(
      (state: RootState) => state.commonStore
    )
    const navigation = useNavigation()

    const [isMatch, setMatch] = useState<boolean>(false)
    const { data: userQuotesData } = useQuery<TUserQuote[], Error>({
      queryKey: [`UserQuotes${user?.id}`],
      queryFn: () => getUserQuotes(user.id),
    })

    const { calculate, marginTopOfTitle, marginTopOfComment } =
      useAnimationUtilities({ component: { width: 0, height: 0 } })
    const userQuotes = userQuotesData || []
    const dispatch = useDispatch<AppDispatch>()
    const [icon, setIcon] = useState<'clap' | 'heart'>()
    const [nameViewHeight, setNameViewHeight] = useState<number>(0)
    const [elementPosition, setElementPosition] =
      useState<Animated.SharedValue<number> | null>(null)
    const [elementZIndex, setElementZIndex] =
      useState<Animated.SharedValue<number> | null>(null)
    const [isElementSelected, setElementSelection] = useState<boolean>(false)

    const pic1ViewRef = useRef(),
      pic2ViewRef = useRef(),
      pic3ViewRef = useRef(),
      quote1ViewRef = useRef(),
      quote2ViewRef = useRef(),
      quote3ViewRef = useRef(),
      pic4ViewRef = useRef(),
      pic5ViewRef = useRef(),
      pic6ViewRef = useRef(),
      commentAnimateViewRef = useRef(),
      commentViewRef = useRef()

    useEffect(() => {
      if (!icon && user && authUser) {
        const myUserMatchMode = authUser.match_mode
        if (myUserMatchMode) {
          if (myUserMatchMode === 'FRIENDS') {
            setIcon('clap')
          } else {
            setIcon('heart')
          }
        }
      }
    }, [icon])

    useEffect(() => {
      if (userQuotesData && userQuotesData?.length) {
        dispatch(updateFriendQuotes(userQuotesData))
      }
    }, [user?.id, userQuotesData])
    useEffect(() => {
      if (user?.id) {
        dispatch(
          updateNumberOfProfilesExplored({ type: 'increment', id: user?.id })
        )
      }
    }, [user?.id])

    useImperativeHandle(ref, () => ({
      onMessageIconPress() {
        setMatch(true)
        getSelectedComponentMeasurement(pic1ViewRef, 'image').then((v) =>
          animateToCenter(
            v as SelectedComponent,
            {
              translateY: animateView1ImagePosition,
              zIndex: zIndexOfImage1,
            },
            () => {
              zIndexOfImage1.value = withTiming(Z_INDEX_OF_IMAGE, {
                duration: DURATION_D,
              })
            }
          )
        )
        onImageLikePress(0)
      },
    }))

    const getSelectedComponentMeasurement = (
      compoent: MutableRefObject<ReactElement>,
      type: 'image' | 'quote'
    ) => {
      updateScrollYPosition && updateScrollYPosition()
      return new Promise((resolve) => {
        if (compoent?.current) {
          // // eslint-disable-next-line
          compoent?.current?.measure((fx, fy, width, height, px, py) => {
            return resolve({ type, width, height, py })
          })
        }
      })
    }

    const onImageLikePress = (index: number) => {
      if (user?.images && user?.images[index]) {
        const images = user?.images?.filter((image) => !image.deleted)
        dispatch(updateSelectedElement({ elementType: 'image', index }))
        onPressLike(images[index].id, 'image')
      }
    }

    const onQuoteLike = (index: number) => {
      if (userQuotes && userQuotes[index]) {
        dispatch(updateSelectedElement({ elementType: 'quote', index }))
        onPressLike(userQuotes[index].id, 'quote')
      }
    }

    const imageUrls =
      user?.images
        ?.filter((image: TUserImage) => !image.deleted)
        .map((image) => getImageUrl(image)) || []

    const totalImage = user?.images
      ?.filter((image: TUserImage) => !image.deleted)
      ?.map((image: TUserImage) => image.visible === true)
      ?.length

    const animateView1ImagePosition = useSharedValue(0)
    const animateView2ImagePosition = useSharedValue(0)
    const animateView3ImagePosition = useSharedValue(0)
    const animateView4ImagePosition = useSharedValue(0)
    const animateView5ImagePosition = useSharedValue(0)
    const animateView6ImagePosition = useSharedValue(0)

    const titleDisplay = useSharedValue(0)

    const titleMarginTop = useSharedValue(0)
    const titleZindex = useSharedValue(0)
    const titleStyle = useAnimatedStyle(() => {
      return {
        // display: titleDisplay.value < .1 ? 'none' : 'flex',
        opacity: titleDisplay.value,
        zIndex: titleZindex.value,
        position: 'absolute',
        width: '100%',
        alignSelf: 'center',
        marginTop: titleMarginTop.value,
        backgroundColor: 'transparent',
        transform: [
          {
            scaleX: interpolate(titleDisplay.value, [0, 1], [1, 0.91]),
          },
        ],
      }
    })

    const commentOpacity = useSharedValue(0)
    const commentMarginTop = useSharedValue(0)
    const commentZindex = useSharedValue(0)
    const commentTranslateY = useSharedValue(0)
    const commentStyle = useAnimatedStyle(() => {
      return {
        opacity: commentOpacity.value,
        zIndex: commentZindex.value,
        position: 'absolute',
        justifyContent: 'center',
        marginTop: commentMarginTop.value,
        width: '100%',
        backgroundColor: 'transparent',
        transform: [
          {
            translateY: commentTranslateY.value,
          },
        ],
      }
    })
    useEffect(() => {
      Keyboard.addListener('keyboardDidShow', (evt) => {
        if (Platform.OS == 'ios') {
          commentAnimateViewRef?.current?.measure(
            (fx, fy, width, height, px, py) => {
              const overLap = py - evt?.endCoordinates?.screenY
              const overlapWithCommentBox = 60 + overLap
              commentTranslateY.value = withTiming(-overlapWithCommentBox, {
                duration: DURATION_B,
              })
              commentViewRef?.current?.keyboardOpen()
            }
          )
        }
      })
      Keyboard.addListener('keyboardWillHide', () => {
        commentTranslateY.value = withTiming(0, { duration: DURATION_C })
        commentViewRef?.current?.keyboardClose()
      })
    }, [])

    const rootBlurViewOpacity = useSharedValue(0)
    const rootBlurViewStyle = useAnimatedStyle(() => {
      return {
        opacity: rootBlurViewOpacity.value,
        zIndex: interpolate(rootBlurViewOpacity.value, [0, 1], [-1, 1]),
      }
    })

    const nameEngine = (isOpen: boolean, component: SelectedComponent) => {
      if (isOpen) {
        const marginTop =
          marginTopOfTitle(
            component,
            contentScrollY - nameViewHeight - SCROLL_VIEW_TOP
          ) -
          (user?.interested && (user?.liked_image_id || user?.liked_quote_id)
            ? +150 + 50
            : 0)
        titleZindex.value = withTiming(Z_INDEX_OF_TITLE, {
          duration: DURATION_C,
        })
        titleMarginTop.value = withTiming(marginTop, { duration: 0 })
        titleDisplay.value = withTiming(1, { duration: DURATION_D })
      }
    }
    const commentEngine = (isOpen: boolean, component: SelectedComponent) => {
      if (isOpen) {
        const marginTopForComment =
          marginTopOfComment(component, contentScrollY - SCROLL_VIEW_TOP) -
          (user?.interested && (user?.liked_image_id || user?.liked_quote_id)
            ? 160
            : 0)
        commentMarginTop.value = withTiming(marginTopForComment, {
          duration: DURATION_C,
        })
        commentOpacity.value = withTiming(1, { duration: DURATION_D * 2 })
      }
    }

    const animateToCenter = (
      component: SelectedComponent,
      { translateY, zIndex },
      callback
    ) => {
      if (!translateY || !zIndex) {
        return
      }
      onAnimateStart && onAnimateStart()
      commentZindex.value = withTiming(Z_INDEX_OF_COMMENT, {
        duration: DURATION_D * 2,
      })
      if (Platform.OS == 'android') {
        setIntenSity(ANDROID_INTENSITY_FOR_BLUR_VIEW)
      } else if (Platform.OS == 'ios') {
        setIntenSity(100)
      }
      setElementSelection(true)
      setElementPosition(translateY)
      setElementZIndex(zIndex)
      setShowTab && setShowTab(false)
      setScrollEnabled && setScrollEnabled(false)
      // width.value = withTiming(98, {duration: DURATION_B})
      discoveryHeaderRef?.current?.onOpen()
      commonStyleScale.value = withTiming(0.1, { duration: DURATION_D })
      commentTranslateY.value = withTiming(0, { duration: 0 }) // Reset comment position
      rootBlurViewOpacity.value = withTiming(1, { duration: DURATION_B })
      nameEngine(true, component)

      commentEngine(true, component)

      translateY.value = withTiming(
        calculate(component)?.animateTo(component),
        { duration: DURATION_D }
      )

      zIndex.value = withTiming(Z_INDEX_ANIMATED_ELEMENT, {
        duration: DURATION_B,
      })
      callback && callback()
    }
    const runLikeAnimation = (type: 'like' | 'match' = 'like') => {
      if (type == 'match') {
        setSendSuperLikeAnimation && setSendSuperLikeAnimation(true)
      } else {
        setHeartIconAnimation && setHeartIconAnimation(true)
      }
    }
    const closeKeyboard = () => {
      commentViewRef?.current?.keyboardClose()
    }

    const onClose = (isSending = false, type: 'like' | 'match' = 'like') => {
      if (!elementPosition || !elementZIndex) {
        return
      }
      if (show) {
        show()
      }
      onAnimateStop && onAnimateStop()
      setElementSelection(false)
      setMatch(false)
      setScrollEnabled && setScrollEnabled(true)
      if (isSending) {
        // commonStyleScale.value = withTiming(0, { duration: DURATION_C * 2 })
        setAnimationStatus && setAnimationStatus(true)
        const duration = 0
        titleDisplay.value = withTiming(0, { duration })
        commonStyleScale.value = withDelay(
          DURATION_C,
          withTiming(1, { duration: DURATION_D }, () => {
            commonStyleScale.value = withDelay(
              DURATION_D,
              withTiming(0, { duration: DURATION_A })
            )
            runOnJS(runLikeAnimation)(type)

            rootBlurViewOpacity.value = withTiming(0, { duration })
            titleZindex.value = withTiming(0, { duration })
            commentZindex.value = withTiming(0, { duration })
            commentOpacity.value = withTiming(0, { duration: DURATION_A })
            // width.value = withTiming(100, {duration: DURATION_B})
            elementPosition.value = withTiming(
              0,
              { duration: DURATION_B },
              () => {
                elementZIndex.value = withTiming(0, { duration })
                runOnJS(reOpenStickyHeader)(1000)
              }
            )
            runOnJS(setLikesDecisionVisible)(false)
            runOnJS(setShowTab)(true)

            commentTranslateY.value = withTiming(0, { duration: DURATION_D })

            runOnJS(closeKeyboard)()
          })
        )
        if (Platform.OS == 'android') {
          setIntenSity(0)
        }

        return
      }
      commonStyleScale.value = withTiming(0, { duration: DURATION_C * 2 })
      commentZindex.value = withTiming(0, { duration: 0 })
      titleDisplay.value = withTiming(0, { duration: DURATION_C })
      rootBlurViewOpacity.value = withTiming(0, { duration: DURATION_D })
      titleZindex.value = withTiming(0, { duration: DURATION_D })
      commentOpacity.value = withTiming(0, { duration: DURATION_A })
      // width.value = withTiming(100, {duration: DURATION_B})

      elementPosition.value = withTiming(0, { duration: DURATION_D }, () => {
        elementZIndex.value = withTiming(0, { duration: DURATION_D })
        runOnJS(reOpenStickyHeader)(200)
        runOnJS(setElementSelection)(false)
      })
      setLikesDecisionVisible && setLikesDecisionVisible(false)
      setShowTab(true)
      if (Platform.OS == 'android') {
        setIntenSity(0)
      }
    }
    const reOpenStickyHeader = (duration: number) => {
      setTimeout(() => {
        discoveryHeaderRef?.current?.onClose()
      }, duration)
    }

    const AnimatedBlurView = Animated.createAnimatedComponent(ExpoBlurView)
    const ChildBlurView = ({ children, style }) => (
      <AnimatedBlurView
        blurAmount={0}
        blurType="light"
        style={[styles.flex1, style]}>
        {children}
      </AnimatedBlurView>
    )

    const zIndexOfImage1 = useSharedValue(0)
    const commonStyleScale = useSharedValue(0)
    const image1Style = useAnimatedStyle(() => ({
      opacity: 1,
      zIndex: zIndexOfImage1.value,
      transform: [
        {
          translateY: interpolate(
            animateView1ImagePosition.value,
            [0, 100],
            [0, 100]
          ),
        },
        {
          scale: interpolate(commonStyleScale.value, [0, 1], [1, 0]),
        },
      ],
    }))
    const zIndexOfImage2 = useSharedValue(0)
    const image2Style = useAnimatedStyle(() => ({
      opacity: 1,
      zIndex: zIndexOfImage2.value,
      transform: [
        {
          translateY: animateView2ImagePosition.value,
        },
        {
          scale: interpolate(commonStyleScale.value, [0, 1], [1, 0]),
        },
      ],
    }))
    const zIndexOfImage3 = useSharedValue(0)
    const image3Style = useAnimatedStyle(() => ({
      opacity: 1,
      zIndex: zIndexOfImage3.value,
      transform: [
        {
          translateY: animateView3ImagePosition.value,
        },
        {
          scale: interpolate(commonStyleScale.value, [0, 1], [1, 0]),
        },
      ],
    }))
    const zIndexOfImage4 = useSharedValue(0)
    const image4Style = useAnimatedStyle(() => ({
      opacity: 1,
      zIndex: zIndexOfImage4.value,
      transform: [
        {
          translateY: animateView4ImagePosition.value,
        },
        {
          scale: interpolate(commonStyleScale.value, [0, 1], [1, 0]),
        },
      ],
    }))
    const zIndexOfImage5 = useSharedValue(0)
    const image5Style = useAnimatedStyle(() => ({
      opacity: 1,
      zIndex: zIndexOfImage5.value,
      transform: [
        {
          translateY: animateView5ImagePosition.value,
        },
        {
          scale: interpolate(commonStyleScale.value, [0, 1], [1, 0]),
        },
      ],
    }))
    const zIndexOfImage6 = useSharedValue(0)
    const image6Style = useAnimatedStyle(() => ({
      opacity: 1,
      zIndex: zIndexOfImage6.value,
      transform: [
        {
          translateY: animateView6ImagePosition.value,
        },
        {
          scale: interpolate(commonStyleScale.value, [0, 1], [1, 0]),
        },
      ],
    }))
    const zIndexOfPrompt1 = useSharedValue(0)
    const prompt1Position = useSharedValue(0)
    const prompt1Style = useAnimatedStyle(() => ({
      opacity: 1,
      zIndex: zIndexOfPrompt1.value,
      transform: [
        {
          translateY: prompt1Position.value,
        },
        {
          scale: interpolate(commonStyleScale.value, [0, 1], [1, 0]),
        },
      ],
    }))
    const zIndexOfPrompt2 = useSharedValue(0)
    const prompt2Position = useSharedValue(0)
    const prompt2Style = useAnimatedStyle(() => ({
      opacity: 1,
      zIndex: zIndexOfPrompt2.value,
      transform: [
        {
          translateY: prompt2Position.value,
        },
        {
          scale: interpolate(commonStyleScale.value, [0, 1], [1, 0]),
        },
      ],
    }))
    const zIndexOfPrompt3 = useSharedValue(0)
    const prompt3Position = useSharedValue(0)
    const prompt3Style = useAnimatedStyle(() => ({
      opacity: 1,
      zIndex: zIndexOfPrompt3.value,
      transform: [
        {
          translateY: prompt3Position.value,
        },
        {
          scale: interpolate(commonStyleScale.value, [0, 1], [1, 0]),
        },
      ],
    }))
    {
      /**TODO:  hasStar should be dynamic*/
    }
    const renderTitleAnimation = () => {
      return (
        <AnimatedBlurView
          intensity={0}
          blurAmount={0}
          blurType="light"
          style={titleStyle}>
          <TitleBar
            friend={user}
            hasStar={false}
            openActionSheet={showActionSheet}
          />
        </AnimatedBlurView>
      )
    }

    const onPressOnScrolling = () => {
      parenScrollViewRef?.current?.scrollTo({
        y: contentScrollY,
        animated: true,
      })
    }
    useEffect(() => {
      if (!hideUserTitle) {
        titleViewGroupOpacity.value = withTiming(1, { duration: DURATION_D })
      } else {
        titleViewGroupOpacity.value = withTiming(0, { duration: DURATION_D })
      }
    }, [hideUserTitle])

    useEffect(() => {
      if (
        typeof seen_REFERRAL_SHARE_TO_FRIENDS_at_explored_profile == 'undefined'
      ) {
        dispatch(updateReferralShareScreenSeen())
      }
      if (
        from == 'discover' &&
        numberOfProfilesExplored?.length > 0 &&
        seen_REFERRAL_SHARE_TO_FRIENDS_at_explored_profile !=
          numberOfProfilesExplored.length
      ) {
        const is10thProfile =
          numberOfProfilesExplored.length %
            SHOW_REFERRAL_SHARE_SCREEN_AT_PROFILE_EXPLORED_OF ==
          0
        if (is10thProfile && feature_dc_chicago_campaign) {
          navigation.navigate('REFER', { screen: 'REFERRAL_SHARE_TO_FRIENDS' })
        }
      }
    }, [numberOfProfilesExplored])

    const titleViewGroupOpacity = useSharedValue(1)
    const titleViewGroup = useAnimatedStyle(() => ({
      opacity: titleViewGroupOpacity.value,
    }))

    const showHideHeartIcon = hideHeartIcon || isElementSelected
    const renderNonScrolledTitle = () => {
      if (isMatchDecision) {
        return (
          <>
            <Text
              style={isMatchDecision ? styles.matchDecisionName : styles.name}>
              {user.first_name}
            </Text>
            <TouchableOpacity onPress={showActionSheet}>
              <ReportIcon source={DotIcon} />
            </TouchableOpacity>
          </>
        )
      } else {
        return (
          <>
            <Text style={styles.name}>{user.first_name}</Text>
            <TouchableOpacity style={styles.flexEnd} onPress={showActionSheet}>
              <ReportIcon source={DotIcon} />
            </TouchableOpacity>
          </>
        )
      }
    }
    const isExpandingTutorial = useSharedValue(0)
    const tutorialStyle = useAnimatedStyle(() => ({
      backgroundColor: interpolateColor(
        isExpandingTutorial.value,
        [0, 1],
        ['transparent', palette.white]
      ),
      position: 'absolute',
      bottom: 35,
      right: 30,
      width: interpolate(
        isExpandingTutorial.value,
        [0, 1],
        [0, SCREEN_WIDTH * 0.75]
      ),
      height: interpolate(
        isExpandingTutorial.value,
        [0, 1],
        [0, SCREEN_WIDTH * 0.75]
      ),

      overflow: 'hidden',
      borderWidth: 10,
      borderColor: 'transparent',
      justifyContent: 'center',
      borderRadius: 15,
      paddingHorizontal: 10,
    }))
    useOnceCall(() => {
      if (!authUser?.tutorial_watched && from == 'discover') {
        setTimeout(() => {
          isExpandingTutorial.value = withTiming(1, { duration: 500 })
        }, 3000)
      }
    }, !!authUser)

    const [intenSityState, setIntenSity] = useState<number>(0)
    return (
      <>
        <AnimatedBlurView
          tint={'light'}
          intensity={intenSityState}
          reducedTransparencyFallbackColor={'black'}
          blurType="thickMaterialLight"
          blurAmount={20}
          style={[
            StyleSheet.absoluteFill,
            styles.marginHorizontal20,
            rootBlurViewStyle,
            { marginTop: -SCREEN_HEIGHT },
            dynamicCSS('backgroundColor', palette.white),
          ]}
        />
        {user && ( // Non scrolled title
          <Animated.View
            onLayout={(event) => {
              if (event?.nativeEvent?.layout?.height) {
                setNameViewHeight(event?.nativeEvent?.layout?.height)
              }
            }}
            style={[
              isMatchDecision
                ? styles.matchDecisionNameTouchable
                : styles.nameTouchable,
              titleViewGroup,
            ]}>
            {renderNonScrolledTitle()}
          </Animated.View>
        )}
        {renderTitleAnimation()}

        {/* Task : Reorder profile section
        * 3 photos = p1->prmt1->genInfo->p2->prmt2->p3->prmt3 ...
        * 4 photos = p1->prmt1->genInfo->p2->prmt2 ...
        * 5 photos = p1->prmt1->genInfo->p2->p3->prmt2->p4->prmt3->p5
        * 6 photos = p1->prmt1->genInfo->p2->p3->prmt2-p4->prmt3->p5->p6
        */}

        {/* pic 1 */}
        {imageUrls[0] && (
          <ChildBlurView style={image1Style}>
            <Animated.View ref={pic1ViewRef} collapsable={false}>
              <PhotoCard
                onLoadEnd={() =>
                  dispatch(updateImageLoader({ key: '0', value: false }))
                }
                imageUrl={imageUrls[0]}
              />
              {!showHideHeartIcon && (
                <Animated.View>
                  {/** Tutorial Modal */}

                  <Animated.View style={tutorialStyle}>
                    <RestyleText
                      style={dynamicCSS('marginTop', '5%')}
                      fontFamily={
                        IS_IOS
                          ? typography.sourceSerif4
                          : typography['SourceSerif4_18pt-SemiBold']
                      }
                      fontSize={26}
                      letterSpacing={-0.7}
                      fontWeight={IS_IOS ? '600' : '100'}>
                      {translate('discover.seeSomeYouAre')}
                    </RestyleText>
                    <View style={styles.dividerStyle} />
                    <ReStyleButtonContainer
                      onPress={() => {
                        mutateUpdateUserProfile &&
                          mutateUpdateUserProfile({
                            tutorial_watched: true,
                          })
                        isExpandingTutorial.value = withTiming(0, {
                          duration: 500,
                        })
                      }}>
                      <RestyleText
                        fontFamily="poppins-semibold"
                        fontSize={IS_BIG_SCREEN ? 16 : 15}
                        color="primary">
                        {translate('discover.okGotIt')}
                      </RestyleText>
                    </ReStyleButtonContainer>
                  </Animated.View>
                  <Animated.View style={styles.heartButtonContainer}>
                    <HeartButton
                      hide={hideLikeButton}
                      userId={user.id}
                      onPressed={() => {
                        if (getUpdateData()?.isScrolling) {
                          onPressOnScrolling()
                          return
                        }
                        getSelectedComponentMeasurement(
                          pic1ViewRef,
                          'image'
                        ).then((v) =>
                          animateToCenter(
                            v as SelectedComponent,
                            {
                              translateY: animateView1ImagePosition,
                              zIndex: zIndexOfImage1,
                            },
                            () => {
                              zIndexOfImage1.value = withTiming(
                                Z_INDEX_OF_IMAGE,
                                { duration: DURATION_D }
                              )
                            }
                          )
                        )
                        onImageLikePress(0)
                      }}
                      disabled={isOutOfLikes}
                    />
                  </Animated.View>
                </Animated.View>
              )}
            </Animated.View>
          </ChildBlurView>
        )}

        {/* prompt 1 */}
        {user && userQuotes && userQuotes[0] && (
          <ChildBlurView style={prompt1Style}>
            <Animated.View ref={quote1ViewRef} collapsable={false}>
              <ProfileAnswerCard
                source={'discover'}
                question={userQuotes[0].prompt.text}
                answer={userQuotes[0].quote}
              />
              {!showHideHeartIcon && (
                <DiscoverProfileLikeCard>
                  <HeartButton
                    hide={hideLikeButton}
                    userId={user.id}
                    onPressed={() => {
                      if (getUpdateData()?.isScrolling) {
                        onPressOnScrolling()
                        return
                      }
                      getSelectedComponentMeasurement(
                        quote1ViewRef,
                        'quote'
                      ).then((v) =>
                        animateToCenter(
                          v as SelectedComponent,
                          {
                            translateY: prompt1Position,
                            zIndex: zIndexOfPrompt1,
                          },
                          () => {
                            zIndexOfPrompt1.value = withTiming(
                              Z_INDEX_OF_IMAGE,
                              { duration: DURATION_D }
                            )
                          }
                        )
                      )
                      onQuoteLike(0)
                    }}
                    disabled={isOutOfLikes}
                  />
                </DiscoverProfileLikeCard>
              )}
            </Animated.View>
          </ChildBlurView>
        )}

        {/* general info */}
        {user &&
          (user.age ||
            user.location ||
            user.company ||
            user.occupation ||
            user.education) && (
            <View>
              <ProfileDetailsCard user={user} />
            </View>
          )}

        {/* pic 2 */}
        {imageUrls[1] && (
          <>
            <ChildBlurView style={image2Style}>
              <Animated.View ref={pic2ViewRef} collapsable={false}>
                <PhotoCard
                  onLoadEnd={() =>
                    dispatch(updateImageLoader({ key: '1', value: false }))
                  }
                  imageUrl={imageUrls[1]}
                />
                {!showHideHeartIcon && (
                  <DiscoverProfileLikeContainer>
                    <HeartButton
                      hide={hideLikeButton}
                      userId={user.id}
                      onPressed={() => {
                        if (getUpdateData()?.isScrolling) {
                          onPressOnScrolling()
                          return
                        }
                        getSelectedComponentMeasurement(
                          pic2ViewRef,
                          'image'
                        ).then((v) =>
                          animateToCenter(
                            v as SelectedComponent,
                            {
                              translateY: animateView2ImagePosition,
                              zIndex: zIndexOfImage2,
                            },
                            () => {
                              zIndexOfImage2.value = withTiming(
                                Z_INDEX_OF_IMAGE,
                                { duration: DURATION_D }
                              )
                            }
                          )
                        )
                        onImageLikePress(1)
                      }}
                      disabled={isOutOfLikes}
                    />
                  </DiscoverProfileLikeContainer>
                )}
              </Animated.View>
            </ChildBlurView>
          </>
        )}

        {/* prompt 2 - Logical*/}
        {user && userQuotes && userQuotes[1] && totalImage && totalImage < 5 && (
          <ChildBlurView style={prompt2Style}>
            <Animated.View ref={quote2ViewRef} collapsable={false}>
              <ProfileAnswerCard
                source={'discover'}
                question={userQuotes[1].prompt.text}
                answer={userQuotes[1].quote}
              />
              {!showHideHeartIcon && (
                <DiscoverProfileLikeCard>
                  <HeartButton
                    hide={hideLikeButton}
                    userId={user.id}
                    onPressed={() => {
                      if (getUpdateData()?.isScrolling) {
                        onPressOnScrolling()
                        return
                      }
                      getSelectedComponentMeasurement(
                        quote2ViewRef,
                        'quote'
                      ).then((v) =>
                        animateToCenter(
                          v as SelectedComponent,
                          {
                            translateY: prompt2Position,
                            zIndex: zIndexOfPrompt2,
                          },
                          () => {
                            zIndexOfPrompt2.value = withTiming(
                              Z_INDEX_OF_IMAGE,
                              { duration: DURATION_D }
                            )
                          }
                        )
                      )
                      onQuoteLike(1)
                    }}
                    disabled={isOutOfLikes}
                  />
                </DiscoverProfileLikeCard>
              )}
            </Animated.View>
          </ChildBlurView>
        )}

        {/* pic 3 */}
        {imageUrls[2] && (
          <ChildBlurView style={image3Style}>
            <Animated.View ref={pic3ViewRef} collapsable={false}>
              <PhotoCard
                onLoadEnd={() =>
                  dispatch(updateImageLoader({ key: '2', value: false }))
                }
                imageUrl={imageUrls[2]}
              />
              {!showHideHeartIcon && (
                <DiscoverProfileLikeContainer>
                  <HeartButton
                    hide={hideLikeButton}
                    userId={user.id}
                    onPressed={() => {
                      if (getUpdateData()?.isScrolling) {
                        onPressOnScrolling()
                        return
                      }
                      getSelectedComponentMeasurement(
                        pic3ViewRef,
                        'image'
                      ).then((v) =>
                        animateToCenter(
                          v as SelectedComponent,
                          {
                            translateY: animateView3ImagePosition,
                            zIndex: zIndexOfImage3,
                          },
                          () => {
                            zIndexOfImage3.value = withTiming(
                              Z_INDEX_OF_IMAGE,
                              { duration: DURATION_D }
                            )
                          }
                        )
                      )
                      onImageLikePress(2)
                    }}
                    disabled={isOutOfLikes}
                  />
                </DiscoverProfileLikeContainer>
              )}
            </Animated.View>
          </ChildBlurView>
        )}

        {/* prompt 2 - Logical*/}
        {user && userQuotes && userQuotes[1] && totalImage && totalImage >= 5 && (
          <ChildBlurView style={prompt2Style}>
            <Animated.View ref={quote2ViewRef} collapsable={false}>
              <ProfileAnswerCard
                source={'discover'}
                question={userQuotes[1].prompt.text}
                answer={userQuotes[1].quote}
              />
              {!showHideHeartIcon && (
                <DiscoverProfileLikeCard>
                  <HeartButton
                    hide={hideLikeButton}
                    userId={user.id}
                    onPressed={() => {
                      if (getUpdateData()?.isScrolling) {
                        onPressOnScrolling()
                        return
                      }
                      getSelectedComponentMeasurement(
                        quote2ViewRef,
                        'quote'
                      ).then((v) =>
                        animateToCenter(
                          v as SelectedComponent,
                          {
                            translateY: prompt2Position,
                            zIndex: zIndexOfPrompt2,
                          },
                          () => {
                            zIndexOfPrompt2.value = withTiming(
                              Z_INDEX_OF_IMAGE,
                              { duration: DURATION_D }
                            )
                          }
                        )
                      )
                      onQuoteLike(1)
                    }}
                    disabled={isOutOfLikes}
                  />
                </DiscoverProfileLikeCard>
              )}
            </Animated.View>
          </ChildBlurView>
        )}

        {/* prompt 3 - Logical*/}
        {user && userQuotes && userQuotes[2] && totalImage && totalImage < 5 && (
          <ChildBlurView style={prompt3Style}>
            <Animated.View ref={quote3ViewRef} collapsable={false}>
              <ProfileAnswerCard
                source={'discover'}
                question={userQuotes[2].prompt.text}
                answer={userQuotes[2].quote}
              />
              {!showHideHeartIcon && (
                <DiscoverProfileLikeCard>
                  <HeartButton
                    hide={hideLikeButton}
                    userId={user.id}
                    onPressed={() => {
                      if (getUpdateData()?.isScrolling) {
                        onPressOnScrolling()
                        return
                      }
                      getSelectedComponentMeasurement(
                        quote3ViewRef,
                        'quote'
                      ).then((v) =>
                        animateToCenter(
                          v as SelectedComponent,
                          {
                            translateY: prompt3Position,
                            zIndex: zIndexOfPrompt3,
                          },
                          () => {
                            zIndexOfPrompt3.value = withTiming(
                              Z_INDEX_OF_IMAGE,
                              { duration: DURATION_D }
                            )
                          }
                        )
                      )
                      onQuoteLike(2)
                    }}
                    disabled={isOutOfLikes}
                  />
                </DiscoverProfileLikeCard>
              )}
            </Animated.View>
          </ChildBlurView>
        )}

        {/* pic 4 */}
        {imageUrls[3] && (
          <ChildBlurView style={image4Style}>
            <Animated.View ref={pic4ViewRef} collapsable={false}>
              <PhotoCard imageUrl={imageUrls[3]} />
              {!showHideHeartIcon && (
                <DiscoverProfileLikeContainer>
                  <HeartButton
                    hide={hideLikeButton}
                    userId={user.id}
                    onPressed={() => {
                      if (getUpdateData()?.isScrolling) {
                        onPressOnScrolling()
                        return
                      }
                      getSelectedComponentMeasurement(
                        pic4ViewRef,
                        'image'
                      ).then((v) =>
                        animateToCenter(
                          v as SelectedComponent,
                          {
                            translateY: animateView4ImagePosition,
                            zIndex: zIndexOfImage4,
                          },
                          () => {
                            zIndexOfImage4.value = withTiming(
                              Z_INDEX_OF_IMAGE,
                              { duration: DURATION_D }
                            )
                          }
                        )
                      )
                      onImageLikePress(3)
                    }}
                    disabled={isOutOfLikes}
                  />
                </DiscoverProfileLikeContainer>
              )}
            </Animated.View>
          </ChildBlurView>
        )}

         {/* prompt 3 - Logical*/}
         {user && userQuotes && userQuotes[2] && totalImage && totalImage >= 5 && (
          <ChildBlurView style={prompt3Style}>
            <Animated.View ref={quote3ViewRef} collapsable={false}>
              <ProfileAnswerCard
                source={'discover'}
                question={userQuotes[2].prompt.text}
                answer={userQuotes[2].quote}
              />
              {!showHideHeartIcon && (
                <DiscoverProfileLikeCard>
                  <HeartButton
                    hide={hideLikeButton}
                    userId={user.id}
                    onPressed={() => {
                      if (getUpdateData()?.isScrolling) {
                        onPressOnScrolling()
                        return
                      }
                      getSelectedComponentMeasurement(
                        quote3ViewRef,
                        'quote'
                      ).then((v) =>
                        animateToCenter(
                          v as SelectedComponent,
                          {
                            translateY: prompt3Position,
                            zIndex: zIndexOfPrompt3,
                          },
                          () => {
                            zIndexOfPrompt3.value = withTiming(
                              Z_INDEX_OF_IMAGE,
                              { duration: DURATION_D }
                            )
                          }
                        )
                      )
                      onQuoteLike(2)
                    }}
                    disabled={isOutOfLikes}
                  />
                </DiscoverProfileLikeCard>
              )}
            </Animated.View>
          </ChildBlurView>
        )}

        {/* pic 5 */}
        {imageUrls[4] && (
          <ChildBlurView style={image5Style}>
            <Animated.View ref={pic5ViewRef} collapsable={false}>
              <PhotoCard imageUrl={imageUrls[4]} />
              {!showHideHeartIcon && (
                <DiscoverProfileLikeContainer>
                  <HeartButton
                    hide={hideLikeButton}
                    userId={user.id}
                    onPressed={() => {
                      if (getUpdateData()?.isScrolling) {
                        onPressOnScrolling()
                        return
                      }
                      getSelectedComponentMeasurement(
                        pic5ViewRef,
                        'image'
                      ).then((v) =>
                        animateToCenter(
                          v as SelectedComponent,
                          {
                            translateY: animateView5ImagePosition,
                            zIndex: zIndexOfImage5,
                          },
                          () => {
                            zIndexOfImage5.value = withTiming(
                              Z_INDEX_OF_IMAGE,
                              { duration: DURATION_D }
                            )
                          }
                        )
                      )
                      onImageLikePress(4)
                    }}
                    disabled={isOutOfLikes}
                  />
                </DiscoverProfileLikeContainer>
              )}
            </Animated.View>
          </ChildBlurView>
        )}

        {/* pic 6 */}
        {imageUrls[5] && (
          <ChildBlurView style={image6Style}>
            <Animated.View ref={pic6ViewRef} collapsable={false}>
              <PhotoCard imageUrl={imageUrls[5]} />
              {!showHideHeartIcon && (
                <DiscoverProfileLikeContainer>
                  <HeartButton
                    hide={hideLikeButton}
                    userId={user.id}
                    onPressed={() => {
                      if (getUpdateData()?.isScrolling) {
                        onPressOnScrolling()
                        return
                      }
                      getSelectedComponentMeasurement(
                        pic6ViewRef,
                        'image'
                      ).then((v) =>
                        animateToCenter(
                          v as SelectedComponent,
                          {
                            translateY: animateView6ImagePosition,
                            zIndex: zIndexOfImage6,
                          },
                          () => {
                            zIndexOfImage6.value = withTiming(
                              Z_INDEX_OF_IMAGE,
                              { duration: DURATION_D }
                            )
                          }
                        )
                      )
                      onImageLikePress(5)
                    }}
                    disabled={isOutOfLikes}
                  />
                </DiscoverProfileLikeContainer>
              )}
            </Animated.View>
          </ChildBlurView>
        )}

        <AnimatedBlurView
          ref={commentAnimateViewRef}
          blurAmount={20}
          style={commentStyle}
          blurType="light"
          intensity={0}
          // blurReductionFactor={0}
        >
          {isElementSelected && (
            <Comment
              hasSuperLikeFunc={!user?.interested}
              ref={commentViewRef}
              close={onClose}
              friend={user}
              from={from}
              id={id}
              mutateUpsertGrade={(v) => {
                titleViewGroupOpacity.value  = withTiming(0 , {duration: DURATION_A}, () => {
                  titleViewGroupOpacity.value = withDelay(1500, withTiming(1, {duration: 1500}))
                })
                mutateUpsertGrade(v)
                onClose(true)
              }}
              remainingSuperLikes={remainingSuperLikes}
              isMatch={isMatch}
              sendLike={sendLike}
              type={type}
              setSendSuperLikeAnimation={setSendSuperLikeAnimation}
            />
          )}
        </AnimatedBlurView>
        <DiscoverProfileBottomView />
      </>
    )
  }
)

export default DiscoverProfile
