import React, { forwardRef, useImperativeHandle, useRef, useState } from 'react'
import { useEffect } from 'react'
import { View, Text, Platform, StyleSheet } from 'react-native'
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
import Animated, { Extrapolation, interpolate, interpolateColor, runOnJS, useAnimatedStyle, useSharedValue, withDelay, withTiming } from 'react-native-reanimated'
import { useAnimationUtilities } from '../../hooks/use-animation-utilities/useAnimationUtilities'
import { BlurView } from '@react-native-community/blur'
import { SelectedComponent } from '../../hooks/use-animation-utilities/TAnimationsUtilities'
import { TitleBar } from '../../screens/LikesDecision/component/TitleBar'
import { NAME_HEIGHT, SCROLL_VIEW_TOP, Z_INDEX_OF_COMMENT, Z_INDEX_OF_IMAGE, Z_INDEX_OF_TITLE } from '../../constants/animation'
import { Comment } from './component/Comment'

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
      setShowTab
    }: DiscoverProfileProps,
    ref
  ) => {
    const { user: authUser } = useSelector((state: RootState) => state.auth)
    const { selectedElement } = useSelector((state: RootState) => state.likes)
    const [scrollY, setScollY] = useState<number>(0)
    const { data: userQuotesData } = useQuery<TUserQuote[], Error>(
      ['UserQuotes', user.id],
      () => getUserQuotes(user.id)
    )

    const { calculate, marginTopOfTitle, marginTopOfComment } = useAnimationUtilities({ component: { width: 0, height: 0 } })
    const userQuotes = userQuotesData || []
    const dispatch = useDispatch<AppDispatch>()
    const [icon, setIcon] = useState<'clap' | 'heart'>()
    const [nameViewHeight, setNameViewHeight] = useState<number>(0)

    const pic1ViewRef = useRef(),
      pic2ViewRef = useRef(),
      pic3ViewRef = useRef(),
      quote1ViewRef = useRef(),
      quote2ViewRef = useRef(),
      quote3ViewRef = useRef(),
      pic4ViewRef = useRef(),
      pic5ViewRef = useRef(),
      pic6ViewRef = useRef()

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
    // useEffect(() => {
    //   if (Platform.OS == 'ios') {
    //     getLatestPosition()
    //     return
    //   }
    //   // Android
    //   setTimeout(() => {
    //     getLatestPosition()
    //   }, 200)
    // }, [])

    useEffect(() => {
      if (userQuotesData && userQuotesData?.length) {
        dispatch(updateFriendQuotes(userQuotesData))
      }
    }, [user?.id, userQuotesData])

    useImperativeHandle(ref, () => ({
      onScrollParent(scrollY: number) {
        scrollY && setScollY(scrollY)
        // getLatestPosition()
      },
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

    // const getLatestPosition = () => {
    //   if (pic1ViewRef?.current) {
    //     pic1ViewRef?.current?.measure((fx, fy, width, height, px, py) => {
    //       dispatch(
    //         updateMeasurement({
    //           key: 'pic1View',
    //           value: { fx, fy, width, height, px, py },
    //         })
    //       )
    //     })
    //   }
    //   if (pic2ViewRef?.current) {
    //     pic2ViewRef?.current?.measure((fx, fy, width, height, px, py) => {
    //       dispatch(
    //         updateMeasurement({
    //           key: 'pic2View',
    //           value: { fx, fy, width, height, px, py },
    //         })
    //       )
    //     })
    //   }
    //   if (pic3ViewRef?.current) {
    //     pic3ViewRef?.current?.measure((fx, fy, width, height, px, py) => {
    //       dispatch(
    //         updateMeasurement({
    //           key: 'pic3View',
    //           value: { fx, fy, width, height, px, py },
    //         })
    //       )
    //     })
    //   }
    //   if (pic4ViewRef?.current) {
    //     pic4ViewRef?.current?.measure((fx, fy, width, height, px, py) => {
    //       dispatch(
    //         updateMeasurement({
    //           key: 'pic4View',
    //           value: { fx, fy, width, height, px, py },
    //         })
    //       )
    //     })
    //   }
    //   if (pic5ViewRef?.current) {
    //     pic5ViewRef?.current?.measure((fx, fy, width, height, px, py) => {
    //       dispatch(
    //         updateMeasurement({
    //           key: 'pic5View',
    //           value: { fx, fy, width, height, px, py },
    //         })
    //       )
    //     })
    //   }
    //   if (pic6ViewRef?.current) {
    //     pic6ViewRef?.current?.measure((fx, fy, width, height, px, py) => {
    //       dispatch(
    //         updateMeasurement({
    //           key: 'pic6View',
    //           value: { fx, fy, width, height, px, py },
    //         })
    //       )
    //     })
    //   }

    //   if (quote1ViewRef?.current) {
    //     quote1ViewRef?.current?.measure((fx, fy, width, height, px, py) => {
    //       dispatch(
    //         updateMeasurement({
    //           key: 'quote1View',
    //           value: { fx, fy, width, height, px, py },
    //         })
    //       )
    //     })
    //   }

    //   if (quote2ViewRef?.current) {
    //     quote2ViewRef?.current?.measure((fx, fy, width, height, px, py) => {
    //       dispatch(
    //         updateMeasurement({
    //           key: 'quote2View',
    //           value: { fx, fy, width, height, px, py },
    //         })
    //       )
    //     })
    //   }
    //   if (quote3ViewRef?.current) {
    //     quote3ViewRef?.current?.measure((fx, fy, width, height, px, py) => {
    //       dispatch(
    //         updateMeasurement({
    //           key: 'quote3View',
    //           value: { fx, fy, width, height, px, py },
    //         })
    //       )
    //     })
    //   }
    // }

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
    const animateView1ImageStyle = useAnimatedStyle(() => ({

    }))

    const titleOnImage1Display = useSharedValue(0)
    const titleOnImage1Opacity = useSharedValue(1)
    const titleMarginTop = useSharedValue(0)
    const titleZindex = useSharedValue(0)
    const titleOnImage1Style = useAnimatedStyle(() => {
      return {
        display: titleOnImage1Display.value < .1 ? 'none' : 'flex',
        opacity: titleOnImage1Opacity.value,
        zIndex: titleZindex.value,
        position: 'absolute',
        width: '100%',
        alignSelf: 'center',
        marginTop: titleMarginTop.value,
        backgroundColor: 'transparent'
      }
    }
    )
    const commentOnImage1Display = useSharedValue(0)
    const commentOnImage1Opacity = useSharedValue(1)
    const commentMarginTop = useSharedValue(0)
    const commentZindex = useSharedValue(0)
    const commentStyle = useAnimatedStyle(() => {
      return {
        display: commentOnImage1Display.value < .1 ? 'none' : 'flex',
        opacity: commentOnImage1Opacity.value,
        zIndex: commentZindex.value,
        position: 'absolute',
        // backgroundColor:'green',
        justifyContent: 'center',
        // alignSelf:'center',
        marginTop: commentMarginTop.value,
        width: '100%',
        backgroundColor: 'transparent'
      }
    }
    )

    const rootBlurViewOpacity = useSharedValue(0)
    const rootBlurViewStyle = useAnimatedStyle(() => {
      return {
        opacity: rootBlurViewOpacity.value,
        zIndex: 1
      }
    })

    const nameEngine = (isOpen: boolean, component: SelectedComponent,) => {
      if (isOpen) {
        const marginTop = marginTopOfTitle(component, scrollY - nameViewHeight - SCROLL_VIEW_TOP)
        titleZindex.value = withTiming(Z_INDEX_OF_TITLE, { duration: 200 })
        titleMarginTop.value = withTiming(marginTop, { duration: 1 }, () => {
          
          titleOnImage1Display.value = withTiming(1, { duration: 200 })
        })
      }
    }

    const commentEngine = (isOpen: boolean, component: SelectedComponent) => {
      if (isOpen) {
        const marginTopForComment = marginTopOfComment(component, scrollY-SCROLL_VIEW_TOP)
        commentMarginTop.value = withTiming(marginTopForComment, { duration: 100 }, () => {})
        commentZindex.value = withTiming(Z_INDEX_OF_COMMENT, { duration: 300 })
        commentOnImage1Display.value = withDelay(200, withTiming(1, { duration: 200 }))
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
      setShowTab && setShowTab(false)
      discoveryHeaderRef?.current?.onOpen()
      rootBlurViewOpacity.value = withTiming(1, { duration: 100 }, () => {
        rootBlurViewOpacity.value = withDelay(2000, withTiming(0, { duration: 500 }))
      })
      nameEngine(true, component)
      commentEngine(true, component)
      // const marginTop = marginTopOfTitle(component, scrollY-nameViewHeight-SCROLL_VIEW_TOP)
      // console.log('top --- ', marginTop, scrollY)
      // const marginTopForComment = marginTopOfComment(component, scrollY + SCROLL_VIEW_TOP)
      // titleZindex.value = withTiming(Z_INDEX_OF_TITLE, {duration: 200})
      // commentZindex.value = withTiming(Z_INDEX_OF_COMMENT, { duration: 300 })
      // zIndex.value = withTiming(1000, { duration: 1 }, () => {});
      
      translateY.value = withTiming(calculate(component)?.animateTo(component), { duration: 200 }, () => {
        // titleOnImage1Display.value = withTiming(1, {duration: 200}, ()=> {
        //   // titleOnImage1Opacity.value = withTiming(1, {duration: 200})

        //   // titleOnImage1Display.value = withDelay(2000, withTiming(0, {duration: 500}))
        //   // titleOnImage1Opacity.value = withDelay(2000, withTiming(0, {duration: 500}))
        // })
        // commentOnImage1Display.value = withTiming(1, { duration: 200 })

        // titleMarginTop.value = withTiming(marginTop, {duration: 100}, () => {
        //   // titleMarginTop.value = withDelay(2000, withTiming(0, {duration: 500}))
        //   // titleOnImage1Display.value = withDelay(2000, withTiming(0, {duration: 1000}))

        // })
        // commentMarginTop.value = withTiming(marginTopForComment, { duration: 100 })
        // close 
        titleZindex.value = withDelay(2000, withTiming(0, { duration: 200 }))
      commentZindex.value = withDelay(2000, withTiming(0, { duration: 200 }))

      translateY.value = withDelay(2000, withTiming(0, { duration: 500 }, () => {
        titleOnImage1Display.value = withTiming(0, { duration: 50 })
        commentOnImage1Display.value = withTiming(0, { duration: 50 })

      }))
      });
      // const {display, opacity} = titleStyle
      //   display.value= withTiming(1, {duration:200}, () => {
      //     display.value = withDelay(2000, withTiming(0, {duration: 200}))
      //   })
      //   opacity.value = withTiming(1, {duration: 200}, () => {
      //     opacity.value = withDelay(2000, withTiming(0, {duration: 200}))
      //   })
      zIndex.value = withTiming(1000, { duration: 500 }, () => { });

      callback && callback()
    };

    


    // on heart press, run getNearestPosition
    // Animate main blurview opacity 1, 
    // Animate child blurview
    // zIndex 100
    // Once animation done on component,
    // animate the name
    // 
    // animate the comment

    const AnimatedBlurView = Animated.createAnimatedComponent(BlurView)
    const ChildBlurView = ({ children, style, titleStyle }) => (
      <AnimatedBlurView blurAmount={0} blurType='light' style={[{ flex: 1 }, style]}>
        {children}
      </AnimatedBlurView>
    )

    const zIndexOfImage1 = useSharedValue(0)
    const image1Style = useAnimatedStyle(() => ({
      opacity: 1,
      zIndex: zIndexOfImage1.value,
      transform: [{
        translateY: animateView1ImagePosition.value
      }]
    }))

    const zIndexOfImage2 = useSharedValue(0)
    const image2Style = useAnimatedStyle(() => ({
      opacity: 1,
      zIndex: zIndexOfImage2.value,
      transform: [{
        translateY: animateView2ImagePosition.value
      }],
    }))
    const zIndexOfImage3 = useSharedValue(0)
    const image3Style = useAnimatedStyle(() => ({
      opacity: 1,
      zIndex: zIndexOfImage3.value,
    }))
    const zIndexOfImage4 = useSharedValue(0)
    const image4Style = useAnimatedStyle(() => ({
      opacity: 1,
      zIndex: zIndexOfImage4.value
    }))
    const zIndexOfImage5 = useSharedValue(0)
    const image5Style = useAnimatedStyle(() => ({
      opacity: 1,
      zIndex: zIndexOfImage5.value
    }))
    const zIndexOfImage6 = useSharedValue(0)
    const image6Style = useAnimatedStyle(() => ({
      opacity: 1,
      zIndex: zIndexOfImage6.value
    }))
    return (
      <>
        <AnimatedBlurView blurAmount={20} reducedTransparencyFallbackColor={'white'} blurType='material' style={[StyleSheet.absoluteFill, { marginLeft: -20, marginRight: -20 }, rootBlurViewStyle]} />
        {!hideUserTitle && user && (
          <View onLayout={(event) => {
            if (event?.nativeEvent?.layout?.height) {
              setNameViewHeight(event?.nativeEvent?.layout?.height)
            }
          }}>
            <Text style={styles.name}>{user.first_name}</Text>
          </View>
        )}
        <AnimatedBlurView blurAmount={0} blurType='light' style={[titleOnImage1Style]}>

          <TitleBar friend={user} hasStar={false} openActionSheet={true} />

        </AnimatedBlurView>
        {/* pic 1 */}
        {imageUrls[0] && (
          <ChildBlurView style={image1Style}>
            <Animated.View style={animateView1ImageStyle} ref={pic1ViewRef} collapsable={false}>
              <PhotoCard imageUrl={imageUrls[0]} />
              {!hideUserTitle && (
                <DiscoverProfileLikeContainer>
                  <HeartButton
                    hide={hideLikeButton}
                    userId={user.id}
                    onPressed={() => {
                      getSelectedComponentMeasurement(pic1ViewRef, 'image').then(v => animateToCenter(v as SelectedComponent,
                        {
                          translateY: animateView1ImagePosition, zIndex: zIndexOfImage1,
                        }, () => {
                          zIndexOfImage1.value = withTiming(Z_INDEX_OF_IMAGE, { duration: 500 }, () => {
                            zIndexOfImage1.value = withDelay(2000, withTiming(0, { duration: 500 }))
                          })
                        }))
                      // console.log('component ', component)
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
            <ChildBlurView style={image2Style} >
              <Animated.View ref={pic2ViewRef} collapsable={false}>
                <PhotoCard imageUrl={imageUrls[1]} />
                {!hideUserTitle && (
                  <DiscoverProfileLikeContainer>
                    <HeartButton
                      hide={hideLikeButton}
                      userId={user.id}
                      onPressed={() => {
                        getSelectedComponentMeasurement(pic2ViewRef, 'image').then(v => animateToCenter(v as SelectedComponent, { translateY: animateView2ImagePosition, zIndex: zIndexOfImage2 }, () => {
                          zIndexOfImage2.value = withTiming(100, { duration: 500 }, () => {
                            zIndexOfImage2.value = withDelay(2000, withTiming(0, { duration: 500 }))
                          })
                        }))
                        onImageLikePress(1)
                        // animateToCenter()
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
          <View ref={quote1ViewRef} collapsable={false}>
            <ProfileAnswerCard
              source={'discover'}
              question={userQuotes[0].prompt.text}
              answer={userQuotes[0].quote}
            />
            {!hideUserTitle && (
              <DiscoverProfileLikeCard>
                <HeartButton
                  hide={hideLikeButton}
                  userId={user.id}
                  onPressed={() => {
                    onQuoteLike(0)
                  }}
                  disabled={isOutOfLikes}
                />
              </DiscoverProfileLikeCard>
            )}
          </View>
        )}

        {/* pic 3 */}
        {imageUrls[2] && (
          <ChildBlurView style={image3Style}>
            <Animated.View ref={pic3ViewRef} collapsable={false}>
              <PhotoCard imageUrl={imageUrls[2]} />
              {!hideUserTitle && (
                <DiscoverProfileLikeContainer>
                  <HeartButton
                    hide={hideLikeButton}
                    userId={user.id}
                    onPressed={() => {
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
              {!hideUserTitle && (
                <DiscoverProfileLikeContainer>
                  <HeartButton
                    hide={hideLikeButton}
                    userId={user.id}
                    onPressed={() => {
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
          <View ref={quote2ViewRef} collapsable={false}>
            <ProfileAnswerCard
              source={'discover'}
              question={userQuotes[1].prompt.text}
              answer={userQuotes[1].quote}
            />
            {!hideUserTitle && (
              <DiscoverProfileLikeCard>
                <HeartButton
                  hide={hideLikeButton}
                  userId={user.id}
                  onPressed={() => {
                    onQuoteLike(1)
                  }}
                  disabled={isOutOfLikes}
                />
              </DiscoverProfileLikeCard>
            )}
          </View>
        )}

        {/* pic 5 */}
        {imageUrls[4] && (
          <ChildBlurView style={image5Style}>
            <Animated.View ref={pic5ViewRef} collapsable={false}>
              <PhotoCard imageUrl={imageUrls[4]} />
              {!hideUserTitle && (
                <DiscoverProfileLikeContainer>
                  <HeartButton
                    hide={hideLikeButton}
                    userId={user.id}
                    onPressed={() => {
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
          <View ref={quote3ViewRef} collapsable={false}>
            <ProfileAnswerCard
              source={'discover'}
              question={userQuotes[2].prompt.text}
              answer={userQuotes[2].quote}
            />
            {!hideUserTitle && (
              <DiscoverProfileLikeCard>
                <HeartButton
                  hide={hideLikeButton}
                  userId={user.id}
                  onPressed={() => {
                    onQuoteLike(2)
                  }}
                  disabled={isOutOfLikes}
                />
              </DiscoverProfileLikeCard>
            )}
          </View>
        )}

        {/* pic 6 */}
        {imageUrls[5] && (
          <ChildBlurView style={image6Style}>
            <Animated.View ref={pic6ViewRef} collapsable={false}>
              <PhotoCard imageUrl={imageUrls[5]} />
              {!hideUserTitle && (
                <DiscoverProfileLikeContainer>
                  <HeartButton
                    hide={hideLikeButton}
                    userId={user.id}
                    onPressed={() => {
                      onImageLikePress(5)
                    }}
                    disabled={isOutOfLikes}
                  />
                </DiscoverProfileLikeContainer>
              )}
            </Animated.View>
          </ChildBlurView>
        )}
        <AnimatedBlurView blurAmount={0} blurType='light' style={commentStyle} blurType='light' >
          <Comment close={() => { }} friend={user} from='' id={''} mutateUpsertGrade={''} remainingSuperLikes={0}
            sendLike={() => { }} sendSuperLike={() => { }} />
        </AnimatedBlurView>
        <DiscoverProfileBottomView />
      </>
    )
  }
)

export default DiscoverProfile
