import React, {
  Fragment,
  MutableRefObject,
  ReactElement,
  memo,
  useRef,
} from 'react'
import { useEffect } from 'react'
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Keyboard,
  Platform,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from 'react-native'

import LinearGradient from 'react-native-linear-gradient'

import {
  ELEMENT_INITIAL_HEIGHT,
  SCREEN_WIDTH,
  WIDTH_HEIGHT_ELEMENT,
} from '../../constants'

import PhotoCard from '../PhotoCard'
import ProfileAnswerCard from '../ProfileAnswerCard'
import ProfileDetailsCard from '../ProfileDetailsCard'
import HeartButton from '../HeartButton'

import { DiscoverProfileProps } from './DiscoverProfile.props'
import { MARGIN_BOTTOM_OF_BOTTOM_NAV } from './DiscoverProfile.styled'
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
  useAnimatedRef,
  useAnimatedStyle,
  useScrollViewOffset,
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
  DURATION_B,
  DURATION_C,
  DURATION_D,
  SCROLL_VIEW_TOP_DISCOVER,
  SCROLL_VIEW_TOP_IN_DISCOVER_FOR_INTERESTED_USER,
  Z_INDEX_ANIMATED_ELEMENT,
  Z_INDEX_OF_COMMENT,
  Z_INDEX_OF_IMAGE,
  Z_INDEX_OF_TITLE,
} from '../../constants/animation'
import { Comment } from './component/Comment'
import { ReportIcon } from '../../screens/Discover/Discover.styled'
import DotIcon from '../../assets/icons/elipses.png'
import { updateImageLoader } from '../../store/common'
import { SHOW_REFERRAL_SHARE_SCREEN_AT_PROFILE_EXPLORED_OF } from '../../constants/staticValue'
import { useNavigation } from '@react-navigation/native'
import useOnceCall from '../../hooks/use-one-call/use-one-call'
import { palette, typography } from '../../theme'
// import { SCREEN_WIDTH, WIDTH_HEIGHT_ELEMENT } from '../../constants'
import { SCREEN_HEIGHT } from '../../constants'
import { dynamicCSS } from '../../utils/styleUtils'
import { translate } from '../../i18n'

import { RestyleText } from '../ReStyleText'
import { IS_IOS, IS_TINY_SCREEN } from '../../constants/breakpoint'

import { ReStyleButtonContainer } from '../ButtonContainer/ButtonContainer'
import { CommentedElement } from '../CommentedElement'
import RoundButton from '../RoundButton'
import DislikeIcon from '../../assets/icons/dislike_2.png'
import MessageIconRegular from '../../assets/icons/match_icon.png'

import { LikeSkipMatchAnimation } from '../LikeSkipMatchAnimation'

import { LikeAnimation } from '../LikeSkipMatchAnimation/LikeAnimation'
import { MatchAnimation } from '../LikeSkipMatchAnimation/MatchAnimation'
import { Box } from '../Box'
import { captureException } from '@sentry/react-native'
import {
  getNestedProperty,
  isArrayValidAndIndexInBounds,
} from '../../utils/extract'

let elementPosition = null
let elementZIndex = null
let prevOffset = 0
let TEMP_VALUE_IS_SCROLL_DOWN = false

const DynamicGradientView = ({ children, from }) => {
  return from == 'message' ? (
    <Fragment>{children}</Fragment>
  ) : (
    <LinearGradient
      colors={[palette.white, palette.gradientBg]}
      style={styles.container}
      start={{ x: 1, y: 0 }}
      end={{ x: 1, y: 1 }}
      locations={[0, 0.2]}>
      {children}
    </LinearGradient>
  )
}
const Component = ({
  user,

  isOutOfLikes,
  hideLikeButton,
  showActionSheet,

  setShowTab,

  mutateUpsertGrade,
  remainingSuperLikes,
  sendLike,
  from,

  setSendSuperLikeAnimation,

  isMatchDecision,
  // updateScrollYPosition,

  mutateUpdateUserProfile,
  // advanceToNextRecommendation,
  hasCommentedElement,
  isSubscribe,
  controlHeaderVisibility: showHideHeader,
  // rootOpacityChange,
  // animateNextProfile,
  nextRecommendation,
  // setLoading,
  isEmpty,
  renderComponent,
}: DiscoverProfileProps) => {
  const {
    user: authUser,
    numberOfProfilesExplored,
    seen_REFERRAL_SHARE_TO_FRIENDS_at_explored_profile,
  } = useSelector((state: RootState) => state.auth)
  const { feature_dc_chicago_campaign } = useSelector(
    (state: RootState) => state.commonStore
  )
  const navigation = useNavigation()

  const controlHeaderVisibility = (v: number, duration: number) => {
    showHideHeader && showHideHeader(v, duration)
  }
  const userQuotesData = user?.quotes || []

  const { calculate, marginTopOfTitle, marginTopOfComment } =
    useAnimationUtilities({ component: { width: 0, height: 0 } })
  const userQuotes = userQuotesData || []
  const dispatch = useDispatch<AppDispatch>()

  // const tutorialTitleFontSize = SCREEN_WIDTH * 0.0675
  const tutorialOkFontSize = SCREEN_WIDTH * 0.0675 * 0.625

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
    commentViewRef = useRef(),
    likedElementViewRef = useRef(),
    likedElementRef = useRef(),
    topRef = useAnimatedRef(),
    isScrolling = useRef(false) as MutableRefObject<boolean>,
    scrolled = useRef(false) as MutableRefObject<boolean>,
    nameViewHeight = useRef(0) as MutableRefObject<number>,
    likeSkipMatchAnimationRef = useRef(),
    likeAnimationRef = useRef(),
    matchAnimationRef = useRef()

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

  // useImperativeHandle(ref, () => ({
  const onMessageIconPress = () => {
    getSelectedComponentMeasurement(pic1ViewRef, 'image').then((v) => {
      hideCommentedElement()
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
    })
    // onImageLikePress(0)
  }
  // }))

  const getSelectedComponentMeasurement = (
    compoent: MutableRefObject<ReactElement>,
    type: 'image' | 'quote'
  ) => {
    // updateScrollYPosition && updateScrollYPosition()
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
    const images = user?.images?.filter((image) => !image.deleted)
    if (images && images[index]) {
      dispatch(
        updateSelectedElement({
          elementType: 'image',
          index,
          id: images[index].id,
        })
      )
      // onPressLike(images[index].id, 'image')
    }
  }

  const onQuoteLike = (index: number) => {
    if (userQuotesData && userQuotesData[index]) {
      dispatch(
        updateSelectedElement({
          elementType: 'quote',
          index,
          id: userQuotesData[index].id,
        })
      )
      // onPressLike(userQuotesData[index].id, 'quote')
    }
  }

  const imageUrls =
    user?.images
      ?.filter((image: TUserImage) => !image.deleted)
      .map((image) => getImageUrl(image)) || []

  const totalImage = user?.images
    ?.filter((image: TUserImage) => !image.deleted)
    ?.map((image: TUserImage) => image.visible === true)?.length

  const animateView1ImagePosition = useSharedValue(0)
  const animateView2ImagePosition = useSharedValue(0)
  const animateView3ImagePosition = useSharedValue(0)
  const animateView4ImagePosition = useSharedValue(0)
  const animateView5ImagePosition = useSharedValue(0)
  const animateView6ImagePosition = useSharedValue(0)
  const transformBtn = useSharedValue(1)
  const animateViewCommentedElementPosition = useSharedValue(0)
  const titleDisplay = useSharedValue(0)

  const titleMarginTop = useSharedValue(0)
  const titleZindex = useSharedValue(0)
  const titleStyle = useAnimatedStyle(() => {
    return {
      opacity: titleDisplay.value,
      zIndex: titleZindex.value,
      position: 'absolute',
      width: '91%',
      alignSelf: 'center',
      marginTop: titleMarginTop.value,
      backgroundColor: 'transparent',
      transform: [
        {
          scaleX: interpolate(titleDisplay.value, [0, 1], [1, 0.9]),
        },
      ],
    }
  })

  const commentOpacity = useSharedValue(0)
  const commentMarginTop = useSharedValue(SCREEN_HEIGHT / 2) // TODO: incomplete
  const commentZindex = useSharedValue(-1) // TODO: replace after comment
  const commentTranslateY = useSharedValue(0)

  const commentStyle = useAnimatedStyle(() => {
    return {
      opacity: commentOpacity.value,
      zIndex: commentZindex.value,
      position: 'absolute',
      justifyContent: 'center',
      alignSelf: 'center',
      marginTop: commentMarginTop.value,
      backgroundColor: 'transparent',
      transform: [
        {
          translateY: commentTranslateY.value,
        },
      ],
    }
  })
  const hideComment = () => {
    commentOpacity.value = withTiming(0, { duration: 1 })
    commentZindex.value = withTiming(-1, { duration: 1 })
    commentMarginTop.value = withTiming(SCREEN_HEIGHT / 2, { duration: 1 })
    commentTranslateY.value = withTiming(0, { duration: 1 })
  }
  const initAnimationVariables = () => {
    // TODO: init those sharedValue variables where first load does not works
  }
  useEffect(() => {
    initAnimationVariables()
    const subscribeShow = Keyboard.addListener('keyboardDidShow', (evt) => {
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
    const subscribeHide = Keyboard.addListener('keyboardWillHide', () => {
      commentTranslateY.value = withTiming(0, { duration: DURATION_C })
      commentViewRef?.current?.keyboardClose()
    })
    return () => {
      subscribeShow.remove()
      subscribeHide.remove()
    }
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
          0 - nameViewHeight.current //- SCROLL_VIEW_TOP
        ) -
        (user?.interested //&& (user?.liked_image_id || user?.liked_quote_id)
          ? +(hasCommentedElement ? SCREEN_WIDTH * 0.04 : 0)
          : 0)
      titleZindex.value = withTiming(Z_INDEX_OF_TITLE, {
        duration: DURATION_C,
      })
      titleMarginTop.value = withTiming(marginTop, { duration: 0 })
      titleDisplay.value = withTiming(1, { duration: DURATION_D })
    }
  }
  const commentEngine = (
    isOpen: boolean,
    component: SelectedComponent,
    hasLikedElementPressed = false
  ) => {
    if (isOpen) {
      const marginTopForComment =
        marginTopOfComment(component, 0) -
        (user?.interested
          ? (hasLikedElementPressed ? -10 : 10) - (SCREEN_WIDTH * 0.09) / 2
          : -5)
      commentMarginTop.value = withDelay(
        150,
        withTiming(marginTopForComment, {
          duration: DURATION_C,
        })
      )
      commentOpacity.value = withDelay(
        150,
        withTiming(1, { duration: DURATION_D })
      )
      // commentScale.value = withTiming(.9, { duration: 1 }, () => {
      //   commentOpacity.value = withTiming(1, { duration: DURATION_D })
      // })
    }
  }
  const showHideHeartIcon = (value: boolean) => {
    if (value) {
      heartButtonScale.value = withTiming(1, { duration: DURATION_D })
    } else {
      heartButtonScale.value = withTiming(0, { duration: DURATION_D })
    }
  }
  const animateToCenter = (
    component: SelectedComponent,
    { translateY, zIndex },
    callback,
    hasLikedElementPressed = false
  ) => {
    if (!translateY || !zIndex) {
      return
    }
    translateY.value = withTiming(calculate(component)?.animateTo(component), {
      duration: DURATION_B * 3,
    })
    // onAnimateStart && onAnimateStart()
    titleViewGroupOpacity.value = withTiming(0, { duration: 50 })
    animateMatchSkipCircleButton(-1)
    controlHeaderVisibility(0, DURATION_C)
    commentZindex.value = withTiming(Z_INDEX_OF_COMMENT, {
      duration: DURATION_D * 2,
    })
    showHideHeartIcon(false)
    // if (Platform.OS == 'android') {
    //   setIntenSity(ANDROID_INTENSITY_FOR_BLUR_VIEW)
    // }
    // setElementSelection(true)
    // setElementPosition(translateY)
    elementPosition = translateY
    // setElementZIndex(zIndex)
    elementZIndex = zIndex
    setShowTab && setShowTab(false)
    // setScrollEnabled && setScrollEnabled(false) TODO: jerky issue cause
    // width.value = withTiming(98, {duration: DURATION_B})

    commonStyleScale.value = withTiming(0.1, { duration: DURATION_D })
    commentTranslateY.value = withTiming(0, { duration: 0 }) // Reset comment position
    rootBlurViewOpacity.value = withTiming(1, { duration: DURATION_B })
    nameEngine(true, component)

    commentEngine(true, component, hasLikedElementPressed)
    zIndex.value = withTiming(Z_INDEX_ANIMATED_ELEMENT, {
      duration: DURATION_B,
    })
    callback && callback()
  }

  const showHideNonScrollTitle = (isEnable: boolean, duration = 100) => {
    const value = isEnable ? 1 : 0
    titleViewGroupOpacity.value = withTiming(value, { duration })
  }

  const onClose = (isSending = false, callback) => {
    if (!elementPosition || !elementZIndex) {
      return
    }

    const type = user?.interested ? 'match' : 'like'

    if (user?.interested) {
      showHideNonScrollTitle(true)
      likedElementRef?.current?.onClose()
    }

    if (isSending) {
      containerScale.value = withTiming(0, { duration: 250 })

      advanceToNextRecommendation(type)
      callback && callback()
      if (Platform.OS == 'android') {
        // setIntenSity(0)
      }

      return
    }
    if (user?.interested) {
      showCommentedElement()
    }
    if (scrolled.current) {
      controlHeaderVisibility(1, DURATION_C * 1.5)
    }

    commonStyleScale.value = withTiming(0, { duration: DURATION_C * 2 })
    commentZindex.value = withTiming(-1, { duration: 1 })
    titleDisplay.value = withTiming(0, { duration: DURATION_C })
    rootBlurViewOpacity.value = withTiming(0, { duration: DURATION_D })
    titleZindex.value = withTiming(0, { duration: DURATION_D })
    commentOpacity.value = withTiming(0, { duration: DURATION_D }, () => {
      // commentScale.value = withTiming(0, { duration: 1 })
    })
    // width.value = withTiming(100, {duration: DURATION_B})
    commentMarginTop.value = withTiming(SCREEN_HEIGHT / 2, {
      duration: DURATION_C,
    })

    elementPosition.value = withDelay(
      50,
      withTiming(0, { duration: DURATION_B * 2 }, () => {
        elementZIndex.value = withTiming(0, { duration: DURATION_D })
        titleViewGroupOpacity.value = withTiming(1, { duration: 300 })
      })
    )
    showHideHeartIcon(true)
    // setLikesDecisionVisible && setLikesDecisionVisible(false)
    setShowTab(true)
    animateMatchSkipCircleButton(1)
    if (Platform.OS == 'android') {
      // setIntenSity(0)
    }
  }

  const AnimatedBlurView = Animated.createAnimatedComponent(ExpoBlurView)
  const ChildBlurView = ({ children, style }) => (
    <AnimatedBlurView
      blurAmount={0}
      blurType="light"
      style={[dynamicCSS('marginVertical', 10), style]}>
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

  // useEffect(() => {
  //   if (!hideUserTitle) {
  //     titleViewGroupOpacity.value = withTiming(1, { duration: DURATION_D })
  //   } else {
  //     titleViewGroupOpacity.value = withTiming(0, { duration: DURATION_D })
  //   }
  // }, [hideUserTitle])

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

  useEffect(() => {
    if (from != 'discover') return
    if (isEmpty && isDiscoverEmptyScreenVisible.value == 0) {
      discoverEmptyScreenZIndex.value = 1
      isDiscoverEmptyScreenVisible.value = withTiming(1, { duration: 300 })
    } else if (isEmpty == false && isDiscoverEmptyScreenVisible.value == 1) {
      isDiscoverEmptyScreenVisible.value = withTiming(0, { duration: 300 })
      discoverEmptyScreenZIndex.value = -1
    }
  }, [isEmpty])

  const titleViewGroupOpacity = useSharedValue(1)

  // flexDirection: 'row',
  // paddingHorizontal: 3,
  // marginTop: SCREEN_HEIGHT * 0.05,
  // justifyContent: 'space-between',
  const titleViewGroup = useAnimatedStyle(() => {
    return {
      opacity: interpolate(titleViewGroupOpacity.value, [0, 1], [0, 1]),
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingHorizontal: 22,
      zIndex: interpolate(titleViewGroupOpacity.value, [0, 1], [-1, 1]),
      width: SCREEN_WIDTH,
    }
  })

  const renderNonScrolledTitle = () => {
    if (isMatchDecision) {
      return (
        <Animated.View style={styles.titleMatchView}>
          <Text style={styles.matchDecisionName}>{user?.first_name || ''}</Text>
          <TouchableOpacity
            style={Platform.OS == 'android' ? dynamicCSS('marginTop', -5) : {}}
            onPress={showActionSheet}>
            <ReportIcon source={DotIcon} />
          </TouchableOpacity>
        </Animated.View>
      )
    } else {
      return (
        <>
          <Text style={styles.name}>{user?.first_name || ''}</Text>
          <TouchableOpacity
            hitSlop={{ top: 15, bottom: 15, left: 15, right: 15 }}
            style={dynamicCSS('alignSelf', 'center')}
            onPress={showActionSheet}>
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
    borderRadius: IS_IOS ? 15 : 30,
    paddingHorizontal: IS_IOS ? 15 : 35,
  }))
  useOnceCall(() => {
    if (!authUser?.tutorial_watched && from == 'discover') {
      setTimeout(() => {
        isExpandingTutorial.value = withTiming(1, { duration: 500 })
      }, 1000)
    }
  }, !!authUser)
  const heartButtonScale = useSharedValue(1)
  const heartButtonStyle = useAnimatedStyle(() => ({
    borderWidth: 5,
    borderRadius: 33,
    borderColor: palette.transparent,
    position: 'absolute',
    right: 7,
    bottom: 15,
    zIndex: 1000,
    transform: [
      {
        scale: interpolate(heartButtonScale.value, [0, 1], [0, 1]),
      },
    ],
  }))
  // const [intenSityState, setIntenSity] = useState<number>(0)

  // Commented Element block ---
  const commentedElementSharedValue = useSharedValue(1)
  const commentedElementZIndex = useSharedValue(0)

  const commentedElementStyle = useAnimatedStyle(() => ({
    opacity: interpolate(commentedElementSharedValue.value, [0, 1], [0, 1]),
    marginBottom: interpolate(
      animateViewCommentedElementPosition.value,
      [0, 1],
      [25, 0]
    ),
    zIndex: commentedElementZIndex.value,
    transform: [
      {
        translateY: animateViewCommentedElementPosition.value,
      },
      {
        scale: interpolate(commonStyleScale.value, [0, 1], [1, 0]),
      },
    ],
    position: 'absolute',
    // minHeight: interpolate(commentedElementZIndex.value, [0,1], [ELEMENT_INITIAL_HEIGHT, WIDTH_HEIGHT_ELEMENT])
  }))
  const hideCommentedElement = () => {
    commentedElementSharedValue.value = withTiming(0, { duration: 100 })
  }
  const showCommentedElement = () => {
    commentedElementSharedValue.value = withTiming(1, { duration: 100 })
  }
  // End of  Commented Element block ---
  const renderCommentedElement = () => {
    return (
      <>
        {user?.interested ? (
          <>
            <Animated.View style={styles.likedElementView}></Animated.View>
            <ChildBlurView style={commentedElementStyle}>
              <Box
                style={dynamicCSS(
                  'height',
                  SCROLL_VIEW_TOP_IN_DISCOVER_FOR_INTERESTED_USER
                )}></Box>
              <Animated.View ref={likedElementViewRef}>
                <CommentedElement
                  // setLoading={setLoading}
                  ref={likedElementRef}
                  comment={user?.comment || ''}
                  onExtend={(callback) => {
                    // commentedElementHeight.value = withTiming(WIDTH_HEIGHT_ELEMENT, {duration: 200})
                    // titleViewGroupOpacity.value = withTiming(0, { duration: DURATION_D })
                    showHideNonScrollTitle(false)

                    const makeItCenter = () => {
                      getSelectedComponentMeasurement(
                        likedElementViewRef,
                        !user?.liked_image_id && !user?.liked_quote_id
                          ? 'image'
                          : user?.liked_image_id
                          ? 'image'
                          : 'quote'
                      ).then((v) => {
                        const adjustedElement = {
                          ...v,
                          height: WIDTH_HEIGHT_ELEMENT,
                        }
                        animateToCenter(
                          adjustedElement as SelectedComponent,
                          {
                            translateY: animateViewCommentedElementPosition,
                            zIndex: commentedElementZIndex,
                          },
                          () => {
                            commentedElementZIndex.value = withTiming(100, {
                              duration: DURATION_D,
                            })
                          },
                          true
                        )
                        callback()
                      })
                    }
                    // commentedElementZIndex.value = withTiming(20000, {duration: 10})
                    // runOnJS(makeItCenter)()
                    makeItCenter()
                  }}
                  recommend_user={user}
                />
              </Animated.View>
            </ChildBlurView>
          </>
        ) : (
          <></>
        )}
      </>
    )
  }
  const renderComment = () => {
    return (
      <AnimatedBlurView
        ref={commentAnimateViewRef}
        blurAmount={20}
        style={commentStyle}
        blurType="light"
        intensity={0}
        // blurReductionFactor={0}
      >
        {
          <Comment
            hasSuperLikeFunc={!user?.interested}
            ref={commentViewRef}
            close={onClose}
            friend={user}
            from={from}
            mutateUpsertGrade={(v) => {
              onClose(true, () => {
                mutateUpsertGrade(v) // TODO: enable once edit done
              })
            }}
            remainingSuperLikes={remainingSuperLikes}
            isMatch={user?.interested}
            sendLike={sendLike}
            setSendSuperLikeAnimation={setSendSuperLikeAnimation}
            isOutOfLikes={isOutOfLikes}
            isSubscribe={isSubscribe}
          />
        }
      </AnimatedBlurView>
    )
  }

  const renderFullScreenBlur = () => {
    return (
      <AnimatedBlurView
        tint={'light'}
        intensity={Platform.OS == 'ios' ? 100 : ANDROID_INTENSITY_FOR_BLUR_VIEW} // Note: Do not change value of iOS
        reducedTransparencyFallbackColor={palette.black}
        blurType="thickMaterialLight"
        blurAmount={40}
        blurRadius={2}
        blurReductionFactor={2} //default 4, only work on android
        style={[
          StyleSheet.absoluteFill,
          styles.marginHorizontal20,
          rootBlurViewStyle,
          {
            marginTop: -(user?.interested
              ? SCROLL_VIEW_TOP_IN_DISCOVER_FOR_INTERESTED_USER
              : SCROLL_VIEW_TOP_DISCOVER),
          },
          // dynamicCSS('backgroundColor', palette.grey2),
          // {position: 'absolute'}
        ]}
      />
    )
  }

  const controlBottomMenuBar = (shouldVisible: boolean) => {
    if (from == 'discover' || from == 'likes') {
      setShowTab(shouldVisible)
    }
  }
  const scrollHandler = useScrollViewOffset(topRef)
  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const scrollSensitivity = 4 / 3
    const offset = e?.nativeEvent?.contentOffset?.y / scrollSensitivity
    const scrolledPercent = (offset * 100) / SCREEN_HEIGHT

    const SCALE = user?.interested //&& (user?.liked_image_id || user?.liked_quote_id)
      ? 10
      : 4

    if (scrolledPercent > SCALE && !scrolled?.current) {
      scrolled.current = true
      controlHeaderVisibility(1, 300)
    } else if (scrolledPercent < SCALE) {
      scrolled.current = false

      controlHeaderVisibility(0, 300)
    }

    const isScrollDown = prevOffset && offset > 0 && prevOffset < offset
    prevOffset = offset
    if (TEMP_VALUE_IS_SCROLL_DOWN != isScrollDown) {
      controlBottomMenuBar(!isScrollDown)
      const value = !isScrollDown ? 1 : 0
      animateMatchSkipCircleButton(value)
    }

    TEMP_VALUE_IS_SCROLL_DOWN = isScrollDown
  }

  const animateMatchSkipCircleButton = (v: number) => {
    transformBtn.value = withTiming(v, { duration: 300 })
  }
  const roundButtonStyle = useAnimatedStyle(() => ({
    transform: [
      {
        translateY: interpolate(transformBtn.value, [0, 1], [90, 0]),
      },
    ],
    opacity: interpolate(transformBtn.value, [-1, 0, 1], [0, 1, 1]),
    zIndex: 2,
  }))
  const shiftTop = () => {
    topRef?.current?.scrollTo({ x: 0, y: 0, animated: true })
  }

  const advanceToNextRecommendation = (type: 'match' | 'like' | 'dislike') => {
    if (type == 'like') {
      likeAnimationRef?.current?.onLikeAction(shiftTop)
    } else if (type == 'match') {
      matchAnimationRef?.current?.onMatchAnimation(shiftTop)
    } else if (type == 'dislike') {
      likeSkipMatchAnimationRef?.current?.onSkipAction(shiftTop)
    }
  }
  const resetCenteredElement = () => {
    containerScale.value = withTiming(1, { duration: 1 }, () => {
      commonStyleScale.value = withTiming(0, { duration: 1 }, () => {
        discoverContentTranslateY.value = withTiming(1, { duration: 1 }, () => {
          discoverContentTranslateY.value = withDelay(
            100,
            withTiming(0, { duration: 400 }, () => {
              runOnJS(setShowTab)(true)
              runOnJS(animateMatchSkipCircleButton)(1)
            })
          )
        })

        titleDisplay.value = withTiming(0, { duration: 1 })
        runOnJS(hideComment)()
        rootBlurViewOpacity.value = withTiming(0, { duration: 1 })
        elementPosition.value = withTiming(0, { duration: 1 }, () => {
          elementZIndex.value = withTiming(0, { duration: 1 })
          titleViewGroupOpacity.value = withTiming(1, { duration: 300 })
        })
      })
    })

    showHideHeartIcon(true)
    if (user?.interested) {
      showCommentedElement()
    }
    setTimeout(() => {
      if (scrolled.current) {
        controlHeaderVisibility(1, DURATION_C * 1.5)
      }
    }, 500)
  }

  const handleDislike = async () => {
    advanceToNextRecommendation('dislike')
    controlHeaderVisibility(0, DURATION_C)
    await mutateUpsertGrade({
      recipient_user_id: user?.id,
      liked: false,
      source: from,
    })
  }

  const renderCircleFloatingButtons = () => {
    return (
      <Animated.View style={roundButtonStyle}>
        <Animated.View
          style={[
            styles.roundButtonContainer,
            user?.interested ? styles.width100 : {},
          ]}>
          <RoundButton
            image={DislikeIcon}
            size={25}
            imageSize={25}
            shadowBackground
            onPress={() => {
              handleDislike()
            }}
          />
          {user?.interested ? (
            <RoundButton
              image={MessageIconRegular}
              size={25}
              imageSize={30}
              shadowBackground
              padding={14}
              onPress={() => {
                // if (recommendedUser.interested) {
                //   elementWithCommentsWrapperRef?.current?.hide()
                // }

                if (isScrolling?.current) {
                  topRef.current?.scrollTo({
                    y: scrollHandler.value,
                    animated: true,
                  })
                  return
                }
                // setContentScrollY(scrollY?.current)
                user?.images?.length && onMessageIconPress()
                animateMatchSkipCircleButton(-1)
              }}
            />
          ) : (
            <></>
          )}
        </Animated.View>
      </Animated.View>
    )
  }

  const renderSkipAnimation = () => {
    return (
      <LikeSkipMatchAnimation
        // rootOpacityChange={rootOpacityChange}
        animateNextProfile={animateNextProfile}
        nextRecommendation={nextRecommendation}
        type="LIKE"
        ref={likeSkipMatchAnimationRef}
      />
    )
  }
  const renderLikeAnimation = () => {
    return (
      <LikeAnimation
        resetCenteredElement={resetCenteredElement}
        nextRecommendation={nextRecommendation}
        ref={likeAnimationRef}
      />
    )
  }

  const renderMatchAnimation = () => {
    return (
      <MatchAnimation
        resetCenteredElement={resetCenteredElement}
        nextRecommendation={nextRecommendation}
        ref={matchAnimationRef}
      />
    )
  }

  // const renderEmptyStateForDiscover = ()=> {
  //   return(
  //     <Animated.View style={{height: SCREEN_HEIGHT }}>
  //     <DiscoverEmptyState
  //       isLocationEnabled={true}
  //       onPreferencePopup={() => {}}
  //     />
  //     </Animated.View>
  //   )
  // }

  const animateNextProfile = (
    value: number,
    duration: number,
    callBack: { shouldCallNextRecommendation?: boolean }
  ) => {
    if (callBack?.shouldCallNextRecommendation) {
      discoverContentTranslateY.value = withTiming(value, { duration }, () => {
        // runOnJS(nextRecommendation)()
      })
      return
    }
    discoverContentTranslateY.value = withTiming(value, { duration })
    discoverContentTranslateY.value = withDelay(
      500,
      withTiming(0, { duration: 500 })
    ) // 400, 400
  }

  const discoverContentTranslateY = useSharedValue(0)
  // const discoverContentOpacity = useSharedValue(1)
  const discoverContentStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {
          translateY: interpolate(
            discoverContentTranslateY.value,
            [0, 1],
            [0, SCREEN_HEIGHT * 0.25]
          ),
        },
      ],
      // opacity: interpolate(discoverContentOpacity.value, [1, 0], [1, 0]),
      // marginTop: margin_top,
    }
  })

  // const containerOpacity = useSharedValue(1)
  const containerScale = useSharedValue(1)
  const containerStyle = useAnimatedStyle(() => {
    return {
      marginTop: interpolate(containerScale.value, [0, 1], [-250, 0]),
      opacity: interpolate(containerScale.value, [0, 1], [0.4, 1]),
      transform: [
        {
          scale: interpolate(containerScale.value, [0, 1], [0, 1]),
        },
      ],
      zIndex: 1,
    }
  }, [containerScale.value])
  const renderPromptsLoader = () => {
    return <></>
  }
  const isDiscoverEmptyScreenVisible = useSharedValue(0)
  const discoverEmptyScreenZIndex = useSharedValue(-1)
  const discoverEmptyScreenStyle = useAnimatedStyle(() => {
    return {
      opacity: isDiscoverEmptyScreenVisible.value,
      transform: [
        {
          scale: interpolate(discoverEmptyScreenZIndex.value, [-1, 1], [0, 1]),
        },
      ],
      zIndex: interpolate(
        discoverEmptyScreenZIndex.value,
        [-1, 1],
        [-100, 100]
      ),
      position: 'absolute',
      width: SCREEN_WIDTH,
      height: SCREEN_HEIGHT,
      backgroundColor: 'white',
    }
  }, [discoverEmptyScreenZIndex.value])
  const renderDiscoverEmptyScreen = () => {
    return (
      <Animated.View style={discoverEmptyScreenStyle}>
        {isEmpty && renderComponent ? renderComponent() : <></>}
      </Animated.View>
    )
  }
  const is_from_discover_or_likes = from == 'discover' || from == 'likes'
  const padding_bottom = is_from_discover_or_likes
    ? SCREEN_HEIGHT * 0.1
    : from == 'message'
    ? SCREEN_HEIGHT * 0.09
    : SCREEN_HEIGHT * 0.19

  return (
    <>
      <Animated.View style={containerStyle}>
        {
          <DynamicGradientView from={from}>
            <Animated.ScrollView
              style={discoverContentStyle}
              contentContainerStyle={{
                ...dynamicCSS('alignItems', 'center'),
                paddingBottom: padding_bottom,
              }}
              showsVerticalScrollIndicator={false}
              scrollEventThrottle={20}
              onScroll={onScroll}
              onMomentumScrollEnd={() => {
                if (isScrolling?.current) {
                  isScrolling.current = false
                }
              }}
              onMomentumScrollBegin={() => (isScrolling.current = true)}
              // scrollEnabled={isScrollEnabled}
              keyboardDismissMode={'interactive'}
              ref={topRef}>
              {is_from_discover_or_likes ? (
                <Box
                  height={
                    user?.interested
                      ? SCROLL_VIEW_TOP_IN_DISCOVER_FOR_INTERESTED_USER
                      : SCROLL_VIEW_TOP_DISCOVER
                  }></Box>
              ) : (
                <></>
              )}
              {renderFullScreenBlur()}

              {renderCommentedElement()}
              {user && is_from_discover_or_likes ? ( // Non scrolled title
                <Animated.View
                  onLayout={(event) => {
                    if (event?.nativeEvent?.layout?.height) {
                      // setNameViewHeight(event?.nativeEvent?.layout?.height)
                      nameViewHeight.current =
                        event?.nativeEvent?.layout?.height
                    }
                  }}
                  style={[
                    titleViewGroup,
                    dynamicCSS(
                      'marginTop',
                      user?.interested &&
                        user?.comment &&
                        user?.comment?.length > 15
                        ? 20
                        : 0
                    ),
                  ]}>
                  {renderNonScrolledTitle()}
                </Animated.View>
              ) : (
                <></>
              )}

              {isArrayValidAndIndexInBounds(imageUrls, 0) ? (
                <ChildBlurView style={image1Style}>
                  <Animated.View ref={pic1ViewRef} collapsable={false}>
                    <PhotoCard
                      hasImageLoader={true}
                      onLoadEnd={() =>
                        dispatch(updateImageLoader({ key: '0', value: false }))
                      }
                      imageUrl={imageUrls[0]}
                    />
                    {
                      <Animated.View>
                        <Animated.View style={tutorialStyle}>
                          <RestyleText
                            style={dynamicCSS('marginTop', '5%')}
                            fontFamily={
                              IS_IOS
                                ? typography.sourceSerif4
                                : typography['SourceSerif4_18pt-SemiBold']
                            }
                            fontSize={IS_TINY_SCREEN ? 24 : 26}
                            letterSpacing={-0.7}
                            fontWeight={IS_IOS ? '600' : '600'}>
                            {translate('discover.seeSomeYouAre') || ''}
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
                              fontFamily={typography['poppins-semibold']}
                              fontSize={tutorialOkFontSize}
                              color="primary"
                              paddingHorizontal={'ten'}>
                              {translate('discover.okGotIt') || ''}
                            </RestyleText>
                          </ReStyleButtonContainer>
                        </Animated.View>
                        <Animated.View style={heartButtonStyle}>
                          <HeartButton
                            hide={hideLikeButton}
                            userId={user?.id}
                            onPressed={() => {
                              try {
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
                              } catch (error) {
                                captureException('Error in like ', error)
                              }
                            }}
                            // disabled={isOutOfLikes}
                          />
                        </Animated.View>
                      </Animated.View>
                    }
                  </Animated.View>
                </ChildBlurView>
              ) : (
                <></>
              )}

              {
                <ChildBlurView style={prompt1Style}>
                  <Animated.View ref={quote1ViewRef} collapsable={false}>
                    {isArrayValidAndIndexInBounds(userQuotes, 0) ? (
                      <ProfileAnswerCard
                        source={'discover'}
                        question={getNestedProperty(
                          userQuotes[0],
                          'prompt.text',
                          ''
                        )}
                        answer={getNestedProperty(userQuotes[0], 'quote', '')}
                      />
                    ) : (
                      renderPromptsLoader()
                    )}
                    <Animated.View style={heartButtonStyle}>
                      <HeartButton
                        hide={hideLikeButton}
                        userId={user?.id}
                        onPressed={() => {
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
                                  {
                                    duration: DURATION_D,
                                  }
                                )
                              }
                            )
                          )
                          onQuoteLike(0)
                        }}
                        // disabled={isOutOfLikes}
                      />
                    </Animated.View>
                  </Animated.View>
                </ChildBlurView>
              }

              {user &&
              (user?.age ||
                user?.location ||
                user?.company ||
                user?.occupation ||
                user?.education) ? (
                <View>
                  <ProfileDetailsCard user={user} />
                </View>
              ) : (
                <></>
              )}

              {isArrayValidAndIndexInBounds(imageUrls, 1) ? (
                <>
                  <ChildBlurView style={image2Style}>
                    <Animated.View ref={pic2ViewRef} collapsable={false}>
                      <PhotoCard
                        onLoadEnd={() =>
                          dispatch(
                            updateImageLoader({ key: '1', value: false })
                          )
                        }
                        imageUrl={imageUrls[1]}
                      />
                      <Animated.View style={heartButtonStyle}>
                        <HeartButton
                          hide={hideLikeButton}
                          userId={user?.id}
                          onPressed={() => {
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
                          // disabled={isOutOfLikes}
                        />
                      </Animated.View>
                    </Animated.View>
                  </ChildBlurView>
                </>
              ) : (
                <></>
              )}

              {user && totalImage && totalImage < 5 ? (
                <ChildBlurView style={prompt2Style}>
                  <Animated.View ref={quote2ViewRef} collapsable={false}>
                    {isArrayValidAndIndexInBounds(userQuotes, 1) ? (
                      <ProfileAnswerCard
                        source={'discover'}
                        question={getNestedProperty(
                          userQuotes[1],
                          'prompt.text',
                          ''
                        )}
                        answer={getNestedProperty(userQuotes[1], 'quote', '')}
                      />
                    ) : (
                      renderPromptsLoader()
                    )}

                    <Animated.View style={heartButtonStyle}>
                      <HeartButton
                        hide={hideLikeButton}
                        userId={user?.id}
                        onPressed={() => {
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
                                  {
                                    duration: DURATION_D,
                                  }
                                )
                              }
                            )
                          )
                          onQuoteLike(1)
                        }}
                        // disabled={isOutOfLikes}
                      />
                    </Animated.View>
                  </Animated.View>
                </ChildBlurView>
              ) : (
                <></>
              )}

              {isArrayValidAndIndexInBounds(imageUrls, 2) ? (
                <ChildBlurView style={image3Style}>
                  <Animated.View ref={pic3ViewRef} collapsable={false}>
                    <PhotoCard
                      onLoadEnd={() =>
                        dispatch(updateImageLoader({ key: '2', value: false }))
                      }
                      imageUrl={imageUrls[2]}
                    />
                    <Animated.View style={heartButtonStyle}>
                      <HeartButton
                        hide={hideLikeButton}
                        userId={user?.id}
                        onPressed={() => {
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
                        // disabled={isOutOfLikes}
                      />
                    </Animated.View>
                  </Animated.View>
                </ChildBlurView>
              ) : (
                <></>
              )}

              {user && totalImage && totalImage >= 5 ? (
                <ChildBlurView style={prompt2Style}>
                  <Animated.View ref={quote2ViewRef} collapsable={false}>
                    {isArrayValidAndIndexInBounds(userQuotes, 1) ? (
                      <ProfileAnswerCard
                        source={'discover'}
                        question={getNestedProperty(
                          userQuotes[1],
                          'prompt.text',
                          ''
                        )}
                        answer={getNestedProperty(userQuotes[1], 'quote', '')}
                      />
                    ) : (
                      renderPromptsLoader()
                    )}
                    <Animated.View style={heartButtonStyle}>
                      <HeartButton
                        hide={hideLikeButton}
                        userId={user?.id}
                        onPressed={() => {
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
                                  {
                                    duration: DURATION_D,
                                  }
                                )
                              }
                            )
                          )
                          onQuoteLike(1)
                        }}
                        // disabled={isOutOfLikes}
                      />
                    </Animated.View>
                  </Animated.View>
                </ChildBlurView>
              ) : (
                <></>
              )}

              {user && totalImage && totalImage < 5 ? (
                <ChildBlurView style={prompt3Style}>
                  <Animated.View ref={quote3ViewRef} collapsable={false}>
                    {isArrayValidAndIndexInBounds(userQuotes, 2) ? (
                      <ProfileAnswerCard
                        source={'discover'}
                        question={getNestedProperty(
                          userQuotes[2],
                          'prompt.text',
                          ''
                        )}
                        answer={getNestedProperty(userQuotes[2], 'quote', '')}
                      />
                    ) : (
                      renderPromptsLoader()
                    )}
                    <Animated.View style={heartButtonStyle}>
                      <HeartButton
                        hide={hideLikeButton}
                        userId={user?.id}
                        onPressed={() => {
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
                                  {
                                    duration: DURATION_D,
                                  }
                                )
                              }
                            )
                          )
                          onQuoteLike(2)
                        }}
                        // disabled={isOutOfLikes}
                      />
                    </Animated.View>
                  </Animated.View>
                </ChildBlurView>
              ) : (
                <></>
              )}

              {imageUrls[3] ? (
                <ChildBlurView style={image4Style}>
                  <Animated.View ref={pic4ViewRef} collapsable={false}>
                    <PhotoCard imageUrl={imageUrls[3]} />
                    <Animated.View style={heartButtonStyle}>
                      <HeartButton
                        hide={hideLikeButton}
                        userId={user?.id}
                        onPressed={() => {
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
                        // disabled={isOutOfLikes}
                      />
                    </Animated.View>
                  </Animated.View>
                </ChildBlurView>
              ) : (
                <></>
              )}

              {user && totalImage && totalImage >= 5 ? (
                <ChildBlurView style={prompt3Style}>
                  <Animated.View ref={quote3ViewRef} collapsable={false}>
                    {isArrayValidAndIndexInBounds(userQuotes, 2) ? (
                      <ProfileAnswerCard
                        source={'discover'}
                        question={getNestedProperty(
                          userQuotes[2],
                          'prompt.text',
                          ''
                        )}
                        answer={getNestedProperty(userQuotes[2], 'quote', '')}
                      />
                    ) : (
                      renderPromptsLoader()
                    )}
                    <Animated.View style={heartButtonStyle}>
                      <HeartButton
                        hide={hideLikeButton}
                        userId={user?.id}
                        onPressed={() => {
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
                                  {
                                    duration: DURATION_D,
                                  }
                                )
                              }
                            )
                          )
                          onQuoteLike(2)
                        }}
                        // disabled={isOutOfLikes}s
                      />
                    </Animated.View>
                  </Animated.View>
                </ChildBlurView>
              ) : (
                <></>
              )}

              {imageUrls[4] ? (
                <ChildBlurView style={image5Style}>
                  <Animated.View ref={pic5ViewRef} collapsable={false}>
                    <PhotoCard imageUrl={imageUrls[4]} />
                    <Animated.View style={heartButtonStyle}>
                      <HeartButton
                        hide={hideLikeButton}
                        userId={user?.id}
                        onPressed={() => {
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
                    </Animated.View>
                  </Animated.View>
                </ChildBlurView>
              ) : (
                <></>
              )}

              {imageUrls[5] ? (
                <ChildBlurView style={image6Style}>
                  <Animated.View ref={pic6ViewRef} collapsable={false}>
                    <PhotoCard imageUrl={imageUrls[5]} />
                    <Animated.View style={heartButtonStyle}>
                      <HeartButton
                        hide={hideLikeButton}
                        userId={user?.id}
                        onPressed={() => {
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
                        // disabled={isOutOfLikes}
                      />
                    </Animated.View>
                  </Animated.View>
                </ChildBlurView>
              ) : (
                <></>
              )}
            </Animated.ScrollView>
          </DynamicGradientView>
        }

        {!isEmpty && renderTitleAnimation()}
        {!isEmpty && renderComment()}
        {renderDiscoverEmptyScreen()}
      </Animated.View>
      {renderSkipAnimation()}
      {renderLikeAnimation()}
      {renderMatchAnimation()}

      {!isEmpty && is_from_discover_or_likes && renderCircleFloatingButtons()}
    </>
  )
}

export default DiscoverProfile = memo(Component, (preProps, newProps) => {
  if (preProps?.user?.images?.length != newProps?.user?.images?.length) {
    return false
  } else if (preProps?.user?.id != newProps?.user?.id) {
    return false
  } else {
    return true
  }
})

export const styles = StyleSheet.create({
  container: {
    padding: 0,
    margin: 0,
  },
  matchDecisionName: {
    fontSize: 26,
    fontFamily: typography['poppins-semibold'],
  },
  name: {
    fontSize: 28,
    fontFamily: typography['poppins-semibold'],
    marginTop: SCREEN_HEIGHT * 0.005,
  },
  marginHorizontal20: { marginLeft: -20, marginRight: -20 },
  dividerStyle: {
    height: 0.6,
    width: '100%',
    backgroundColor: palette.gradientGray3,
    marginVertical: 20,
    alignSelf: 'center',
  },
  roundButtonContainer: {
    bottom: MARGIN_BOTTOM_OF_BOTTOM_NAV,
    position: 'absolute',
    justifyContent: 'space-between',
    flexDirection: 'row',
    paddingHorizontal: 20,
  },
  width100: { width: '100%' },
  titleMatchView: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    width: SCREEN_WIDTH * 0.885,
    alignItems: 'center',
    // width: SCREEN_WIDTH * 0.9,
  },
  likedElementView: {
    height: ELEMENT_INITIAL_HEIGHT + 40,
    backgroundColor: palette.transparent,
    flexDirection: 'column',
    justifyContent: 'center',
  },
})
