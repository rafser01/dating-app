import React, { MutableRefObject, forwardRef, useEffect, useRef, useState } from 'react'
import { Platform, StyleSheet } from 'react-native'
import { CommentedElement } from '../../CommentedElement'
import { useMutation, useQuery } from 'react-query'
import { upsertGrade } from '../../../fetchers/grades'
import {
  AppDispatch,
  RootState,
  getUserThunk,
  setNumberOfLikesSentIncrementThunk,
} from '../../../store'
import {
  getConversationsThunk,
  setLoader,
  updateMatchedApiResponse,
} from '../../../store/matches'
import { queryClient } from '../../../utils/query-client'
import { QUERY_USER_REMAINING_LIKES } from '../../../constants/queries'
import { useDispatch, useSelector } from 'react-redux'
import { calculateMilesAway } from '../../../utils/miles-away'
import { ampli } from '../../../ampli'
import { AppEventsLogger } from 'react-native-fbsdk-next'
import {
  AMPLITUDE_DISLIKE,
  AMPLITUDE_LIKE,
  AMPLITUDE_MATCH,
  IS_OUT_OF_LIKES,
  SCREEN_WIDTH,
} from '../../../constants'
import { storage } from '../../../utils'
import { captureException } from '../../../utils/sentry'
import { SENTRY_LOG } from '../../../constants/sentryLog'
import { getUserRecommendations } from '../../../fetchers/users'
import { isIOS, mergeRecommendations } from '../../../utils/helper'
import { useSharedValue, withTiming } from 'react-native-reanimated'
import { SCROLL_VIEW_TOP_DISCOVER } from '../../../constants/animation'
import { useIsFocused } from '@react-navigation/native'
import { updateRecommendations } from '../../../store/likes'
import {
  TUpsertGradeRequest,
  TUpsertGradeResponse,
} from '../../../fetchers/grades.types'
import { RecommendedUser } from '../../../fetchers/users.types'
import { Box } from '../../Box'

type Props = {
  recommend_user: RecommendedUser
}

const CommentedWrapper: React.FC<Props> = forwardRef(
  ({ recommendUser },ref) => {
    const [recommendations, setRecommendations] = useState([])
    const [isOutOfLikes, setOutOfLikes] = useState(false)
    const [currentRecommendationIndex, setCurrentRecommendationIndex] =
      useState<number>(0)
    const [isLikesDecisionVisible, setLikesDecisionVisible] =
      useState<boolean>(false)
    const { user, token, isRefreshTokenLoading } = useSelector(
      (state: RootState) => state.auth
    )
    const { temp_recommendations, temp_currentRecommendationIndex } =
      useSelector((state: RootState) => state.likes)
    const { isImageLoading } = useSelector(
      (state: RootState) => state.commonStore
    )

    const isInitializationCompleted = useRef(false) as MutableRefObject<boolean>
    // const elementWithCommentsWrapperRef = useRef()
    const commentedElementRef = useRef()
    const likeSkipMatchAnimationRef = useRef()

    // const discoverContentOpacity = useSharedValue(1)
    const discoverStyleOpacity = useSharedValue(1)
    const dispatch = useDispatch<AppDispatch>()

    const isFocused = useIsFocused()

    const recommendedUser =
      recommendations?.length > 0
        ? recommendations[currentRecommendationIndex]
        : null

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

    useEffect(() => {
      if (!isRefreshTokenLoading) {
        dispatch(getUserThunk())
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
    }, [isRefreshTokenLoading])
    useEffect(() => {
      onRefresh()
    }, [recommendations])

    useEffect(() => {
      if (!loadingUserRecommendations) {
        if (recommendations?.length && !isImageLoading) {
          isInitializationCompleted.current = true
        } else if (recommendations.length == 0) {
          isInitializationCompleted.current = true
        }
      }
    }, [loadingUserRecommendations, isImageLoading, recommendations])

    const onRefresh = async () => {
      await refetchUserRecommendations()
    }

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

    const hideOnExtendingElements = (value: boolean) => {
      setLikesDecisionVisible(value)
      // setShowTab(!value)
    }

    const { mutate: mutateUpsertGrade } = useMutation(
      (body: TUpsertGradeRequest) => upsertGrade(body),
      {
        onSuccess: async (response: TUpsertGradeResponse) => {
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

        onError: async (err: unknown) => {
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
          await refetchUserRecommendations()
        },
        onMutate: () => {
          dispatch(setLoader(true))
        },
        onSettled: () => {
          dispatch(setLoader(false))
          // setTimeout(() => {
          //   setShowTab(true)
          // }, 2000)
        },
      }
    )

    const {
      refetch: refetchUserRecommendations,
      isLoading: loadingUserRecommendations,
    } = useQuery<RecommendedUser[], Error>({
      queryKey: ['UserRecommendations'],
      queryFn: () => getUserRecommendations(),
      enabled: !!token,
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
    const onExtend = () => {
      const action = () => {
        const width = Math.round(SCREEN_WIDTH * 0.9)
        elementWithCommentsWrapperRef?.current?.animateToCenter({
          width,
          height: width,
          py: SCROLL_VIEW_TOP_DISCOVER,
        })

        discoverStyleOpacity.value = withTiming(
          Platform.OS == 'ios' ? 0.02 : 0,
          {
            duration: 500,
          }
        )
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

    const advanceToNextRecommendation = (
      type: 'match' | 'like' | 'dislike'
    ) => {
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
    
    return (
      <Box style={styles.container}>
        <CommentedElement
          mutateUpsertGrade={mutateUpsertGrade}
          onMinimize={onCloseCommentedElement}
          ref={commentedElementRef}
          comment={recommendedUser?.comment || null}
          isShortView={true}
          recommend_user={recommendUser}
          onExtend={onExtend}
          onMatch={() => {
            advanceToNextRecommendation('match')
          }}
          isLikeDecisionVisible={isLikesDecisionVisible}
          isOutOfLikes={isOutOfLikes}
        />
      </Box>
    )
  }
) 

export default CommentedWrapper

const styles = StyleSheet.create({
  container: {
    paddingTop: 5,
    paddingBottom: 15,
  },
})
