import React, {
  useState,
  useEffect,
  useRef,
  MutableRefObject,
  useMemo,
} from 'react'
import {
  Animated,
  View,
  StatusBar,
  SafeAreaView,
  StyleSheet,
  Alert,
  NativeModules,
  TouchableOpacity,
  Platform,
} from 'react-native'

import { useMutation, useQuery, useQueryClient } from 'react-query'

import Reanimated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated'
import { storage } from '../../utils/storage'
import { calculateMilesAway } from '../../utils/miles-away'
import { getUserRecommendations, updateUserProfile } from '../../fetchers/users'
import {
  upsertGrade,
  reportOrUnmatchUser,
  getReportReasons,
} from '../../fetchers/grades'
import {
  RecommendedUser,
  TUser,
  TUserUpdateRequest,
} from '../../fetchers/users.types'
import {
  TUpsertGradeRequest,
  TUpsertGradeResponse,
  TReportOrUnmatchUserRequest,
  TReportReasons,
} from '../../fetchers/grades.types'

import PreferenceModal from '../../components/PreferenceModal'
import { ReportIcon, DiscoverPreferenceContainer } from './Discover.styled'

import DiscoverEmptyState from './components/DiscoverEmptyState'

import DiscoverProfile, { LikeType } from '../../components/DiscoverProfile'

import DiscoverHeader from '../../navigation/components/DiscoverHeader'
import DotIcon from '../../assets/icons/elipses.png'
import { DiscoverProps, TTaskItem, TTasks } from '.'
import { Subscription } from '../Settings/SubscriptionModal'
import { useSelector } from 'react-redux'
import { AppDispatch, RootState } from '../../store'
import { useDispatch } from 'react-redux'
import {
  getUserThunk,
  setNumberOfLikesSentIncrementThunk,
  setUser,
  updateReferAward,
  updateRefreshNotificationVisibility,
} from '../../store/user'
import {
  getConversationsThunk,
  setLoader,
  updateMatchedApiResponse,
} from '../../store/matches'
import { useSendbirdContext } from '../../contexts/senbird'
import {
  AMPLITUDE_DISLIKE,
  AMPLITUDE_LIKE,
  AMPLITUDE_MATCH,
  SCREEN_HEIGHT,
  IS_OUT_OF_LIKES,
} from '../../constants'
import { HowToReachSurveyModal } from './components/DiscoverySurveyModal/SurveyModal'
import { KEY_NUMBER_OF_LIKES } from './components/DiscoverySurveyModal/Survey.constant'
import { RefreshNotification } from './components/RefreshNotification'
import { Color } from '../../theme/color'

import { AppEventsLogger } from 'react-native-fbsdk-next'

import { captureException } from '../../utils/sentry'
import { SENTRY_LOG } from '../../constants/sentryLog'
import { translate } from '../../i18n'
import { getUserRemainingLikes } from '../../fetchers/likes'
import { QUERY_USER_REMAINING_LIKES } from '../../constants/queries'
import { NotifyMe } from './components/NotifyMe.prompt'
import { Feedback } from '../../components/Feedback/Feedback'

import { ActionSheetInDiscover } from '../../components/ActionSheet/ActionSheetInDiscover'
import { ampli } from '../../ampli'
import { getUserInterestedThunk } from '../../store/likes'
import { SendSuperLikesAnimation } from '../LikesDecision/SendSuperLikesAnimation'

import { useLocations } from '../../hooks/use-locations/useLocations'

import { GatherAnimationLogo } from '../Splash/GatherAnimationLogo'
import { MainContainer } from '../Splash/Splash.styled'
import { Z_INDEX_DISCOVER_FULL_SCREEN_LOADER } from '../../constants/animation'

import { setSubscriptionVisibility } from '../../store/common'
import { Box } from '../../components/Box'

import { UserInPauseMode } from './components/UserInPauseMode'
import { palette } from '../../theme'
import LinearGradient from 'react-native-linear-gradient'

const DiscoverScreen = ({ navigation, setShowTab }: DiscoverProps) => {
  const MINIMUM_NUMBER_OF_LIKES_SENT = 5
  const NUMBER_OF_DAYS_TO_SEE_SURVEY_AGAIN = 240 * 60 * 60 * 1000 // 10 days to MS
  const { StatusBarManager } = NativeModules
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const actionSheet: any = useRef()
  // const discoverProfileRef = useRef()
  const queryClient = useQueryClient()
  const [isSubscriptionVisible, setIsSubscriptionVisible] =
    useState<boolean>(false)
  const [isLoading, setLoading] = useState(false)

  const [showPreferenceModal, setShowPreferenceModal] = useState<boolean>(false)

  const [isSurveyVisible, setSurveyVisible] = useState<boolean>(false)
  // const [isThankYou, setIsThankYou] = useState<boolean>(false)
  // const [recommendations, ] = useState<RecommendedUser[]>([])
  const recommendations = useRef([])
  const seenRecommendations = useRef([])
  // const [currentRecommendationIndex, setCurrentRecommendationIndex] =
  //   useState<number>(0)
  const [recommendedUser, setRecommendedUser] =
    useState<RecommendedUser | null>(null)
  const dispatch = useDispatch<AppDispatch>()
  const [isVisibleRating, setVisibleRating] = useState<boolean>(false)
  const [ratingVisibleType, setRatingVisibleType] = useState<
    'initial' | 'twoWeeks' | 'fourWeeks' | null
  >(null)
  // const [isLikesDecisionVisible, setLikesDecisionVisible] =
  //   useState<boolean>(false)
  const [selectedMedia, setLikesMedia] = useState<{
    id: string
    type: 'image' | 'quote'
  } | null>(null)
  const [isSendLikeAnimationVisible, setSendSuperLikeAnimation] =
    useState<boolean>(false)

  // const [headerComponentHeight, setHeaderComponentHeight] = useState<
  //   number | null
  // >(null)
  const {
    isRefreshTokenLoading,
    user,
    numberOfLikesSent,
    token,
    shouldRefreshLikesPromptShow,
    isAwardedAsReferee,
    isAwardedAsReferrer,
    check_screens,
    awards,
    howToReachSurveySeenSequence,
  } = useSelector((state: RootState) => state.auth)
  const tasks = useRef([]) as MutableRefObject<TTasks>
  const isInitializationCompleted = useRef(false) as MutableRefObject<boolean>
  const { subscription = null } = user || {}
  const { conversations } = useSelector((state: RootState) => state.matches)
  const { isImageLoading, isSubscriptionVisibleFromEmail } = useSelector(
    (state: RootState) => state.commonStore
  )

  const { setUser: setUserInSendBird, setConversations } = useSendbirdContext()

  const [isOutOfLikes, setOutOfLikes] = useState(false)

  const headerZIndex = useSharedValue(0)
  const headerStyle = useAnimatedStyle(() => ({
    opacity: interpolate(headerZIndex.value, [0, 1], [0, 1]),
    zIndex: interpolate(headerZIndex.value, [0, 1], [-10, 99999]),
  }))
  useLocations()

  const { data: remainingLikesData } = useQuery({
    queryKey: [QUERY_USER_REMAINING_LIKES, user?.id],
    queryFn: () => getUserRemainingLikes(),
    onError: (error) => {
      captureException(error as Error, '', '')
    },
  })

  const showRatePopup = (sequence: number) => {
    if (sequence == 0) {
      setRatingVisibleType('initial')
    } else {
      setRatingVisibleType('fourWeeks') // update the variable to 50th match
    }
    setTimeout(() => {
      setVisibleRating(true)
      tasks.current = tasks.current.map((item) => {
        return item
      })
    }, 3000)
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve('Done')
      }, 4000) //we can dynamically set timeout
    })
  }

  useEffect(() => {
    if (
      check_screens?.length &&
      check_screens.includes('referral_premium1_expired') &&
      !user?.has_seen_referral_premium1_expired
    ) {
      tasks.current.push({
        type: 'referral_premium1_expired',
        status: 'pending',
        payload: {
          sequence: tasks.current.length,
        },
      })
    }
  }, [check_screens])

  useEffect(() => {
    if (!user?.has_responded_rating_prompt && conversations?.data?.length) {
      const numberOfConversations = conversations?.data?.length

      switch (numberOfConversations) {
        case 1:
          if (!user?.has_seen_rating_prompt_initial) {
            tasks.current.push({
              type: 'RATING_PUP_UP',
              status: 'pending',
              payload: {
                sequence: 0,
              },
            })
          }
          break
        case 50:
          if (!user?.has_seen_rating_prompt_4_weeks) {
            tasks.current.push({
              type: 'RATING_PUP_UP',
              status: 'pending',
              payload: {
                sequence: 1,
              },
            })
          }
          break
      }
    }
  }, [conversations?.data?.length])

  useEffect(() => {
    let isMounted = true
    if (!remainingLikesData) {
      return
    }
    const { regular } = remainingLikesData
    if (regular == -1) return
    if (regular <= 0) {
      if (isMounted) setOutOfLikes(true)
    } else {
      if (isMounted) setOutOfLikes(false)
    }
    return () => {
      isMounted = false
    }
  }, [remainingLikesData?.regular, remainingLikesData?.super])

  useEffect(() => {
    let isMounted = true
    if (!user) return
    if (isMounted) {
      setUserInSendBird(user)
      dispatch(setUser(user))
      ampli.identify(undefined, { metro: user?.metro?.name })
    }

    return () => {
      isMounted = false
    }
  }, [user])

  useEffect(() => {
    let isMounted = true
    if (conversations) {
      if (isMounted) {
        setConversations(conversations)
      }
    }
    return () => {
      isMounted = false
    }
  }, [conversations?.data])

  const init = async () => {
    if (user?.mobile_number) {
      const numCachedLikes = await storage.getString(
        KEY_NUMBER_OF_LIKES(user?.mobile_number)
      )
      if (numCachedLikes) {
        dispatch(setNumberOfLikesSentIncrementThunk(parseInt(numCachedLikes)))
      }
    }
  }

  const firstValue = useRef(new Animated.Value(0)).current

  const {
    refetch: refetchUserRecommendations,
    isLoading: loadingUserRecommendations,
  } = useQuery<RecommendedUser[], Error>({
    queryKey: ['UserRecommendations'],
    queryFn: () => getUserRecommendations(),
    enabled: !!token && !user?.paused,
    cacheTime: 0,
    onSuccess: async (response: RecommendedUser[]) => {
      if (response && response?.length >= 0) {
        setRecommendations(response)
      }
    },
    onError: (err) => {
      captureException(err as Error, SENTRY_LOG.RECOMMENDATION_API_ERROR, '')
    },
  })

  const refetchRecommendations = async () => {
    if (!user?.paused) {
      await refetchUserRecommendations()
    }
  }

  useEffect(() => {
    let isMounted = true
    if (!loadingUserRecommendations) {
      if (recommendations?.current?.length && !isImageLoading) {
        if (isMounted) isInitializationCompleted.current = true
      } else if (recommendations?.current.length == 0) {
        if (isMounted) isInitializationCompleted.current = true
      }
    }
    return () => {
      isMounted = false
    }
  }, [loadingUserRecommendations, isImageLoading, recommendations?.current])

  const runTask = (index?: number): Promise<boolean> => {
    return new Promise((resolve) => {
      const task: TTaskItem = tasks.current[index || 0]
      switch (task.type) {
        case 'RATING_PUP_UP':
          showRatePopup(task?.payload?.sequence || 0).then(() => resolve(true))
          tasks.current[index || 0].status = 'done'
          break
        case 'referral_premium1_expired':
          navigation.navigate('REFER', { screen: 'Expire30DayTrial' })
          setTimeout(() => {
            resolve(true)
          }, 3000)
          break
        case 'premium1':
          navigation.navigate('REFER', {
            screen: 'REFERRAL_RESPONSE',
            params: {
              type: 'success',
            },
          })
          setTimeout(() => {
            resolve(true)
          }, 3000)
          break
        case 'premium1_failed':
          navigation.navigate('REFER', {
            screen: 'REFERRAL_RESPONSE',
            params: {
              type: 'fail',
            },
          })
          setTimeout(() => {
            resolve(true)
          }, 3000)
          break
      }
    })
  }
  async function runPromisesSequentially(
    promises: (() => Promise<boolean>)[]
  ): Promise<void> {
    for (const promiseFn of promises) {
      await promiseFn()
    }
  }

  useEffect(() => {
    let isMounted = true
    if (isInitializationCompleted?.current) {
      const pending_tasks = tasks.current
        .filter((item) => item.status == 'pending')
        .map((_, index) => {
          return () => runTask(index)
        })
      if (isMounted) runPromisesSequentially(pending_tasks)
    }
    return () => {
      isMounted = false
    }
  }, [isInitializationCompleted?.current])

  const { data: reportReasonData } = useQuery<TReportReasons>({
    queryKey: [`ReportReasons`],
    queryFn: () => getReportReasons(),
  })

  /**
   * Sends analytics to Amplitude and FB
   * @param recommendedUser
   * @param response
   */
  const sendGradeAnalytics = async (
    user: TUser,
    recommendedUser: TUser,
    response: TUpsertGradeResponse
  ) => {
    const eventParams = {
      location: recommendedUser.location || 'unknown',
      profile_miles_away: calculateMilesAway(recommendedUser, user),
      profile_age: recommendedUser.age || 'unknown',
      mode: recommendedUser.match_mode || 'unknown',
      preference_age_range_low: user.preferences?.min_age || 'unknown',
      preference_age_range_high: user.preferences?.max_age || 'unknown',
      preference_distance: user.preferences?.max_distance || 'unknown',
      sourceUserId: recommendedUser?.mobile_number || 'unknown',
    }

    if (response.liked) {
      ampli.like(eventParams)

      AppEventsLogger.logEvent(AMPLITUDE_LIKE, eventParams)
    } else {
      ampli.dislike(eventParams)

      AppEventsLogger.logEvent(AMPLITUDE_DISLIKE, eventParams)
    }

    if (response.matched_user) {
      ampli.match(eventParams)
      const eventProperties = {
        location: recommendedUser.location || 'unknown',
        mode: recommendedUser.match_mode || 'unknown',
        sourceUserId: user.mobile_number,
        targetUserId: recommendedUser?.mobile_number,
      }
      ampli.initiateNewConversation(eventProperties)
      ampli.sendMessage(eventProperties)
      AppEventsLogger.logEvent(AMPLITUDE_MATCH, eventParams)
    }
  }
  // const rootOpacityChange = (value: number, duration: number, delay?: number) => {
  //   if (delay) {
  //     discoverContentOpacity.value = withDelay(delay, withTiming(value, { duration }))
  //     return
  //   }
  //   discoverContentOpacity.value = withTiming(value, { duration })
  // }
  const nextRecommendation = () => {
    // setContentScrollY(0)
    // topRef?.current?.scrollTo({
    //   y: 0,
    // })
    // setCurrentRecommendationIndex(currentRecommendationIndex + 1)

    const data = [...recommendations.current]

    data.shift()
    data.forEach((item) => {
      if (seenRecommendations?.current.includes(item.id)) {
        data.shift()
      }
    })

    setRecommendations(data)
    if (data?.length > 0) {
      setRecommendedUser(data[0])
      seenRecommendations?.current?.push(data[0].id)
    } else {
      setRecommendedUser(null)
    }
  }

  const { mutate: mutateUpsertGrade } = useMutation(
    (body: TUpsertGradeRequest) => upsertGrade(body),
    {
      onSuccess: async (response: TUpsertGradeResponse) => {
        if (recommendations?.current?.length <= 2) {
          refetchRecommendations()
        }
        dispatch(setLoader(false))
        dispatch(setNumberOfLikesSentIncrementThunk(null))
        dispatch(updateMatchedApiResponse(response))
        dispatch(getUserThunk()) // should open survey modal or not based on updated user data
        await queryClient.invalidateQueries({
          queryKey: [QUERY_USER_REMAINING_LIKES],
        })
        await queryClient.invalidateQueries({ queryKey: ['Counters'] })
        if (response.matched_user) {
          dispatch(getConversationsThunk())
          await queryClient.invalidateQueries({ queryKey: ['Matches'] })
        }
        if (most_recent_viewed_user.current) {
          if (user)
            await sendGradeAnalytics(
              user,
              most_recent_viewed_user.current,
              response
            )
        }
        if (most_recent_viewed_user?.current?.interested) {
          dispatch(getUserInterestedThunk())
        }
      },
      // eslint-disable-next-line
      onError: async (err: any) => {
        await queryClient.invalidateQueries({
          queryKey: [QUERY_USER_REMAINING_LIKES],
        })
        if (err?.response?.data?.msg === 'Out of likes') {
          await storage.setObject(IS_OUT_OF_LIKES, true)
          setOutOfLikes(true)
        } else {
          captureException(
            err?.response?.data?.msg
              ? new Error(err?.response?.data?.msg)
              : new Error(JSON.stringify(err?.response?.data)),
            SENTRY_LOG.UPSERT_GRADE_API_ERROR,
            ''
          )
        }
        await refetchRecommendations()
      },
      onMutate: () => {
        dispatch(setLoader(true))
        most_recent_viewed_user.current = recommendedUser
      },
      onSettled: () => {
        dispatch(setLoader(false))
        setTimeout(() => {
          setShowTab(true)
        }, 2000)
      },
    }
  )

  const { mutate: mutateReportOrUnmatchGrade } = useMutation(
    (body: TReportOrUnmatchUserRequest) => reportOrUnmatchUser(body),
    {
      onSuccess: async (res) => {
        dispatch(getConversationsThunk())

        if (res && !res.reported) {
          Alert.alert(
            translate('common.Submitted'),
            translate('discover.successMessageOnBlock')
          )
        } else {
          Alert.alert(
            translate('common.Submitted'),
            translate('discover.successMessageOnReport')
          )
        }
        await refetchRecommendations()
        dispatch(getUserInterestedThunk())
      },
      onError: (error) => {
        captureException(error as Error, '', '')
      },
    }
  )

  const { mutate: mutateUpdateUserProfile } = useMutation(
    (body: TUserUpdateRequest) => updateUserProfile(body),
    {
      onSuccess: (response: TUser) => {
        if (response.tutorial_watched) {
          dispatch(getUserThunk())
        }
      },
    }
  )

  useEffect(() => {
    let isMounted = true
    if (!isRefreshTokenLoading) {
      if (isMounted) dispatch(getUserThunk())
      if (!user?.paused) {
        refetchUserRecommendations().then((response) => {
          if (response?.data) {
            if (isMounted) setRecommendations(response?.data)
          }
        })
      }
    }
    return () => {
      isMounted = false
    }
  }, [isRefreshTokenLoading])
  const setRecommendations = (data: [RecommendedUser]) => {
    recommendations.current = data
    if (!recommendedUser && data?.length) {
      setRecommendedUser(data[0])

      seenRecommendations?.current?.push(data[0].id)
    }
  }

  {
    /** All Control Functions */
  }
  const controlHeaderVisibility = (value: number, duration = 300) => {
    headerZIndex.value = withTiming(value, { duration })
  }

  {
    /** End of control functions */
  }
  const scrollPercentRef = useRef(0)
  const most_recent_viewed_user = useRef(null)
  useEffect(() => {
    let isMounted = true
    if (Platform.OS == 'android') {
      if (scrollPercentRef?.current > 4) {
        // headerZIndex.value = withTiming(1, { duration: 300 })
        if (isMounted) controlHeaderVisibility(1)
      }
    }
    return () => {
      isMounted = false
    }
  }, [scrollPercentRef.current])

  useEffect(() => {
    let isMounted = true
    if (recommendedUser) {
      const milesAway = user
        ? calculateMilesAway(user, recommendedUser)
        : undefined
      if (isMounted)
        ampli.profileShown({
          location: recommendedUser.location,
          mode: recommendedUser.match_mode,
          profile_age: recommendedUser.age,
          preference_age_range_low: recommendedUser.preferences?.min_age,
          preference_age_range_high: recommendedUser.preferences?.max_age,
          preference_distance: recommendedUser.preferences?.max_distance,
          profile_miles_away: milesAway,
          remaining_recommendations: recommendations?.current?.length || 0,
        })
    }
    return () => {
      isMounted = false
    }
  }, [recommendedUser])

  useEffect(() => {
    dispatch(getUserThunk())
    init()
  }, [])

  useEffect(() => {
    let isMounted = true
    const surveyProcessing = async () => {
      setTimeout(() => {
        if (isMounted) {
          setSurveyVisible(true)
        }
      }, 1500)
    }
    if (!user?.has_seen_survey) {
      if (
        numberOfLikesSent &&
        numberOfLikesSent >= MINIMUM_NUMBER_OF_LIKES_SENT
      ) {
        if (howToReachSurveySeenSequence?.length) {
          const recentSeenTime =
            howToReachSurveySeenSequence[
              howToReachSurveySeenSequence.length - 1
            ].time
          const difference = new Date().getTime() - recentSeenTime

          if (difference > NUMBER_OF_DAYS_TO_SEE_SURVEY_AGAIN) {
            // 10 days to MS
            surveyProcessing()
          }
        } else {
          surveyProcessing()
        }
      }
    }
    return () => {
      isMounted = false
    }
  }, [user?.has_seen_survey, numberOfLikesSent])

  useEffect(() => {
    let isMounted = true
    if (isAwardedAsReferee || isAwardedAsReferrer) {
      setTimeout(() => {
        if (isMounted) dispatch(updateReferAward('reset'))
      }, 7000)
    }
    return () => {
      isMounted = false
    }
  }, [isAwardedAsReferee, isAwardedAsReferrer])

  useEffect(() => {
    let isMounted = true
    if (isOutOfLikes && !shouldRefreshLikesPromptShow) {
      if (isMounted) dispatch(updateRefreshNotificationVisibility(true))
    }
    return () => {
      isMounted = false
    }
  }, [isOutOfLikes])

  useEffect(() => {
    let isMounted = true
    if (isSubscriptionVisibleFromEmail && user?.subscription && isMounted) {
      Alert.alert(
        'Subscription',
        'You are already enrolled as a premium user.',
        [
          {
            text: 'OK',
            onPress: () => dispatch(setSubscriptionVisibility(false)),
          },
        ]
      )
      return
    }
    if (isSubscriptionVisibleFromEmail && !user?.subscription) {
      if (isMounted) setIsSubscriptionVisible(true)
    }
    return () => {
      isMounted = false
    }
  }, [isSubscriptionVisibleFromEmail])
  useEffect(() => {
    let isMounted = true
    if (isMounted) refetchRecommendations()
    return () => {
      isMounted = false
    }
  }, [user?.paused])

  useMemo(() => {
    if (awards == 'premium1') {
      navigation.navigate('REFER', {
        screen: 'REFERRAL_RESPONSE',
        params: {
          type: 'success',
        },
      })
    } else if (awards == 'premium1_failed') {
      navigation.navigate('REFER', {
        screen: 'REFERRAL_RESPONSE',
        params: {
          type: 'fail',
        },
      })
    }
  }, [awards])

  const showActionSheet = async () => {
    if (!recommendedUser) {
      return
    }
    actionSheet?.current?.show()
  }

  const onPressLikeHandler = () => {
    // setLikesDecisionVisible(false)
  }

  const openLikesDecision = (id: string, type: LikeType) => {
    // setLikesDecisionVisible(true)
    setLikesMedia({ id, type })
  }

  const isNotificationVisible = (): boolean | 'notify' => {
    if (!user || !user?.subscription) return false

    const { push_enabled_likes_refresh, email_enabled_likes_refresh } =
      user as TUser
    if (
      push_enabled_likes_refresh &&
      email_enabled_likes_refresh &&
      isOutOfLikes
    ) {
      return true
    } else if (
      (!push_enabled_likes_refresh || !email_enabled_likes_refresh) &&
      isOutOfLikes
    ) {
      return 'notify'
    } else {
      return false
    }
  }
  const MyStatusBar = ({
    backgroundColor,
    height,
    ...props
  }: {
    backgroundColor: string
    height: string | number
  }) => (
    <View style={[{ height: height }, { backgroundColor }]}>
      <SafeAreaView>
        <StatusBar translucent backgroundColor={backgroundColor} {...props} />
      </SafeAreaView>
    </View>
  )

  const refreshNotificationMessage = isAwardedAsReferee
    ? translate('refer.congrats_as_referee')
    : isAwardedAsReferrer
    ? translate('refer.congrats_as_referrer')
    : translate('discover.willNotifyWhenLikeRefresh')
  const discoverStyleOpacity = useSharedValue(1)
  const discoverStyleContainerStyle = useAnimatedStyle(() => ({
    opacity: discoverStyleOpacity.value,
    // position: discoverStyleOpacity.value < 1 ? 'absolute' : 'relative',
  }))

  if (user?.paused) {
    return (
      <UserInPauseMode
        unpauseAction={() => {
          mutateUpdateUserProfile({
            paused: false,
          })
        }}
      />
    )
  }

  return (
    <LinearGradient
      style={styles.container}
      colors={[palette.white, palette.gradientBg]}
      locations={[0.5, 0.75]}>
      <MyStatusBar
        height={
          (isNotificationVisible() && shouldRefreshLikesPromptShow) ||
          (isNotificationVisible() == true && !shouldRefreshLikesPromptShow) ||
          isAwardedAsReferee ||
          isAwardedAsReferrer
            ? StatusBarManager.HEIGHT
            : 0
        }
        backgroundColor={
          (isNotificationVisible() === true && shouldRefreshLikesPromptShow) ||
          isAwardedAsReferee ||
          isAwardedAsReferrer
            ? Color.PURPLE
            : Color.WHITE
        }></MyStatusBar>
      {isSendLikeAnimationVisible && (
        <SendSuperLikesAnimation
          firstValue={firstValue}
          stopAnimation={() => {
            // setIsMatch(false)
            setCurrentRecommendationIndex(currentRecommendationIndex + 1)
            setSendSuperLikeAnimation(false)
          }}
        />
      )}

      <HowToReachSurveyModal
        setSurveyVisible={setSurveyVisible}
        isVisible={isSurveyVisible}
      />
      {(isNotificationVisible() === true && shouldRefreshLikesPromptShow) ||
      isAwardedAsReferee ||
      isAwardedAsReferrer ? ( // test the congrats design first
        <RefreshNotification
          hasIcon={isAwardedAsReferee || isAwardedAsReferrer ? false : true}
          message={refreshNotificationMessage}
        />
      ) : null}
      {isNotificationVisible() == true && !shouldRefreshLikesPromptShow && (
        <NotifyMe />
      )}

      {
        <Reanimated.View style={headerStyle}>
          <DiscoverHeader
            // headerComponentHeight={headerComponentHeight}

            title={translate('discover.discover')}
            // setHeaderComponentHeight={setHeaderComponentHeight}
            remove={!!recommendedUser}
            // scrolled={scrolled?.current}
            name={recommendedUser?.first_name}
            renderIcon={
              <DiscoverPreferenceContainer>
                <TouchableOpacity
                  style={styles.reportIcon}
                  onPress={showActionSheet}>
                  <ReportIcon source={DotIcon} />
                </TouchableOpacity>
              </DiscoverPreferenceContainer>
            }
          />
        </Reanimated.View>
      }

      <>
        <Reanimated.View>
          {!loadingUserRecommendations && (
            <Box>
              <Reanimated.View style={discoverStyleContainerStyle}>
                <DiscoverProfile
                  renderComponent={() => {
                    return (
                      // <Animated.View style={{ height: SCREEN_HEIGHT }}>
                      <DiscoverEmptyState
                        isLocationEnabled={true}
                        onPreferencePopup={() => setShowPreferenceModal(true)}
                      />
                      // </Animated.View>
                    )
                  }}
                  isEmpty={!recommendedUser && !loadingUserRecommendations}
                  setLoading={setLoading}
                  nextRecommendation={nextRecommendation}
                  hasCommentedElement={
                    recommendedUser?.interested &&
                    (recommendedUser?.liked_image_id ||
                      recommendedUser?.liked_quote_id)
                      ? true
                      : false
                  }
                  controlHeaderVisibility={(v: number, duration = 300) => {
                    controlHeaderVisibility(v, duration)
                  }}
                  mutateUpsertGrade={mutateUpsertGrade}
                  from={'discover'}
                  id={selectedMedia?.id as string}
                  type={selectedMedia?.type}
                  // setLikesDecisionVisible={setLikesDecisionVisible}
                  setShowTab={setShowTab}
                  showActionSheet={showActionSheet}
                  sendLike={onPressLikeHandler}
                  // headerHeight={headerComponentHeight}
                  // ref={discoverProfileRef}
                  user={recommendedUser}
                  onPressLike={openLikesDecision}
                  isOutOfLikes={isOutOfLikes}
                  hideLikeButton={recommendedUser?.interested}
                  remainingSuperLikes={remainingLikesData?.super as number}
                  setSendSuperLikeAnimation={(v: boolean) => {
                    setSendSuperLikeAnimation(v)
                  }}
                  // parenScrollViewRef={topRef}

                  isMatchDecision={recommendedUser?.interested}
                  mutateUpdateUserProfile={mutateUpdateUserProfile}
                  isSubscribe={subscription?.is_subscribed}
                />
              </Reanimated.View>
            </Box>
          )}
        </Reanimated.View>
      </>

      {showPreferenceModal && (
        <PreferenceModal
          visible={showPreferenceModal}
          onRequestClose={() => setShowPreferenceModal(false)}
          userRecommendation={recommendedUser}
        />
      )}
      {/* <Test ref={discoverProfileRef} /> */}
      <ActionSheetInDiscover
        actionSheet={actionSheet}
        mutateReportOrUnmatchGrade={mutateReportOrUnmatchGrade}
        recommendedUser={recommendedUser}
        reportReasonData={reportReasonData}
        user={user}
      />
      {isSubscriptionVisible && (
        <Subscription
          close={() => {
            setIsSubscriptionVisible(false)
            dispatch(setSubscriptionVisibility(false))
          }}
          isSubscriptionVisible={isSubscriptionVisible}
        />
      )}

      <Feedback
        ratingVisibleType={ratingVisibleType}
        isVisible={isVisibleRating}
        setVisibleRating={setVisibleRating}
      />

      {loadingUserRecommendations ||
      (recommendations?.current?.length && isImageLoading) ||
      isLoading ? (
        <MainContainer style={styles.loaderAnimationStyle}>
          <GatherAnimationLogo />
        </MainContainer>
      ) : null}
    </LinearGradient>
  )
}

export default DiscoverScreen

export const styles = StyleSheet.create({
  reportIcon: { alignSelf: 'center', paddingRight: 15 },
  // eslint-disable-next-line
  marginHorizontal20: { marginHorizontal: 20 },
  loaderAnimationStyle: {
    zIndex: Z_INDEX_DISCOVER_FULL_SCREEN_LOADER,
    width: '100%',
    height: '100%',
    position: 'absolute',
    paddingTop: SCREEN_HEIGHT / 3,
  },
  container: { height: SCREEN_HEIGHT, padding: 0, margin: 0 },
})
