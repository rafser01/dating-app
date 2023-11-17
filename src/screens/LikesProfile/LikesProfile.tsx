import React, { MutableRefObject, useEffect, useRef, useState } from 'react'
import {
  Alert,
  Animated,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Platform,
  View,
} from 'react-native'

import { useMutation, useQueryClient, useQuery } from 'react-query'

import Reanimated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated'

import { calculateMilesAway } from '../../utils/miles-away'

import {
  getReportReasons,
  reportOrUnmatchUser,
  upsertGrade,
} from '../../fetchers/grades'
import {
  TReportOrUnmatchUserRequest,
  TReportReasons,
  TUpsertGradeRequest,
  TUpsertGradeResponse,
} from '../../fetchers/grades.types'

import { LikesProfileProps } from '.'
import DiscoverProfile, { LikeType } from '../../components/DiscoverProfile'
import RoundButton from '../../components/RoundButton'
import DislikeIcon from '../../assets/icons/dislike.png'
import { storage } from '../../utils/storage'
import { IS_OUT_OF_LIKES } from '../../constants/storage'

import { useSelector } from 'react-redux'
import { AppDispatch, RootState } from '../../store'
import { useDispatch } from 'react-redux'
import {
  getConversationsThunk,
  setLoader,
  updateMatchedApiResponse,
} from '../../store/matches'
import { captureException } from '../../utils/sentry'
import { SENTRY_LOG } from '../../constants/sentryLog'

import { RecommendedUser } from '../../fetchers/users.types'
import { styles } from '../Discover/Discover'
import MessageIconRegular from '../../assets/icons/match_icon.png'
import { ampli } from '../../ampli'
import { getUserInterestedThunk } from '../../store/likes'
import { LikesYouHeader } from './component/LikesYouHeader'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants'
import {
  SCROLL_VIEW_TOP_DISCOVER,
  STATUSBAR_HEIGHT,
  contentScrollY,
  setContentScrollY,
} from '../../constants/animation'
import LinearGradient from 'react-native-linear-gradient'
import { palette } from '../../theme'
import { Box } from '../../components/Box'
import { ElementWithCommentsWrapper } from '../Discover/components/ElementWithCommentsWrapper'
import { CommentedElement } from '../../components/CommentedElement'
import { isIOS } from '../../utils/helper'
import { LikeSkipMatchAnimation } from '../../components/LikeSkipMatchAnimation'

let prevOffset = 0

const LikesProfileScreen = ({
  route,
  navigation,
  setShowTab,
}: LikesProfileProps) => {
  const { interestedUsersData } = useSelector((state: RootState) => state.likes)
  const [user, setUser] = useState<RecommendedUser | null>(
    interestedUsersData && interestedUsersData[route.params?.index || 0]
  ) //
  useEffect(() => {
    // setUser(interestedUsersData[route.params?.index || 0])
    setCurrentIndex(route.params?.index || 0)
  }, [route.params?.index])

  const [currentIndex, setCurrentIndex] = useState<number>(
    route.params?.index || 0
  )
  const queryClient = useQueryClient()
  const { user: authUser } = useSelector((state: RootState) => state.auth)
  const [isScrollEnabled, setScrollEnabled] = useState<boolean>(true)
  const [headerComponentHeight, setHeaderComponentHeight] = useState<
    number | null
  >(null)

  const [isScrolling, setScrolling] = useState<boolean>(false)
  const [scrolled, setScrolled] = useState<boolean>(false)

  const dispatch = useDispatch<AppDispatch>()

  const elementWithCommentsWrapperRef = useRef()
  const commentedElementRef = useRef()
  const discoverProfileRef = useRef()
  const headerRef = useRef()
  const discoveryHeaderRef = useRef()
  const likeSkipMatchAnimationRef = useRef()
  const transformBtn = useRef(new Animated.Value(0)).current
  const scrollDown = useRef(false) as MutableRefObject<boolean>
  useEffect(() => {
    Animated.timing(transformBtn, {
      toValue: !scrollDown.current ? 1 : 0,
      duration: 1000,
      useNativeDriver: true,
    }).start()
  }, [scrollDown.current])

  const { mutate: mutateUpsertGrade } = useMutation(
    (body: TUpsertGradeRequest) => upsertGrade(body),
    {
      onSuccess: async (response: TUpsertGradeResponse) => {
        dispatch(updateMatchedApiResponse(response))
        await refetchData()
        if (response.liked) {
          if (response.matched_user) {
            const milesAway = authUser
              ? calculateMilesAway(authUser, user)
              : undefined
            if (user) {
              ampli.match({
                location: user.location,
                profile_age: user.age,
                mode: user.match_mode,
                profile_miles_away: milesAway,
                preference_age_range_low: user.preferences?.min_age,
                preference_age_range_high: user.preferences?.max_age,
                preference_distance: user.preferences?.max_distance,
                sourceUserId: user?.mobile_number,
              })
              const eventProperties = {
                location: user.location || 'unknown',
                mode: user.match_mode || 'unknown',
                sourceUserId: authUser?.mobile_number,
                targetUserId: user?.mobile_number,
              }
              ampli.initiateNewConversation(eventProperties)
              ampli.sendMessage(eventProperties)
            }
          }
        }
      },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      onError: async (err: any) => {
        dispatch(setLoader(false))
        captureException(
          err?.response?.data?.msg ? new Error(err.response.data.msg) : err,
          SENTRY_LOG.UPSERT_GRADE_API_ERROR,
          ''
        )
        Alert.alert('Error', err?.response?.data?.msg || 'Failed to match')
        if (err.response.data?.msg === 'Out of likes') {
          await storage.setObject(IS_OUT_OF_LIKES, true)
        }
      },
      onMutate: async (data) => {
        dispatch(setLoader(true))
        if (data?.liked) {
          advanceToNextRecommendation('match')
        } else {
          advanceToNextRecommendation('dislike')
        }
      },
    }
  )
  const rootOpacityChange = (value: number, duration: number) => {
    discoverContentOpacity.value = withTiming(value, { duration })
  }
  const nextRecommendation = () => {
    const index = currentIndex + 1
    setCurrentIndex(index)
    if (index < interestedUsersData?.length) {
      setUser(interestedUsersData[index])
    } else {
      navigation.goBack()
    }
    setContentScrollY(0)
  }
  const animateNextProfile = (value: number, duration: number) => {
    scrollViewRef?.current?.scrollTo({
      y: 0,
    })
    discoverContentTranslateY.value = withTiming(value, { duration })
  }
  const advanceToNextRecommendation = (type: 'match' | 'like' | 'dislike') => {
    if (type == 'like' || type == 'match') {
      likeSkipMatchAnimationRef?.current?.onLikeAction({
        type,
      })
    } else if (type == 'dislike') {
      likeSkipMatchAnimationRef?.current?.onSkipAction({
        type,
      })
    }
  }

  // eslint-disable-next-line
  const { mutate: mutateReportOrUnmatchGrade } = useMutation(
    (body: TReportOrUnmatchUserRequest) => reportOrUnmatchUser(body),
    {
      onSuccess: async () => {
        await refetchData()
        await queryClient.invalidateQueries({
          queryKey: ['UserRecommendations'],
        })
        dispatch(getUserInterestedThunk())
      },
      onMutate: async () => {
        setLikesDecisionVisible(false)
        dispatch(getUserInterestedThunk())
        advanceToNextRecommendation('dislike')
      },
    }
  )

  // eslint-disable-next-line
  const { data: reportReasonData } = useQuery<TReportReasons>({
    queryKey: [`ReportReasons`],
    queryFn: () => getReportReasons(),
  })

  const refetchData = async () => {
    dispatch(setLoader(true))
    dispatch(getConversationsThunk())
    dispatch(getUserInterestedThunk())
    await queryClient.invalidateQueries({ queryKey: ['UserRecommendations'] })
    await queryClient.invalidateQueries({ queryKey: ['Counters'] })
    dispatch(setLoader(false))
  }

  const onPressLikeHandler = () => {
    setLikesDecisionVisible(false)
  }

  const handleAction = async (
    isLike: boolean,
    id?: string,
    type?: LikeType
  ) => {
    if (!isLike) {
      mutateUpsertGrade({
        recipient_user_id: user.id,
        liked: isLike,
        source: 'likes',
      })
      return
    }

    if (!id || !type) return
    if (type == 'image') {
      mutateUpsertGrade({
        recipient_user_id: user.id,
        liked: true,
        image_id: id,
        source: 'likes',
      })
    } else {
      mutateUpsertGrade({
        recipient_user_id: user.id,
        liked: true,
        quote_id: id,
        source: 'likes',
      })
    }
  }

  const openLikesDecision = (id: string, type: LikeType) => {
    setLikesDecisionVisible(true)
    setLikesMedia({ id, type })
  }
  const [isLikesDecisionVisible, setLikesDecisionVisible] =
    useState<boolean>(false)
  const [selectedMedia, setLikesMedia] = useState<{
    id: string
    type: 'image' | 'quote'
  } | null>(null)

  const showActionSheet = async () => {
    // if (!user) {
    //   return
    // }
    // actionSheet.current.show()
  }
  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    scrollY.current = e?.nativeEvent?.contentOffset?.y
    const scrollSensitivity = 4 / 3
    const offset = e.nativeEvent.contentOffset.y / scrollSensitivity
    const scrolledPercent = (offset * 100) / SCREEN_HEIGHT

    if (scrolledPercent > 4 && !scrolled) {
      setScrolled(true)
    } else if (scrolledPercent < 4 && scrolled) {
      setScrolled(false)
    }
    const isScrollDown = prevOffset && offset > 0 && prevOffset < offset

    prevOffset = offset
    setShowTab(!isScrollDown)
    scrollDown.current = !!isScrollDown
  }
  const scrollViewRef = useRef()
  const scrollY = useRef(0) as MutableRefObject<number>
  const discoverContentTranslateY = useSharedValue(0)
  const discoverContentOpacity = useSharedValue(1)
  const discoverContentStyle = useAnimatedStyle(() => ({
    transform: [
      {
        translateY: interpolate(
          discoverContentTranslateY.value,
          [0, 1],
          [0, SCREEN_HEIGHT * 0.25]
        ),
      },
    ],
    opacity: interpolate(discoverContentOpacity.value, [1, 0], [1, 0]),
    justifyContent: 'center',
    alignItems: 'center',
  }))
  const onExtend = () => {
    const action = () => {
      const width = Math.round(SCREEN_WIDTH * 0.9)
      elementWithCommentsWrapperRef?.current?.animateToCenter({
        width,
        height: width,
        py: SCROLL_VIEW_TOP_DISCOVER,
      })

      discoverStyleOpacity.value = withTiming(Platform.OS == 'ios' ? 0.02 : 0, {
        duration: 500,
      })
      if (Platform.OS == 'ios') {
        hideOnExtendingElements(true)
      }
      commentedElementRef?.current?.onExtend(width, 0, 0)
    }
    if (Platform.OS == 'android') {
      hideOnExtendingElements(true)
      setTimeout(() => {
        action()
      }, 100)
    } else {
      action()
    }
  }
  const onCloseCommentedElement = () => {
    const action = () => {
      elementWithCommentsWrapperRef?.current?.backToTop()
      commentedElementRef?.current?.onClose()
      discoverStyleOpacity.value = withTiming(1, { duration: 500 })
      if (isIOS()) {
        hideOnExtendingElements(false)
      }
    }
    if (!isIOS()) {
      hideOnExtendingElements(false)
      setTimeout(() => {
        action()
      }, 100)
    } else {
      action()
    }
  }
  const hideOnExtendingElements = (value: boolean) => {
    setLikesDecisionVisible(value)
    setShowTab(!value)
  }
  const discoverStyleOpacity = useSharedValue(1)
  const discoverStyleContainerStyle = useAnimatedStyle(() => ({
    opacity: discoverStyleOpacity.value,
  }))

  return (
    <>
      <View>
        <LikeSkipMatchAnimation
          rootOpacityChange={rootOpacityChange}
          animateNextProfile={animateNextProfile}
          nextRecommendation={nextRecommendation}
          type="LIKE"
          ref={likeSkipMatchAnimationRef}
        />
        <LikesYouHeader
          scrolled={scrolled}
          ref={headerRef}
          setHeaderComponentHeight={setHeaderComponentHeight}
          navigation={navigation}
        />
        <Reanimated.ScrollView
          style={{ marginTop: STATUSBAR_HEIGHT }}
          showsVerticalScrollIndicator={false}
          scrollEventThrottle={20}
          onScroll={onScroll}
          scrollEnabled={isScrollEnabled}
          keyboardDismissMode={'interactive'}
          ref={scrollViewRef}
          onMomentumScrollEnd={() => setScrolling(false)}
          onMomentumScrollBegin={() => setScrolling(true)}>
          {
            <LinearGradient
              style={styles.container}
              colors={[palette.white, palette.gradientBg]}
              locations={[0.25, 0.75]}>
              <Reanimated.View style={discoverContentStyle}>
                {/** add empty screen message here */}

                {user && (
                  <Box>
                    <ElementWithCommentsWrapper
                      recommended_user={user}
                      ref={elementWithCommentsWrapperRef}>
                      {user?.liked_quote_id || user?.liked_image_id ? (
                        <CommentedElement
                          mutateUpsertGrade={mutateUpsertGrade}
                          onMinimize={onCloseCommentedElement}
                          ref={commentedElementRef}
                          comment={user.comment || null}
                          isShortView={true}
                          recommend_user={user}
                          onExtend={onExtend}
                          onMatch={() => {
                            // discoverStyleOpacity.value = withTiming(1, {
                            //   duration: 1000,
                            // })
                          }}
                          onKeyboardOpen={() => {
                            elementWithCommentsWrapperRef?.current?.onKeyboardOpen()
                          }}
                          onKeyboardClose={() => {
                            elementWithCommentsWrapperRef?.current?.onKeyboardClose()
                          }}
                        />
                      ) : null}
                    </ElementWithCommentsWrapper>
                    {user?.interested &&
                      (!user.liked_image_id || !user?.liked_quote_id) && (
                        <Box height={25}></Box>
                      )}
                    <Reanimated.View style={discoverStyleContainerStyle}>
                      <DiscoverProfile
                        setScrollEnabled={setScrollEnabled}
                        mutateUpsertGrade={mutateUpsertGrade}
                        from={'discover'}
                        id={selectedMedia?.id as string}
                        type={selectedMedia?.type}
                        setLikesDecisionVisible={setLikesDecisionVisible}
                        setShowTab={setShowTab}
                        discoveryHeaderRef={discoveryHeaderRef}
                        showActionSheet={showActionSheet}
                        sendLike={onPressLikeHandler}
                        hideHeartIcon={user?.interested}
                        headerHeight={headerComponentHeight}
                        ref={discoverProfileRef}
                        user={user}
                        onPressLike={openLikesDecision}
                        // isOutOfLikes={isOutOfLikes}
                        hideLikeButton={true}
                        // setAnimationStatus={setAnimationStatus}
                        parenScrollViewRef={scrollViewRef}
                        isScrolling={isScrolling?.current}
                        isMatchDecision={user?.interested}
                        updateScrollYPosition={() => {
                          setContentScrollY(scrollY.current)
                        }}
                        getUpdateData={() => {
                          return { isScrolling: isScrolling.current }
                        }}
                        show={() => {
                          if (
                            user?.interested &&
                            (user?.liked_image_id || user?.liked_quote_id)
                          ) {
                            elementWithCommentsWrapperRef?.current?.show()
                          }
                        }}
                      />
                    </Reanimated.View>
                  </Box>
                )}
              </Reanimated.View>
            </LinearGradient>
          }
        </Reanimated.ScrollView>
      </View>
      {!isLikesDecisionVisible && (
        <Animated.View
          style={{
            transform: [
              {
                translateY: transformBtn.interpolate({
                  inputRange: [0, 1],
                  outputRange: [70, 0],
                }),
              },
            ],
          }}>
          <Animated.View style={[styles.roundButtonContainer, styles.width100]}>
            {
              <>
                <RoundButton
                  image={DislikeIcon}
                  size={25}
                  imageSize={25}
                  shadowBackground
                  onPress={() => {
                    handleAction(false)
                  }}
                />
                <RoundButton
                  image={MessageIconRegular}
                  size={25}
                  imageSize={30}
                  shadowBackground
                  padding={14}
                  onPress={() => {
                    if (isScrolling) {
                      scrollViewRef.current?.scrollTo({
                        y: contentScrollY,
                        animated: true,
                      })
                      return
                    }
                    setContentScrollY(scrollY?.current)
                    user?.images?.length &&
                      discoverProfileRef?.current?.onMessageIconPress()
                    headerRef?.current?.onOpen()
                    // user?.images?.length &&
                    //   openLikesDecision(user.images[0].id, 'image')
                  }}
                />
              </>
            }
          </Animated.View>
        </Animated.View>
      )}
    </>
  )
}

export default LikesProfileScreen
