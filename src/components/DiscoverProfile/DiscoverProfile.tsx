import React, { forwardRef, useImperativeHandle, useRef, useState } from 'react'
import { useEffect } from 'react'
import { View, Text, Platform, StyleSheet, Pressable, TouchableOpacity, Keyboard } from 'react-native'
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
import { AppDispatch, RootState } from '../../store'
import { useDispatch } from 'react-redux'
import {
  updateFriendQuotes,
  updateMeasurement,
  updateSelectedElement,
} from '../../store/likes'
import Animated, { Extrapolation, interpolate, interpolateColor, interpolateSharableColor, runOnJS, useAnimatedStyle, useSharedValue, withDelay, withTiming } from 'react-native-reanimated'
import { useAnimationUtilities } from '../../hooks/use-animation-utilities/useAnimationUtilities'
import { BlurView } from '@react-native-community/blur'
import { SelectedComponent } from '../../hooks/use-animation-utilities/TAnimationsUtilities'
import { TitleBar } from '../../screens/LikesDecision/component/TitleBar'
import { DURATION_A, DURATION_B, DURATION_C, DURATION_D, NAME_HEIGHT, SCROLL_VIEW_TOP, Z_INDEX_OF_COMMENT, Z_INDEX_OF_IMAGE, Z_INDEX_OF_TITLE, contentScrollY } from '../../constants/animation'
import { Comment } from './component/Comment'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants'
import { DiscoverPreference, ReportIcon } from '../../screens/Discover/Discover.styled'
import DotIcon from '../../assets/icons/elipses.png'

let isElementSelected = false
const setElementSelection = (v: boolean) => {
  isElementSelected = v
}

let component = null
const setComponent = (v: any) => component = v

const DiscoverProfile = forwardRef(
  (
    {
      user,
      onPressLike,
      hideUserTitle,
      isOutOfLikes,
      hideLikeButton,
      headerHeight,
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
      isScrolling
    }: DiscoverProfileProps,
    ref
  ) => {
    const { user: authUser } = useSelector((state: RootState) => state.auth)
    const { selectedElement } = useSelector((state: RootState) => state.likes)
    
    // const [scrollY, setScollY] = useState<number>(0)
    const [isMatch, setMatch] = useState<boolean>(false)
    const { data: userQuotesData } = useQuery<TUserQuote[], Error>(
      ['UserQuotes', user.id],
      () => getUserQuotes(user.id)
    )

    const { calculate, marginTopOfTitle, marginTopOfComment } = useAnimationUtilities({ component: { width: 0, height: 0 } })
    const userQuotes = userQuotesData || []
    const dispatch = useDispatch<AppDispatch>()
    const [icon, setIcon] = useState<'clap' | 'heart'>()
    const [nameViewHeight, setNameViewHeight] = useState<number>(0)
    const [elementPosition, setElementPosition] = useState<any>(null)
    const [elementZIndex, setElementZIndex] = useState<any>(null)
    // const [isElementSelected, setElementSelection] = useState<boolean>(false);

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

    useImperativeHandle(ref, () => ({
      onScrollParent(scrollY: number) {
        // setScollY(scrollY)
      },
      onMessageIconPress(){
        setMatch(true)
        getSelectedComponentMeasurement(pic1ViewRef, 'image').then(v => animateToCenter(v as SelectedComponent,
          {
            translateY: animateView1ImagePosition, zIndex: zIndexOfImage1,
          }, () => {
            zIndexOfImage1.value = withTiming(Z_INDEX_OF_IMAGE, { duration: DURATION_D })
          }))
        onImageLikePress(0)
      }
    }))

    const getSelectedComponentMeasurement = (compoent: { current: any }, type: 'image' | 'quote') => {
      return new Promise((resolve) => {
        if (compoent?.current) {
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
        display: titleDisplay.value < .1 ? 'none' : 'flex',
        opacity: 1,
        zIndex: titleZindex.value,
        position: 'absolute',
        width: '100%',
        alignSelf: 'center',
        marginTop: titleMarginTop.value,
        backgroundColor: 'transparent'
      }
    }
    )
    const commentDisplay = useSharedValue(0)
    const commentOpacity = useSharedValue(1)
    const commentMarginTop = useSharedValue(0)
    const commentZindex = useSharedValue(0)
    const commentTranslateY = useSharedValue(0)
    const commentStyle = useAnimatedStyle(() => {
      return {
        display: commentDisplay.value < .1 ? 'none' : 'flex',
        opacity: commentOpacity.value,
        zIndex: commentZindex.value,
        position: 'absolute',
        // backgroundColor:'green',
        justifyContent: 'center',
        // alignSelf:'center',
        marginTop: commentMarginTop.value,
        width: '100%',
        backgroundColor: 'transparent',
        transform: [{
          translateY: commentTranslateY.value
        }]
      }
    }
    )
    useEffect(() => {
      Keyboard.addListener('keyboardDidShow', (evt) => {
        commentAnimateViewRef?.current?.measure((fx, fy, width, height, px, py) => {
          const overLap = py-evt?.endCoordinates?.screenY
          const overlapWithCommentBox = 60+overLap
          commentTranslateY.value = withTiming(-overlapWithCommentBox, {duration: DURATION_B})
          commentViewRef?.current?.keyboardOpen()
        })
      })
      Keyboard.addListener('keyboardWillHide', () => {
        commentTranslateY.value = withTiming(0, {duration: DURATION_C})
        commentViewRef?.current?.keyboardClose()
      })
    }, [])

    const rootBlurViewOpacity = useSharedValue(0)
    const rootBlurViewStyle = useAnimatedStyle(() => {
      return {
        opacity: rootBlurViewOpacity.value,
        zIndex: 1,
      }
    })

    const nameEngine = (isOpen: boolean, component: SelectedComponent,) => {
      if (isOpen) {
        const marginTop = marginTopOfTitle(component, contentScrollY - nameViewHeight - SCROLL_VIEW_TOP)
        titleZindex.value = withTiming(Z_INDEX_OF_TITLE, { duration: DURATION_C })
        titleMarginTop.value = marginTop
        titleDisplay.value = withTiming(1, { duration: DURATION_C })
      }
    }
    const commentEngine = (isOpen: boolean, component: SelectedComponent) => {
      if (isOpen) {
        
        
          const marginTopForComment = marginTopOfComment(component, contentScrollY-SCROLL_VIEW_TOP)
        commentMarginTop.value = withTiming(marginTopForComment, { duration: DURATION_C }, () => {})
        commentZindex.value = withTiming(Z_INDEX_OF_COMMENT, { duration: DURATION_D })
        commentDisplay.value = withTiming(1, { duration: DURATION_D })
        commentOpacity.value = withTiming(1, { duration: DURATION_D })
        console.log('component',component, marginTopForComment)
        console.log(commentZindex)
        console.log(commentDisplay)

      }
    }
    // if scroll (header changed),
    // minimized header
    // else 
    // blur main bg and animate the title  
    const animateToCenter = (component: SelectedComponent, { translateY, zIndex }, callback) => {
      if (!translateY || !zIndex) {
        return
      }
      setComponent(component)
      // commentTranslateY.value = withTiming(0, {duration: 0}) // Reset comment position
      // rootBlurViewOpacity.value = withTiming(1, { duration: DURATION_B })
      // nameEngine(true, component)
      // setTimeout(() => {
      //   commentEngine(true, component)
      // }, DURATION_B);
      // translateY.value = withTiming(calculate(component)?.animateTo(component), { duration: hideUserTitle ? DURATION_D : DURATION_D*1.5 }, ()=> {
      //   // runOnJS(commentEngine)(true, component)
      // });
      setElementSelection(true)
      setElementPosition(translateY)
      setElementZIndex(zIndex)
      setShowTab && setShowTab(false)
      setScrollEnabled && setScrollEnabled(false)
      // width.value = withTiming(98, {duration: DURATION_B})
      discoveryHeaderRef?.current?.onOpen()

      zIndex.value = withTiming(1000, { duration: DURATION_B });
      callback && callback()
    };

    useEffect(() => {
      
      if(elementPosition && elementZIndex && isElementSelected && component){
        // commentTranslateY.value = withTiming(0, {duration: 0})
        rootBlurViewOpacity.value = withTiming(1, { duration: DURATION_D })
        nameEngine(true, component)
        commentEngine(true, component)
      // setTimeout(() => {
      //   commentEngine(true, component)
      // }, DURATION_B);
        elementPosition.value = withTiming(calculate(component)?.animateTo(component), { duration: DURATION_D }, ()=> {
          // runOnJS(commentEngine)(true, component)
        });
        
      }
    }, [elementPosition, elementZIndex])
    const runLikeAnimation = (type: 'like' | 'match' = 'like')=> {
      if(type == 'match'){
        setSendSuperLikeAnimation && setSendSuperLikeAnimation(true)
      } else {
        setHeartIconAnimation && setHeartIconAnimation(true)
      }
    }
    const closeKeyboard = () => {
      commentViewRef?.current?.keyboardClose()
    }
    const onClose = (isSending = false, type  :  'like' | 'match' = 'like') => {
      if(!elementPosition || !elementZIndex){
        return
      }
      
      if(isSending){        
      const duration = 0
      titleDisplay.value = withTiming(0, { duration })
      commonStyleScale.value = withDelay(DURATION_C, withTiming(1, {duration: DURATION_D*2}, ()=> {
        commonStyleScale.value = withDelay(DURATION_D, withTiming(0, {duration: DURATION_A}))
        runOnJS(runLikeAnimation)(type)
      rootBlurViewOpacity.value = withTiming(0, { duration })
      titleZindex.value = withTiming(0, { duration })
      commentZindex.value = withTiming(0, { duration })
      commentOpacity.value = withTiming(0, { duration })
      // width.value = withTiming(100, {duration: DURATION_B})
      elementPosition.value = withTiming(0, { duration: DURATION_B }, () => {
        commentDisplay.value = withTiming(0, { duration })
        elementZIndex.value = withTiming(0, { duration })
        runOnJS(reOpenStickyHeader)(1000)
      })
      runOnJS(setLikesDecisionVisible)(false)
      runOnJS(setShowTab)(true)
      // setLikesDecisionVisible && setLikesDecisionVisible(false)

      // setShowTab(true)
      commentTranslateY.value = withTiming(0, {duration: DURATION_D})
      
      runOnJS(closeKeyboard)()
      }))
      setElementSelection(false)
      setMatch(false)
      setScrollEnabled && setScrollEnabled(true)
      setAnimationStatus && setAnimationStatus(true)
      setComponent(null)
      setElementPosition(null)
      setElementZIndex(null)
      return
      }
      titleDisplay.value = withTiming(0, { duration: DURATION_C })
      rootBlurViewOpacity.value = withTiming(0, { duration: DURATION_D })
      titleZindex.value = withTiming(0, { duration: DURATION_C })
      commentZindex.value = withTiming(0, { duration: DURATION_B })
      commentOpacity.value = withTiming(0, { duration: DURATION_B })
      // width.value = withTiming(100, {duration: DURATION_B})
      elementPosition.value = withTiming(0, { duration: DURATION_D }, () => {
        commentDisplay.value = withTiming(0, { duration: DURATION_A })
        elementZIndex.value = withTiming(0, { duration: DURATION_D })
          runOnJS(reOpenStickyHeader)(200)
          runOnJS(setElementSelection)(false)
        // rootBlurViewOpacity.value = withTiming(0, { duration: 50 })
      })
      setLikesDecisionVisible && setLikesDecisionVisible(false)
      // discoveryHeaderRef?.current?.onClose()
      setShowTab(true)
      setElementSelection(false)
      setMatch(false)
      setScrollEnabled && setScrollEnabled(true)
      setComponent(null)
      setElementPosition(null)
      setElementZIndex(null)
    }
    const reOpenStickyHeader = (duration: number) => {
      setTimeout(() => {
        discoveryHeaderRef?.current?.onClose()
      }, duration);
    }
    

    // on heart press, run getNearestPosition
    // Animate main blurview opacity 1, 
    // Animate child blurview
    // zIndex 100
    // Once animation done on component,
    // animate the name
    // 
    // animate the comment

    // Width are not animating now due to resolve 
    const width = useSharedValue(100)
    const widthHeightAnimation = useAnimatedStyle(() => ({
      width: interpolate(width.value, [0, 98, 100], [0, SCREEN_WIDTH*.86, SCREEN_WIDTH*.90]),
      justifyContent: 'center',
      alignSelf:'center'
    }))
    const AnimatedBlurView = Animated.createAnimatedComponent(BlurView)
    const ChildBlurView = ({ children, style }) => (
      <AnimatedBlurView blurAmount={0} blurType='light' style={[{ flex: 1 }, style]}>
        {children}
      </AnimatedBlurView>
    )

    const zIndexOfImage1 = useSharedValue(0)
    const commonStyleScale = useSharedValue(0)
    const image1Style = useAnimatedStyle(() => ({
      opacity: 1,
      zIndex: zIndexOfImage1.value,
      transform: [{
        translateY: interpolate(animateView1ImagePosition.value, [0, 100], [0, 100])
      },{
        scale: interpolate(commonStyleScale.value, [0, 1], [1, 0])
      }
    ]
    }))
    const zIndexOfImage2 = useSharedValue(0)
    const image2Style = useAnimatedStyle(() => ({
      opacity: 1,
      zIndex: zIndexOfImage2.value,
      transform: [{
        translateY: animateView2ImagePosition.value
      }, 
      {
        scale: interpolate(commonStyleScale.value, [0, 1], [1, 0])
      }
    ],
    }))
    const zIndexOfImage3 = useSharedValue(0)
    const image3Style = useAnimatedStyle(() => ({
      opacity: 1,
      zIndex: zIndexOfImage3.value,
      transform: [{
        translateY: animateView3ImagePosition.value
      },
      {
        scale: interpolate(commonStyleScale.value, [0, 1], [1, 0])
      }
    ],
    }))
    const zIndexOfImage4 = useSharedValue(0)
    const image4Style = useAnimatedStyle(() => ({
      opacity: 1,
      zIndex: zIndexOfImage4.value,
      transform: [{
        translateY: animateView4ImagePosition.value
      }, 
      {
        scale: interpolate(commonStyleScale.value, [0, 1], [1, 0])
      }
    ],
    }))
    const zIndexOfImage5 = useSharedValue(0)
    const image5Style = useAnimatedStyle(() => ({
      opacity: 1,
      zIndex: zIndexOfImage5.value,
      transform: [{
        translateY: animateView5ImagePosition.value
      },
      {
        scale: interpolate(commonStyleScale.value, [0, 1], [1, 0])
      }
    ],
    }))
    const zIndexOfImage6 = useSharedValue(0)
    const image6Style = useAnimatedStyle(() => ({
      opacity: 1,
      zIndex: zIndexOfImage6.value,
      transform: [{
        translateY: animateView6ImagePosition.value
      }, {
        scale: interpolate(commonStyleScale.value, [0, 1], [1, 0])
      }],
    }))
    const zIndexOfPrompt1= useSharedValue(0)
    const prompt1Position = useSharedValue(0)
    const prompt1Style = useAnimatedStyle(() => ({
      opacity: 1,
      zIndex: zIndexOfPrompt1.value,
      transform: [{
        translateY: prompt1Position.value
      }, {
        scale: interpolate(commonStyleScale.value, [0, 1], [1, 0])
      }],
    }))
    const zIndexOfPrompt2= useSharedValue(0)
    const prompt2Position = useSharedValue(0)
    const prompt2Style = useAnimatedStyle(() => ({
      opacity: 1,
      zIndex: zIndexOfPrompt2.value,
      transform: [{
        translateY: prompt2Position.value
      }, {
        scale: interpolate(commonStyleScale.value, [0, 1], [1, 0])
      }],
    }))
    const zIndexOfPrompt3= useSharedValue(0)
    const prompt3Position = useSharedValue(0)
    const prompt3Style = useAnimatedStyle(() => ({
      opacity: 1,
      zIndex: zIndexOfPrompt3.value,
      transform: [{
        translateY: prompt3Position.value
      }, {
        scale: interpolate(commonStyleScale.value, [0, 1], [1, 0])
      }],
    }))
    const renderTitleAnimation = () => {
      return (
        <AnimatedBlurView blurAmount={0} blurType='light' style={titleStyle}>
          <TitleBar friend={user} hasStar={false} openActionSheet={showActionSheet} />
        </AnimatedBlurView>
      )
    }

    const onPressOnScrolling= () => {
      parenScrollViewRef?.current?.scrollTo({ y: contentScrollY, animated: true })
    }


    const showHideHeartIcon = hideHeartIcon || isElementSelected
    return (
      <>
        <AnimatedBlurView reducedTransparencyFallbackColor={'black'}  blurType='thickMaterialLight' blurAmount={20} style={[StyleSheet.absoluteFill, { marginLeft: -20, marginRight: -20 }, rootBlurViewStyle]} />
        {!hideUserTitle && user && (
          <View onLayout={(event) => {
            if (event?.nativeEvent?.layout?.height) {
              setNameViewHeight(event?.nativeEvent?.layout?.height)
            }
          }} style={styles.nameTouchable}>
            <Text style={styles.name}>{user.first_name}</Text>
            <TouchableOpacity  hitSlop={{left: 5, right: 5, top: 5, bottom: 5}} onPress={() => alert('-')}>
                <ReportIcon source={DotIcon} />
              </TouchableOpacity>
          </View>
        )}
        {renderTitleAnimation()}
        {/* pic 1 */}
        {imageUrls[0] && (
          <ChildBlurView style={image1Style}>
            <Animated.View ref={pic1ViewRef} collapsable={false}>
              <PhotoCard imageUrl={imageUrls[0]} />
              {!showHideHeartIcon && (
                <DiscoverProfileLikeContainer>
                  <HeartButton
                    hide={hideLikeButton}
                    userId={user.id}
                    onPressed={() => {
                      if(isScrolling){
                        onPressOnScrolling()
                        return
                      }
                      getSelectedComponentMeasurement(pic1ViewRef, 'image').then(v => animateToCenter(v as SelectedComponent,
                        {
                          translateY: animateView1ImagePosition, zIndex: zIndexOfImage1,
                        }, () => {
                          zIndexOfImage1.value = withTiming(Z_INDEX_OF_IMAGE, { duration: DURATION_D })
                        }))
                      onImageLikePress(0)
                    }}
                    disabled={isOutOfLikes}
                  />
                </DiscoverProfileLikeContainer>
              )}
            </Animated.View>
          </ChildBlurView>
        )}

        {/* about me */}
        {user?.about && user?.first_name && (
          <View>
            <ProfileAboutCard about={user.about} title={user.first_name} />
          </View>
        )}

        {/* pic 2 */}
        {imageUrls[1] && (
          <>
            <ChildBlurView style={image2Style}>
              <Animated.View ref={pic2ViewRef} collapsable={false}>
                <PhotoCard imageUrl={imageUrls[1]} />
                {!showHideHeartIcon && (
                  <DiscoverProfileLikeContainer>
                    <HeartButton
                      hide={hideLikeButton}
                      userId={user.id}
                      onPressed={() => {
                        if(isScrolling){
                          onPressOnScrolling()
                          return
                        }
                        getSelectedComponentMeasurement(pic2ViewRef, 'image').then(v => animateToCenter(v as SelectedComponent, 
                          { translateY: animateView2ImagePosition, zIndex: zIndexOfImage2 }, () => {
                          zIndexOfImage2.value = withTiming(Z_INDEX_OF_IMAGE, { duration: DURATION_D })
                        }))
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

        {/* general info */}
        {user &&
          (user.age ||
            user.location ||
            user.company ||
            user.occupation ||
            user.education) && (
            <View>
              <ProfileDetailsCard
                age={user.age}
                location={user.location}
                company={user.company}
                occupation={user.occupation}
                education={user.education}
              />
            </View>
          )}

        {/* prompt 1 */}
        {user && userQuotes && userQuotes[0] && (
          <ChildBlurView style={prompt1Style} >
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
                    if(isScrolling){
                      onPressOnScrolling()
                      return
                    }
                    getSelectedComponentMeasurement(quote1ViewRef, 'quote').then(v => animateToCenter(v as SelectedComponent,
                      {
                        translateY: prompt1Position, zIndex: zIndexOfPrompt1,
                      }, () => {
                        zIndexOfPrompt1.value = withTiming(Z_INDEX_OF_IMAGE, { duration: DURATION_D })
                      }))
                      onQuoteLike(0)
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
              <PhotoCard imageUrl={imageUrls[2]} />
              {!showHideHeartIcon && (
                <DiscoverProfileLikeContainer>
                  <HeartButton
                    hide={hideLikeButton}
                    userId={user.id}
                    onPressed={() => {
                      if(isScrolling){
                        onPressOnScrolling()
                        return
                      }
                      getSelectedComponentMeasurement(pic3ViewRef, 'image').then(v => animateToCenter(v as SelectedComponent,
                        {
                          translateY: animateView3ImagePosition, zIndex: zIndexOfImage3,
                        }, () => {
                          zIndexOfImage3.value = withTiming(Z_INDEX_OF_IMAGE, { duration: DURATION_D })
                        }))
                      onImageLikePress(2)
                    }}
                    
                    disabled={isOutOfLikes}
                  />
                </DiscoverProfileLikeContainer>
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
                      if(isScrolling){
                        onPressOnScrolling()
                        return
                      }
                      getSelectedComponentMeasurement(pic4ViewRef, 'image').then(v => animateToCenter(v as SelectedComponent,
                        {
                          translateY: animateView4ImagePosition, zIndex: zIndexOfImage4,
                        }, () => {
                          zIndexOfImage4.value = withTiming(Z_INDEX_OF_IMAGE, { duration: DURATION_D })
                        }))
                        onImageLikePress(3)
                    }}
                    disabled={isOutOfLikes}
                  />
                </DiscoverProfileLikeContainer>
              )}
            </Animated.View>
          </ChildBlurView>
        )}

        {/* prompt 2 */}
        {user && userQuotes && userQuotes[1] && (
          <ChildBlurView style={prompt2Style} >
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
                    if(isScrolling){
                      onPressOnScrolling()
                      return
                    }
                    getSelectedComponentMeasurement(quote2ViewRef, 'quote').then(v => animateToCenter(v as SelectedComponent,
                      {
                        translateY: prompt2Position, zIndex: zIndexOfPrompt2,
                      }, () => {
                        zIndexOfPrompt2.value = withTiming(Z_INDEX_OF_IMAGE, { duration: DURATION_D })
                      }))
                      onQuoteLike(1)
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
                      if(isScrolling){
                        onPressOnScrolling()
                        return
                      }
                      getSelectedComponentMeasurement(pic5ViewRef, 'image').then(v => animateToCenter(v as SelectedComponent,
                        {
                          translateY: animateView5ImagePosition, zIndex: zIndexOfImage5,
                        }, () => {
                          zIndexOfImage5.value = withTiming(Z_INDEX_OF_IMAGE, { duration: DURATION_D })
                        }))
                        onImageLikePress(4)
                    }}
                    
                    disabled={isOutOfLikes}
                  />
                </DiscoverProfileLikeContainer>
              )}
            </Animated.View>
          </ChildBlurView>
        )}

        {/* prompt 3 */}
        {user && userQuotes && userQuotes[2] && (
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
                    if(isScrolling){
                      onPressOnScrolling()
                      return
                    }
                    getSelectedComponentMeasurement(quote3ViewRef, 'quote').then(v => animateToCenter(v as SelectedComponent,
                      {
                        translateY: prompt3Position, zIndex: zIndexOfPrompt3,
                      }, () => {
                        zIndexOfPrompt3.value = withTiming(Z_INDEX_OF_IMAGE, { duration: DURATION_D })
                      }))
                      onQuoteLike(2)
                  }}
                  disabled={isOutOfLikes}
                />
              </DiscoverProfileLikeCard>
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
                      if(isScrolling){
                        onPressOnScrolling()
                        return
                      }
                      getSelectedComponentMeasurement(pic6ViewRef, 'image').then(v => animateToCenter(v as SelectedComponent,
                        {
                          translateY: animateView6ImagePosition, zIndex: zIndexOfImage6,
                        }, () => {
                          zIndexOfImage6.value = withTiming(Z_INDEX_OF_IMAGE, { duration: DURATION_D })
                        }))
                        onImageLikePress(5)
                    }}
                    disabled={isOutOfLikes}
                  />
                </DiscoverProfileLikeContainer>
              )}
            </Animated.View>
          </ChildBlurView>
        )}
        <AnimatedBlurView ref={commentAnimateViewRef} blurAmount={0} blurType='light' style={commentStyle} blurType='light' >
          <Comment hasSuperLikeFunc={!user?.interested} ref={commentViewRef} close={onClose} friend={user} from={from} id={id} mutateUpsertGrade={(v) => {
            onClose(true)
            mutateUpsertGrade(v)
            
          }} remainingSuperLikes={remainingSuperLikes} isMatch={isMatch}
            sendLike={sendLike} type={type} setSendSuperLikeAnimation={setSendSuperLikeAnimation} />
        </AnimatedBlurView>
        <DiscoverProfileBottomView />
      </>
    )
  }
)

export default DiscoverProfile
