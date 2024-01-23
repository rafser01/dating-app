import React, { MutableRefObject, memo, useEffect, useRef, useState } from 'react'
import {
  Alert,
  Animated,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Platform,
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
import DislikeIcon from '../../assets/icons/dislike_2.png'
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

import { Box } from '../../components/Box'

import { isIOS } from '../../utils/helper'
import { LikeSkipMatchAnimation } from '../../components/LikeSkipMatchAnimation'
import LinearGradient from 'react-native-linear-gradient'
import { palette } from '../../theme'

 let currentIndex = 0

const LikesProfileScreen = ({
  route,
  navigation,
  setShowTab,
}: LikesProfileProps) => {
  const { interestedUsersData } = useSelector((state: RootState) => state.likes)
  const [user, setUser] = useState<RecommendedUser | null>(
    interestedUsersData && interestedUsersData[route?.params?.index]
  ) //
  const [isLoading, setLoading] = useState(false)
  // const [currentIndex, setCurrentIndex] = useState<number>(
  //   route?.params?.index
  // )

  useEffect(() => {
currentIndex = route?.params?.index
  }, [route?.params?.index])
 

  const queryClient = useQueryClient()
  const { user: authUser } = useSelector((state: RootState) => state.auth)
  const [isScrollEnabled, setScrollEnabled] = useState<boolean>(true)
  const [headerComponentHeight, setHeaderComponentHeight] = useState<
    number | null
  >(null)
 
  const isScrolling = useRef(false) as MutableRefObject<boolean>


  const dispatch = useDispatch<AppDispatch>()

  const elementWithCommentsWrapperRef = useRef()
  const commentedElementRef = useRef()
  const discoverProfileRef = useRef()
  const headerRef = useRef()
  const discoveryHeaderRef = useRef()
  const likeSkipMatchAnimationRef = useRef()
  const transformBtn = useRef(new Animated.Value(0)).current
  const scrollDown = useRef(false) as MutableRefObject<boolean>
 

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
      onMutate: () => {
        dispatch(setLoader(true))
      },
    }
  )


 
  const nextRecommendation = () => {
    const index = currentIndex + 1

    currentIndex = index
    if (index < interestedUsersData?.length) {
      setUser(interestedUsersData[index])
    } else {
      navigation.goBack()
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
     
        dispatch(getUserInterestedThunk())
        // advanceToNextRecommendation('dislike')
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

  

  const openLikesDecision = (id: string, type: LikeType) => {
    // setLikesDecisionVisible(true)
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
 

  const headerZIndex = useSharedValue(0)
  const headerStyle = useAnimatedStyle(() => ({
    opacity: interpolate(headerZIndex.value, [0, 1], [0, 1]),
    zIndex: interpolate(headerZIndex.value, [0, 1], [-10, 99999]),
  }))
  const controlHeaderVisibility = (value: number, duration = 300) => {
 
    headerZIndex.value = withTiming(value, { duration })
  }
  
 
  
 
  const discoverStyleOpacity = useSharedValue(1)
  const discoverStyleContainerStyle = useAnimatedStyle(() => ({
    opacity: discoverStyleOpacity.value,
  }))


  return (
    <>
      <LinearGradient
      style={{ height: SCREEN_HEIGHT, padding: 0, margin: 0 }}
      colors={[palette.white, palette.gradientBg]}
      locations={[0.50, 0.75]}>
        
        
        { <Reanimated.View style={headerStyle}>  
          <LikesYouHeader

          ref={headerRef}
          name={user?.first_name}
          // setHeaderComponentHeight={setHeaderComponentHeight}
          navigation={navigation}
        />
        </Reanimated.View>}
    
          {
            <Reanimated.View>
              {user && (
                <Box>
                  {user?.interested &&
                    (!user.liked_image_id || !user?.liked_quote_id) && (
                      <Box height={25}></Box>
                    )}
                  <Reanimated.View style={discoverStyleContainerStyle}>
                    <DiscoverProfile
                      controlHeaderVisibility={(v: number, duration = 300) => {

                        controlHeaderVisibility(v, duration)
                      }}
                      nextRecommendation={nextRecommendation}
                      
                      hasCommentedElement={
                          (user?.liked_image_id ||
                            user?.liked_quote_id)
                          ? true
                          : false
                      }
                 
                      mutateUpsertGrade={mutateUpsertGrade}
                      from={'likes'}
                      id={selectedMedia?.id as string}
                      type={selectedMedia?.type}
                  
                      setShowTab={setShowTab}
                     
                      showActionSheet={showActionSheet}
                      sendLike={onPressLikeHandler}
                   
                    
                      // ref={discoverProfileRef}
                      user={{ ...user, interested: true }}
                      onPressLike={openLikesDecision}
                      // isOutOfLikes={isOutOfLikes}
                      hideLikeButton={true}
                      // setAnimationStatus={setAnimationStatus}
                      // parenScrollViewRef={scrollViewRef}
                      // isScrolling={isScrolling?.current}
                      isMatchDecision={user?.interested}
                      setLoading={setLoading}
                      isEmpty={false}
                      
                      isSubscribe={authUser?.subscription?.is_subscribed}
                    />
                  </Reanimated.View>
                </Box>
              )}
            </Reanimated.View>
          }
        
      </LinearGradient>
   
    </>
  )
}

export default memo(LikesProfileScreen, (preProps, newProps) => {
 
  return true
})
