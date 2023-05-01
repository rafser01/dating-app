import React, { MutableRefObject, useRef, useState } from 'react'
import {
  Alert,
  Animated,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Platform,
  View,
} from 'react-native'

import { useMutation, useQueryClient, useQuery } from 'react-query'

import Reanimated from 'react-native-reanimated'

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
import { ProfileAnimation } from '../Discover/components/animation/DislikeAnimation'
import { captureException } from '../../utils/sentry'
import { SENTRY_LOG } from '../../constants/sentryLog'

import { CommentedPicture } from '../../components/CommentedPicture/CommentedPicture'
import { RecommendedUser, TUser } from '../../fetchers/users.types'
import { translate } from '../../i18n'
import { styles } from '../Discover/Discover'
import MessageIconRegular from '../../assets/icons/Message_v2_icon.png'
import { ampli } from '../../ampli'
import { getUserInterestedThunk } from '../../store/likes'
import ItsAMatch from '../ItsAMatch'
import { HeartIconAnimation } from '../../components/Animate/HeartIconAnimation'
import { LikesYouHeader } from './component/LikesYouHeader'
import { SCREEN_HEIGHT } from '../../constants'
import {
  ANDROID_SCROLL_SPEED,
  STATUSBAR_HEIGHT,
  contentScrollY,
  setContentScrollY,
} from '../../constants/animation'

let prevOffset = 0

const LikesProfileScreen = ({
  route,
  navigation,
  setShowTab,
}: LikesProfileProps) => {
  const [user, setUser] = useState<TUser | null>(route.params?.user)
  const [isVisibleItsAMatch, setItsAMatchVisibility] = useState<boolean>(false)

  const queryClient = useQueryClient()
  const { user: authUser } = useSelector((state: RootState) => state.auth)
  const [isScrollEnabled, setScrollEnabled] = useState<boolean>(true)
  const [isLike, setIsLike] = useState<boolean>(false)
  const [headerComponentHeight, setHeaderComponentHeight] = useState<
    number | null
  >(null)
  const [shouldOpenHeartIconAnimation, setHeartIconAnimation] =
    useState<boolean>(false)
  const [isScrolling, setScrolling] = useState<boolean>(false)
  const [scrolled, setScrolled] = useState<boolean>(false)

  const dispatch = useDispatch<AppDispatch>()
  const firstValue = useRef<Animated.Value>(new Animated.Value(0)).current
  const secondValue = useRef<Animated.Value>(new Animated.Value(0)).current
  const thirdValue = useRef<Animated.Value>(new Animated.Value(0)).current
  const discoverProfileRef = useRef()
  const headerRef = useRef()

  const animate = async (isLike: boolean, isError = false) => {
    const animations = !isLike
      ? [
          Animated.timing(firstValue, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(secondValue, {
            toValue: 1,
            duration: 250,
            useNativeDriver: true,
          }),
          Animated.timing(thirdValue, {
            toValue: 1,
            duration: 300,
            useNativeDriver: true,
          }),
          Animated.timing(thirdValue, {
            toValue: 0,
            duration: 300,
            useNativeDriver: true,
          }),
          Animated.timing(secondValue, {
            toValue: 0,
            duration: 250,
            useNativeDriver: true,
          }),
          Animated.timing(firstValue, {
            toValue: 0,
            duration: 1000,
            useNativeDriver: true,
          }),
        ]
      : [
          Animated.timing(firstValue, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(secondValue, {
            toValue: 1,
            duration: 250,
            useNativeDriver: true,
          }),
          Animated.timing(thirdValue, {
            toValue: 1,
            duration: 300,
            useNativeDriver: true,
          }),
          Animated.timing(thirdValue, {
            toValue: 0,
            duration: 300,
            useNativeDriver: true,
          }),
        ]
    Animated.sequence(animations).start(() => {
      navigateToItsAMatch(isError, isLike)
    })
    setTimeout(() => {
      setUser(null)
    }, 2300)
  }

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
        await animate(data?.liked)
      },
    }
  )

  const navigateToItsAMatch = (isError: boolean, isLike: boolean) => {
    if (!isLike || isError) {
      return navigation.goBack()
    }
    setItsAMatchVisibility(true)
  }
  // eslint-disable-next-line
  const { mutate: mutateReportOrUnmatchGrade } = useMutation(
    (body: TReportOrUnmatchUserRequest) => reportOrUnmatchUser(body),
    {
      onSuccess: async () => {
        await refetchData()
        await queryClient.invalidateQueries(['UserRecommendations'])
        dispatch(getUserInterestedThunk())
      },
      onMutate: async () => {
        setLikesDecisionVisible(false)
        dispatch(getUserInterestedThunk())
        await animate(false)
      },
    }
  )

  // eslint-disable-next-line
  const { data: reportReasonData } = useQuery<TReportReasons>(
    [`ReportReasons`],
    () => getReportReasons()
  )

  const refetchData = async () => {
    dispatch(setLoader(true))
    dispatch(getConversationsThunk())
    dispatch(getUserInterestedThunk())
    await queryClient.invalidateQueries('UserRecommendations')
    await queryClient.invalidateQueries(['Counters'])
    dispatch(setLoader(false))
  }

  const onPressLikeHandler = () => {
    // setActionType('like')
    setIsLike(true)
    // setTimeout(() => {
    setLikesDecisionVisible(false)
    // }, 500)
    // likeDecisionModalRef?.current?.onClose('like')
  }

  const handleAction = async (
    isLike: boolean,
    id?: string,
    type?: LikeType
  ) => {
    if (!isLike) {
      // setActionType('dislike')
      setIsLike(false)
      mutateUpsertGrade({
        recipient_user_id: user.id,
        liked: isLike,
        source: 'likes',
      })
      return
    }
    // setActionType('like')
    setIsLike(true)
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
    // if (!recommendedUser) {
    //   return
    // }
    // actionSheet.current.show()
  }
  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    // setContentScrollY(e.nativeEvent.contentOffset.y)
    scrollY.current = e?.nativeEvent?.contentOffset?.y
    const scrollSensitivity = 4 / 3
    const offset = e.nativeEvent.contentOffset.y / scrollSensitivity
    const scrolledPercent = (offset * 100) / SCREEN_HEIGHT

    if (scrolledPercent > 4 && !scrolled) {
      setScrolled(true)
    } else if (scrolledPercent < 4 && scrolled) {
      setScrolled(false)
    }
    const scrollDown = prevOffset && offset > 0 && prevOffset < offset

    prevOffset = offset
    setShowTab(!scrollDown)
  }
  const scrollViewRef = useRef()
  const scrollY = useRef(0) as MutableRefObject<number>

  return (
    <>
      <View>
        <LikesYouHeader
          scrolled={scrolled}
          ref={headerRef}
          setHeaderComponentHeight={setHeaderComponentHeight}
          navigation={navigation}
        />
        <Reanimated.ScrollView
          decelerationRate={
            Platform.OS == 'android' ? ANDROID_SCROLL_SPEED : 'normal'
          }
          style={{ marginTop: STATUSBAR_HEIGHT }}
          showsVerticalScrollIndicator={false}
          scrollEventThrottle={20}
          onScroll={onScroll}
          scrollEnabled={isScrollEnabled}
          keyboardDismissMode={'interactive'}
          ref={scrollViewRef}
          onMomentumScrollEnd={() => setScrolling(false)}
          onMomentumScrollBegin={() => setScrolling(true)}>
          {user && (
            <View style={styles.marginHorizontal20}>
              <Animated.View
                style={[
                  {
                    zIndex: firstValue.interpolate({
                      inputRange: [0, 0.5, 1],
                      outputRange: [0, 0, -10],
                    }),
                    opacity: firstValue.interpolate({
                      inputRange: [0, 0.5, 1],
                      outputRange: [1, 0.5, 0],
                    }),
                  },
                  {
                    transform: [
                      {
                        translateY: firstValue.interpolate({
                          inputRange: [0, 0.5, 1],
                          outputRange: [0, 50, 100],
                        }),
                      },
                    ],
                  },
                ]}>
                {user.liked_image_id && (
                  <CommentedPicture
                    isSuperLike={user?.super_like}
                    paddingHorizontal={0}
                    comment={
                      user.comment ||
                      (user?.super_like
                        ? translate('likesDecision.sent_You_A_superlike')
                        : translate('likesDecision.liked_your_photo')) ||
                      ''
                    }
                    liked_image_id={user.liked_image_id}
                    me={authUser as RecommendedUser}
                  />
                )}
                <DiscoverProfile
                  user={{ ...user, interested: true }}
                  onPressLike={(id: string, type: LikeType) =>
                    openLikesDecision(id, type)
                  }
                  from="likes"
                  id={selectedMedia?.id as string}
                  type={selectedMedia?.type as 'image' | 'quote'}
                  hideUserTitle={false}
                  setLikesDecisionVisible={setLikesDecisionVisible}
                  showActionSheet={showActionSheet}
                  setShowTab={setShowTab}
                  mutateUpsertGrade={mutateUpsertGrade}
                  setScrollEnabled={setScrollEnabled}
                  hideLikeButton={true}
                  ref={discoverProfileRef}
                  sendLike={onPressLikeHandler}
                  hideHeartIcon={true}
                  headerHeight={headerComponentHeight}
                  discoveryHeaderRef={headerRef}
                  setHeartIconAnimation={setHeartIconAnimation}
                  parenScrollViewRef={scrollViewRef}
                  isMatchDecision={true}
                  updateScrollYPosition={() => {
                    setContentScrollY(scrollY.current)
                  }}
                />
              </Animated.View>
              {!isLike && (
                <ProfileAnimation
                  type={'dislike'}
                  secondValue={secondValue}
                  thirdValue={thirdValue}
                />
              )}
            </View>
          )}
        </Reanimated.ScrollView>
      </View>
      {!isLikesDecisionVisible && (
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
      )}
      {shouldOpenHeartIconAnimation && (
        <HeartIconAnimation
          isMatch={true}
          setItsAMatchVisibility={setItsAMatchVisibility}
          nextRecommendation={() => {
            setCurrentRecommendationIndex(currentRecommendationIndex + 1)
          }}
          setHeartIconAnimation={setHeartIconAnimation}
        />
      )}

      <ItsAMatch
        isVisible={isVisibleItsAMatch}
        navigation={navigation}
        setVisibility={(value) => {
          navigation.goBack()
          setItsAMatchVisibility(value)
        }}
        from="like"
      />
    </>
  )
}

export default LikesProfileScreen
