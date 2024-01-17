import React, {
  useState,
  useEffect,
  useRef,
  MutableRefObject,
  useMemo,
} from 'react'
import {
  Animated,
  NativeScrollEvent,
  NativeSyntheticEvent,
  View,
  StatusBar,
  SafeAreaView,
  StyleSheet,
  Alert,
  RefreshControl,
  NativeModules,
  TouchableOpacity,
  Platform,
} from 'react-native'

import { useMutation, useQuery, useQueryClient } from 'react-query'

import Reanimated, {
  interpolate,
  useAnimatedRef,
  useAnimatedStyle,
  useScrollViewOffset,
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
import {
  DiscoverEmptyContainer,
  ReportIcon,
  DiscoverPreferenceContainer,
} from './Discover.styled'

import DiscoverEmptyState from './components/DiscoverEmptyState'

import RoundButton from '../../components/RoundButton'
import DislikeIcon from '../../assets/icons/dislike_2.png'
import MessageIconRegular from '../../assets/icons/match_icon.png'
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
  SCREEN_WIDTH,
  IS_OUT_OF_LIKES,
} from '../../constants'
import { HowToReachSurveyModal } from './components/DiscoverySurveyModal/SurveyModal'
import { KEY_NUMBER_OF_LIKES } from './components/DiscoverySurveyModal/Survey.constant'
import { RefreshNotification } from './components/RefreshNotification'
import { Color } from '../../theme/color'

import { AppEventsLogger } from 'react-native-fbsdk-next'
import * as Sentry from '@sentry/react-native'

import { captureException } from '../../utils/sentry'
import { SENTRY_LOG } from '../../constants/sentryLog'
import { translate } from '../../i18n'
import { getUserRemainingLikes } from '../../fetchers/likes'
import { QUERY_USER_REMAINING_LIKES } from '../../constants/queries'
import { NotifyMe } from './components/NotifyMe.prompt'
import { Feedback } from '../../components/Feedback/Feedback'

import { ActionSheetInDiscover } from '../../components/ActionSheet/ActionSheetInDiscover'
import { ampli } from '../../ampli'
import {
  getUserInterestedThunk,
  updateRecommendations,
} from '../../store/likes'
import { SendSuperLikesAnimation } from '../LikesDecision/SendSuperLikesAnimation'

import { useLocations } from '../../hooks/use-locations/useLocations'

import { GatherAnimationLogo } from '../Splash/GatherAnimationLogo'
import { MainContainer } from '../Splash/Splash.styled'
import {
  contentScrollY,
  DURATION_C,
  SCROLL_VIEW_TOP_DISCOVER,
  // setContentScrollY,
  Z_INDEX_DISCOVER_FULL_SCREEN_LOADER,
} from '../../constants/animation'

import { isIOS, mergeRecommendations } from '../../utils/helper'
import { useIsFocused } from '@react-navigation/native'
import { PermissionHandler } from '../../utils/permission-handler'
import { setSubscriptionVisibility } from '../../store/common'
import { Box } from '../../components/Box'
import { CommentedElement } from '../../components/CommentedElement/index'
import { ElementWithCommentsWrapper } from './components/ElementWithCommentsWrapper'

import { LikeSkipMatchAnimation } from '../../components/LikeSkipMatchAnimation'
import { UserInPauseMode } from './components/UserInPauseMode'
import { palette } from '../../theme'
import LinearGradient from 'react-native-linear-gradient'
let prevOffset = 0


let TEMP_VALUE_IS_SCROLL_DOWN =false
const DiscoverScreen = ({ navigation, setShowTab }: DiscoverProps) => {
  const MINIMUM_NUMBER_OF_LIKES_SENT = 5
  const NUMBER_OF_DAYS_TO_SEE_SURVEY_AGAIN = 240 * 60 * 60 * 1000 // 10 days to MS
  const { StatusBarManager } = NativeModules
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const actionSheet: any = useRef()
  const discoverProfileRef = useRef()
  const queryClient = useQueryClient()
  const [isSubscriptionVisible, setIsSubscriptionVisible] =
    useState<boolean>(false)

  const transformBtn = useSharedValue(1)
  const [isLocationEnabled, setIsLocationEnabled] = useState<boolean>(true)
  // const [showTutorialModal, setShowTutorialModal] = useState<boolean>(false)
  const [showPreferenceModal, setShowPreferenceModal] = useState<boolean>(false)

  const [isSurveyVisible, setSurveyVisible] = useState<boolean>(false)
 
  const [recommendations, setRecommendations] = useState<RecommendedUser[]>([])
  const [currentRecommendationIndex, setCurrentRecommendationIndex] =
    useState<number>(0)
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

  const [headerComponentHeight, setHeaderComponentHeight] = useState<
    number | null
  >(null)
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
  const { temp_recommendations, temp_currentRecommendationIndex } = useSelector(
    (state: RootState) => state.likes
  )
  const { setUser: setUserInSendBird, setConversations } = useSendbirdContext()

  const [isOutOfLikes, setOutOfLikes] = useState(false)
  const [isScrollEnabled, setScrollEnabled] = useState<boolean>(true)
  const isScrolling = useRef(false) as MutableRefObject<boolean>
  const scrolled = useRef(false) as MutableRefObject<boolean>
  const scrollY = useRef(0) as MutableRefObject<number>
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
  const isFocused = useIsFocused()
  const likeSkipMatchAnimationRef = useRef()
  useEffect(() => {
    if (temp_recommendations?.length && isFocused) {
      if (typeof temp_currentRecommendationIndex == 'number') {
        setCurrentRecommendationIndex(temp_currentRecommendationIndex)
      }
      setRecommendations(temp_recommendations)

      setTimeout(() => {
        dispatch(updateRecommendations({ recommendations: [], index: 0 }))
      }, 1000)
    }
  }, [isFocused])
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
    if (!remainingLikesData) {
      return
    }
    const { regular } = remainingLikesData
    if (regular == -1) return
    if (regular <= 0) {
      setOutOfLikes(true)
    } else {
      setOutOfLikes(false)
    }
  }, [remainingLikesData?.regular, remainingLikesData?.super])

  useEffect(() => {
    if (!user) return
    setUserInSendBird(user)
    dispatch(setUser(user))
    ampli.identify(undefined, { metro: user?.metro?.name })
  }, [user])

  useEffect(() => {
    if (conversations) {
      setConversations(conversations)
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

  //animations
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const topRef = useAnimatedRef() //useRef<any>(null)
  const firstValue = useRef(new Animated.Value(0)).current

  const discoveryHeaderRef = useRef()

  const {
    refetch: refetchUserRecommendations,
    isLoading: loadingUserRecommendations,
  } = useQuery<RecommendedUser[], Error>({
    queryKey: ['UserRecommendations'],
    queryFn: () => getUserRecommendations(),
    enabled: !!token && !user?.paused,
    onSuccess: async (response: RecommendedUser[]) => {
      if (response && response?.length) {
        const updated = mergeRecommendations(recommendations, response)
        setRecommendations(updated)
      } else {
        setRecommendations([])
      }

      if (response?.length == 1) {
        setCurrentRecommendationIndex(0)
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
    if (!loadingUserRecommendations) {
      if (recommendations?.length && !isImageLoading) {
        isInitializationCompleted.current = true
      } else if (recommendations.length == 0) {
        isInitializationCompleted.current = true
      }
    }
  }, [loadingUserRecommendations, isImageLoading, recommendations])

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
    if (isInitializationCompleted?.current) {
      const pending_tasks = tasks.current
        .filter((item) => item.status == 'pending')
        .map((_, index) => {
          return () => runTask(index)
        })
      runPromisesSequentially(pending_tasks)
    }
  }, [isInitializationCompleted?.current])

  const { data: reportReasonData } = useQuery<TReportReasons>({
    queryKey: [`ReportReasons`],
    queryFn: () => getReportReasons(),
  })

  const recommendedUser =
    recommendations?.length > 0
      ? recommendations[currentRecommendationIndex]
      : null
  useEffect(() => {
    if (!recommendedUser) {
      // setContentScrollY(0)
      topRef.current?.scrollTo({ y: 0, animated: true })
    }
  }, [recommendedUser])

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
  const rootOpacityChange = (value: number, duration: number) => {
    discoverContentOpacity.value = withTiming(value, { duration })
  }
  const nextRecommendation = () => {
    // setContentScrollY(0)
    topRef?.current?.scrollTo({
      y: 0,
    })
    setCurrentRecommendationIndex(currentRecommendationIndex + 1)
  }
  const animateNextProfile = (value: number, duration: number) => {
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
  const { mutate: mutateUpsertGrade } = useMutation(
    (body: TUpsertGradeRequest) => upsertGrade(body),
    {
      onSuccess: async (response: TUpsertGradeResponse) => {
        if (remainingLikesData?.regular <= 3) {
          refetchRecommendations()
        }
        dispatch(setNumberOfLikesSentIncrementThunk(null))
        dispatch(updateMatchedApiResponse(response))
        dispatch(getUserThunk()) // should open survey modal or not based on updated user data
        await queryClient.invalidateQueries({
          queryKey: [QUERY_USER_REMAINING_LIKES],
        })
        await queryClient.invalidateQueries({ queryKey: ['Counters'] })
        if (recommendedUser) {
          if (user) await sendGradeAnalytics(user, recommendedUser, response)
          if (response.matched_user) {
            dispatch(getConversationsThunk())
            await queryClient.invalidateQueries({ queryKey: ['Matches'] })
          }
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
    if (!isRefreshTokenLoading) {
      dispatch(getUserThunk())
      if (!user?.paused) {
        refetchUserRecommendations().then((response) => {
          if (response?.data) {
            const updated = mergeRecommendations(
              [...recommendations],
              [...response.data]
            )
            setRecommendations(updated)
          }
        })
      }
    }
  }, [isRefreshTokenLoading])

  const handleDislike = async () => {
    if (!recommendedUser) {
      Sentry.captureException(new Error('No recommended user to dislike'))
      advanceToNextRecommendation('dislike')
    } else {
      advanceToNextRecommendation('dislike')
      await mutateUpsertGrade({
        recipient_user_id: recommendedUser.id,
        liked: false,
        source: 'discover',
      })
    }
  }
  {/** All Control Functions */}
  const animateMatchSkipButton = (v: number)=> {
    transformBtn.value = withTiming(v, {duration: 300})
  }
  const controlHeaderVisibility = (value: number, duration = 300) => {
    headerZIndex.value = withTiming(value, { duration })
  }


  {/** End of control functions */}
  const scrollPercentRef = useRef(0)
  // const elementWithCommentsWrapperRef = useRef()
  useEffect(() => {
    if (Platform.OS == 'android') {
      if (scrollPercentRef?.current > 4 && scrolled?.current) {
        // headerZIndex.value = withTiming(1, { duration: 300 })
        controlHeaderVisibility(1)
      }
    }
  }, [scrollPercentRef.current])
  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const scrollSensitivity = 4 / 3
    const offset = e?.nativeEvent?.contentOffset?.y / scrollSensitivity
    const scrolledPercent = (offset * 100) / SCREEN_HEIGHT
    if (scrolledPercent > 4 && !scrolled?.current) {
      scrolled.current = true

      if (Platform.OS == 'ios') {
        // headerZIndex.value = withTiming(1, { duration: 300 })
        controlHeaderVisibility(1)
      }
    } else if (scrolledPercent < 4) {
      scrolled.current = false

      // headerZIndex.value = withTiming(0, { duration: 300 })
      controlHeaderVisibility(0)
    }
    if (Platform.OS == 'android') {
      scrollPercentRef.current = scrolledPercent
    }

    const isScrollDown = prevOffset && offset > 0 && prevOffset < offset
    prevOffset = offset
    if(TEMP_VALUE_IS_SCROLL_DOWN != isScrollDown){

      setShowTab(!isScrollDown)
      const value = !isScrollDown ? 1 : 0
      animateMatchSkipButton(value)
    }

    TEMP_VALUE_IS_SCROLL_DOWN = isScrollDown

    scrollY.current = e?.nativeEvent?.contentOffset?.y
  }
  
  useEffect(() => {
    async function updateLocation() {
      const permission = await PermissionHandler.requestLocationPermission()
      setIsLocationEnabled(permission)
    }
    if (Platform.OS == 'android') {
      setTimeout(() => {
        updateLocation()
      }, 2000)
    } else {
      updateLocation()
    }
  }, [])

  useEffect(() => {
    if (recommendedUser) {
      const milesAway = user
        ? calculateMilesAway(user, recommendedUser)
        : undefined
      ampli.profileShown({
        location: recommendedUser.location,
        mode: recommendedUser.match_mode,
        profile_age: recommendedUser.age,
        preference_age_range_low: recommendedUser.preferences?.min_age,
        preference_age_range_high: recommendedUser.preferences?.max_age,
        preference_distance: recommendedUser.preferences?.max_distance,
        profile_miles_away: milesAway,
      })
    }
  }, [recommendedUser])


  const roundButtonStyle = useAnimatedStyle(() => ({
    transform: [
      {
        translateY: interpolate(transformBtn.value, [ 0,1], [70, 0])
      }
    ],
    opacity: interpolate(transformBtn.value, [-1, 0,1], [0,1, 1]),
  }))

  useEffect(() => {
    dispatch(getUserThunk())
    init()
  }, [])

  useEffect(() => {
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
  }, [user?.has_seen_survey, numberOfLikesSent])

  useEffect(() => {
    if (isAwardedAsReferee || isAwardedAsReferrer) {
      setTimeout(() => {
        dispatch(updateReferAward('reset'))
      }, 7000)
    }
  }, [isAwardedAsReferee, isAwardedAsReferrer])

  const surveyProcessing = async () => {
    setTimeout(() => {
      setSurveyVisible(true)
    }, 1500)
  }

  useEffect(() => {
    if (isOutOfLikes && !shouldRefreshLikesPromptShow) {
      dispatch(updateRefreshNotificationVisibility(true))
    }
  }, [isOutOfLikes])

  useEffect(() => {
    if (isSubscriptionVisibleFromEmail && user?.subscription) {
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
      setIsSubscriptionVisible(true)
    }
  }, [isSubscriptionVisibleFromEmail])
  useEffect(() => {
    refetchRecommendations()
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

  const onRefresh = async () => {
    await refetchRecommendations()
  }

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
    // justifyContent: 'center',
    // alignItems: 'center',
  }))
  const commentedElementRef = useRef()
  const onExtend = () => {
    const action = () => {
      const width = Math.round(SCREEN_WIDTH * 0.9)
      // elementWithCommentsWrapperRef?.current?.animateToCenter({
      //   width,
      //   height: width,
      //   py: SCROLL_VIEW_TOP_DISCOVER,
      // })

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
  const hideOnExtendingElements = (value: boolean) => {
    // setLikesDecisionVisible(value)
    setShowTab(!value)
  }
  const onCloseCommentedElement = () => {
    const action = () => {
      // elementWithCommentsWrapperRef?.current?.backToTop()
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
      style={{height:SCREEN_HEIGHT, padding: 0, margin: 0}}
      colors={[palette.white, palette.gradientBg]}
      locations={[0.50, 0.75]}>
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
      <LikeSkipMatchAnimation
        rootOpacityChange={rootOpacityChange}
        animateNextProfile={animateNextProfile}
        nextRecommendation={nextRecommendation}
        type="LIKE"
        ref={likeSkipMatchAnimationRef}
      />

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
            headerComponentHeight={headerComponentHeight}
            ref={discoveryHeaderRef}
            title={translate('discover.discover')}
            setHeaderComponentHeight={setHeaderComponentHeight}
            remove={!!recommendedUser}
            scrolled={scrolled?.current}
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

      {/* <Reanimated.ScrollView
        style={{ marginTop: SCROLL_VIEW_TOP_DISCOVER }}
        showsVerticalScrollIndicator={false}
        scrollEventThrottle={20}
        onScroll={onScroll}
        onMomentumScrollEnd={() => {
          if (isScrolling?.current) {
            isScrolling.current = false
          }
        }}
        onMomentumScrollBegin={() => (isScrolling.current = true)}
        scrollEnabled={isScrollEnabled}
        keyboardDismissMode={'interactive'}
        ref={topRef}
        refreshControl={
          <RefreshControl
            refreshing={loadingUserRecommendations}
            onRefresh={onRefresh}
          />
        }> */}
        <>
          <Reanimated.View style={discoverContentStyle}>
            {!loadingUserRecommendations &&
              !recommendedUser && ( //TODO: test and do the same thing for likes you
                <DiscoverEmptyContainer>
                  <DiscoverEmptyState
                    isLocationEnabled={isLocationEnabled}
                    onPreferencePopup={() => setShowPreferenceModal(true)}
                  />
                </DiscoverEmptyContainer>
              )}

            {!loadingUserRecommendations && recommendedUser && (
              <Box>
                {/* {recommendedUser?.interested ? (
                  <ElementWithCommentsWrapper
                    recommended_user={recommendedUser}
                    ref={elementWithCommentsWrapperRef}>
                    {recommendedUser?.liked_quote_id ||
                    recommendedUser?.liked_image_id ? (
                      <CommentedElement
                        mutateUpsertGrade={mutateUpsertGrade}
                        onMinimize={onCloseCommentedElement}
                        ref={commentedElementRef}
                        comment={recommendedUser.comment || null}
                        isShortView={true}
                        recommend_user={recommendedUser}
                        onExtend={onExtend}
                        onMatch={() => {
                          advanceToNextRecommendation('match')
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
                ) : null} */}

                <Reanimated.View style={discoverStyleContainerStyle}>
                  <DiscoverProfile
                    hasCommentedElement={
                      recommendedUser?.interested &&
                      (recommendedUser?.liked_image_id ||
                        recommendedUser?.liked_quote_id)
                        ? true
                        : false
                    }
                    controlHeaderVisibility={(v: number, duration=300) => {
                      
                      controlHeaderVisibility(v, duration)
                    }}
                    setScrollEnabled={() => {}}//setScrollEnabled TODO: jerky issue
                    mutateUpsertGrade={mutateUpsertGrade}
                    from={'discover'}
                    id={selectedMedia?.id as string}
                    type={selectedMedia?.type}
                    // setLikesDecisionVisible={setLikesDecisionVisible}
                    setShowTab={(v) => {
                      setShowTab(v)
                      if( v){
                        animateMatchSkipButton(1)
                      } else if(!v){
                        animateMatchSkipButton(-1)
                      }
                    }}
                    discoveryHeaderRef={discoveryHeaderRef}
                    showActionSheet={showActionSheet}
                    sendLike={onPressLikeHandler}
                    hideHeartIcon={recommendedUser?.interested}
                    headerHeight={headerComponentHeight}
                    ref={discoverProfileRef}
                    user={recommendedUser}
                    onPressLike={openLikesDecision}
                    isOutOfLikes={isOutOfLikes}
                    hideLikeButton={recommendedUser.interested}
                    remainingSuperLikes={remainingLikesData?.super as number}
                    setSendSuperLikeAnimation={(v: boolean) => {
                      setSendSuperLikeAnimation(v)
                      if (
                        currentRecommendationIndex + 1 >=
                        recommendations.length
                      ) {
                        refetchRecommendations()
                      }
                    }}
                    parenScrollViewRef={topRef}
                    isScrolling={isScrolling?.current}
                    isMatchDecision={recommendedUser?.interested}
                    // updateScrollYPosition={() => {
                    //   setContentScrollY(scrollY.current)
                    // }}
                    // onAnimateStart={() => {
                    //   if (scrolled.current) {
                    //     // headerZIndex.value = withTiming(0, {
                    //     //   duration: DURATION_C * 1.5,
                    //     // })
                    //     controlHeaderVisibility(0,DURATION_C * 1.5 )
                    //   }
                    // }}
                    onAnimateStop={() => {
                      if (scrolled.current) {
                        // headerZIndex.value = withTiming(1, {
                        //   duration: DURATION_C * 1.5,
                        // })
                        controlHeaderVisibility(1, DURATION_C * 1.5)
                      }
                    }}
                    getUpdateData={() => {
                      return { isScrolling: isScrolling.current }
                    }}
                    show={() => {
                      if (
                        recommendedUser?.interested &&
                        (recommendedUser?.liked_image_id ||
                          recommendedUser?.liked_quote_id)
                      ) {
                        // elementWithCommentsWrapperRef?.current?.show()
                      }
                    }}
                    mutateUpdateUserProfile={mutateUpdateUserProfile}
                    advanceToNextRecommendation={advanceToNextRecommendation}
                    isSubscribe={subscription?.is_subscribed}
                  />
                </Reanimated.View>
              </Box>
            )}
          </Reanimated.View>
        </>
      {/* </Reanimated.ScrollView> */}

      {recommendedUser  && (
        <Reanimated.View
          style={
          roundButtonStyle
          
          }>
          <Reanimated.View
            style={[
              styles.roundButtonContainer,
              recommendedUser?.interested && styles.width100,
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
            {recommendedUser.interested && (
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
                      y: contentScrollY,
                      animated: true,
                    })
                    return
                  }
                  // setContentScrollY(scrollY?.current)
                  recommendedUser?.images?.length &&
                    discoverProfileRef?.current?.onMessageIconPress()
                  animateMatchSkipButton(0)
                }}
              />
            )}
          </Reanimated.View>
        </Reanimated.View>
      )}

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
      (recommendations?.length && isImageLoading) ||
      temp_recommendations?.length ? (
        <MainContainer style={styles.loaderAnimationStyle}>
          <GatherAnimationLogo />
        </MainContainer>
      ) : null}
    </LinearGradient>
  )
}

export default DiscoverScreen

export const styles = StyleSheet.create({
  roundButtonContainer: {
    bottom: 80,
    position: 'absolute',
    justifyContent: 'space-between',
    flexDirection: 'row',
    paddingHorizontal: 20,
  },
  width100: { width: '100%' },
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
})
